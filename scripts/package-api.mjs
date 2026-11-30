// Arma la carpeta que se sube a Azure App Service: build/api/
//
//   build/api/dist/       la API compilada (npm run build -w api)
//   build/api/shared/     @nihon-go/shared compilado (npm run build -w @nihon-go/shared)
//   build/api/package.json  dependencias de producción, con @nihon-go/shared -> file:./shared
//
// Luego instala las dependencias de producción ahí y crea build/api.zip.
// Uso: node scripts/package-api.mjs   (después de compilar shared y api)
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = join(root, 'build', 'api');
const api = join(root, 'apps', 'api');
const shared = join(root, 'packages', 'shared');

for (const dir of [join(api, 'dist'), join(shared, 'dist')]) {
  if (!existsSync(dir)) throw new Error(`Falta ${dir}: compila primero shared y api`);
}

rmSync(join(root, 'build'), { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(join(api, 'dist'), join(out, 'dist'), { recursive: true });
cpSync(join(shared, 'dist'), join(out, 'shared', 'dist'), { recursive: true });

const sharedPkg = JSON.parse(readFileSync(join(shared, 'package.json'), 'utf8'));
delete sharedPkg.devDependencies;
delete sharedPkg.scripts;
writeFileSync(join(out, 'shared', 'package.json'), JSON.stringify(sharedPkg, null, 2));

const apiPkg = JSON.parse(readFileSync(join(api, 'package.json'), 'utf8'));
const pkg = {
  name: 'nihon-go-api',
  private: true,
  type: 'module',
  engines: { node: '>=22.22.3' },
  scripts: { start: 'node dist/main.js' },
  dependencies: { ...apiPkg.dependencies, '@nihon-go/shared': 'file:./shared' },
};
writeFileSync(join(out, 'package.json'), JSON.stringify(pkg, null, 2));

const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });
// --install-links copia shared dentro de node_modules en lugar de un symlink (el zip no los conserva).
run('npm install --omit=dev --install-links --no-audit --no-fund', out);

// Zip con las rutas relativas a build/api.
const zip = join(root, 'build', 'api.zip');
if (process.platform === 'win32') {
  // tar de Windows (bsdtar) crea zip con -a; el de Git Bash no, por eso la ruta completa.
  run(`"${process.env.SystemRoot}\\System32\\tar.exe" -a -c -f "${zip}" *`, out);
} else {
  run(`zip -qr "${zip}" .`, out);
}
console.log(`Paquete listo: ${zip}`);
