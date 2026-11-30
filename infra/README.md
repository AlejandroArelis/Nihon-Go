# Infraestructura en Azure (entorno de desarrollo)

Todo vive en el grupo de recursos **`rg-nihongo-dev`** de la suscripción *Visual Studio
Enterprise – MPN*. Se eligieron niveles gratuitos para que el costo sea US$0.

| Recurso | Nombre | Región | Nivel | Costo |
| --- | --- | --- | --- | --- |
| Web (Angular) | `swa-nihongo-dev` → https://gray-pond-06a738e1e.3.azurestaticapps.net | West US 2 (contenido global) | Static Web Apps **Free** | $0 |
| API (NestJS) | `app-nihongo-api-zyfi6` → https://app-nihongo-api-zyfi6.azurewebsites.net/api | West US 3 | App Service **F1** Linux, Node 24 (`plan-nihongo-dev`) | $0 |
| Base de datos | `sql-nihongo-zyfi6-westus3` / base `nihongo` | West US 3 | Azure SQL **oferta gratuita** (serverless GP, 32 GB) | $0 |
| Despliegue | `id-nihongo-github` | West US 3 | Managed identity (OIDC para GitHub Actions) | $0 |

**¿Por qué West US 3?** Mexico Central y South Central US no aceptan servidores nuevos de
Azure SQL para esta suscripción. Se usó la región más cercana disponible y se puso la API en la
misma región que la base para reducir la latencia. Static Web Apps no existe en México; su
región solo guarda metadatos, el contenido se sirve desde la red global.

## Límites de los niveles gratuitos

- **App Service F1:** 60 minutos de CPU al día y sin *Always On*. Tras unos 20 minutos sin
  uso la API se apaga; la primera petición tarda de 10 a 30 segundos en despertarla.
- **Azure SQL gratis:** 100 000 vCore-segundos y 32 GB al mes. Se pausa sola tras 1 hora sin
  uso (la primera consulta tarda alrededor de 1 minuto). Si se agota el límite mensual, la base
  **se pausa hasta el mes siguiente** (`AutoPause`) en lugar de cobrar.
- **Static Web Apps Free:** 100 GB de transferencia al mes, sin SLA.

## Configuración de la API (App Settings de `app-nihongo-api-zyfi6`)

| Variable | Valor |
| --- | --- |
| `DATABASE_URL` | Cadena de conexión de Prisma a Azure SQL (usuario `nihongoadmin`) |
| `JWT_SECRET` | Secreto aleatorio para firmar las sesiones |
| `WEB_ORIGIN` | `https://gray-pond-06a738e1e.3.azurestaticapps.net` (CORS; varios separados por coma) |
| `SCM_DO_BUILD_DURING_DEPLOYMENT` | `false` (el paquete ya trae `node_modules`) |

Comando de inicio: `node dist/main.js`. La contraseña del administrador de SQL solo está en
`DATABASE_URL`; para verla:

```powershell
az webapp config appsettings list -g rg-nihongo-dev -n app-nihongo-api-zyfi6 --query "[?name=='DATABASE_URL'].value" -o tsv
```

## Firewall de Azure SQL

- `AllowAzureServices` (0.0.0.0): permite que la App Service se conecte.
- `dev-local`: la IP de la máquina de desarrollo. Si tu IP cambia:

```powershell
$ip = Invoke-RestMethod https://api.ipify.org
az sql server firewall-rule update -g rg-nihongo-dev -s sql-nihongo-zyfi6-westus3 -n dev-local --start-ip-address $ip --end-ip-address $ip
```

- GitHub Actions abre una regla temporal con la IP del runner mientras corre las migraciones
  y la borra al terminar.

## Despliegue continuo (GitHub Actions)

`.github/workflows/deploy.yml`:

1. En cada PR y push: compila y prueba shared, api y web, y arma el paquete de la API
   (`node scripts/package-api.mjs` → `build/api.zip`).
2. En cada push a `main`:
   - inicia sesión en Azure con OIDC (managed identity `id-nihongo-github`, rol *Contributor*
     sobre `rg-nihongo-dev`; sin contraseñas guardadas en GitHub),
   - corre `prisma migrate deploy` y el seed de los kanji en Azure SQL,
   - despliega la API en App Service y comprueba `/api/health`,
   - despliega la web en Static Web Apps.

La credencial federada de la identidad solo acepta la rama `main` del repo
`AlejandroArelis/Nihon-Go`. GitHub envía el *subject* con los IDs del dueño y del repo
(`repo:AlejandroArelis@68308333/Nihon-Go@1476137839:ref:refs/heads/main`), así que la
credencial usa ese valor exacto; el formato corto `repo:AlejandroArelis/Nihon-Go:...` no
coincide. Si el login de Azure falla con `AADSTS700213`, copia el *subject claim* que
imprime `azure/login` en el log y actualiza la credencial con
`az identity federated-credential update ... --subject "<subject>"`.

### Configurar el repo (una sola vez)

Con `az login` y `gh auth login` (cuenta con permiso de admin en el repo):

```powershell
./infra/configure-github.ps1
```

Guarda las variables `AZURE_*`, los secrets `DATABASE_URL` y
`AZURE_STATIC_WEB_APPS_API_TOKEN`, y desactiva GitHub Pages.

## Despliegue manual (sin GitHub Actions)

```powershell
npm run build
node scripts/package-api.mjs
az webapp deploy -g rg-nihongo-dev -n app-nihongo-api-zyfi6 --src-path build/api.zip --type zip
$env:SWA_CLI_DEPLOYMENT_TOKEN = az staticwebapp secrets list -g rg-nihongo-dev -n swa-nihongo-dev --query properties.apiKey -o tsv
npx @azure/static-web-apps-cli@2 deploy apps/web/dist/web/browser --env production
```

## Cómo se crearon los recursos

```powershell
az group create -n rg-nihongo-dev -l mexicocentral
az sql server create -g rg-nihongo-dev -n sql-nihongo-zyfi6-westus3 -l westus3 --admin-user nihongoadmin --admin-password <contraseña> --minimal-tls-version 1.2
az sql db create -g rg-nihongo-dev -s sql-nihongo-zyfi6-westus3 -n nihongo --edition GeneralPurpose --compute-model Serverless --family Gen5 --capacity 2 --use-free-limit --free-limit-exhaustion-behavior AutoPause --backup-storage-redundancy Local
az sql server firewall-rule create -g rg-nihongo-dev -s sql-nihongo-zyfi6-westus3 -n AllowAzureServices --start-ip-address 0.0.0.0 --end-ip-address 0.0.0.0
az appservice plan create -g rg-nihongo-dev -n plan-nihongo-dev -l westus3 --sku F1 --is-linux
az webapp create -g rg-nihongo-dev -p plan-nihongo-dev -n app-nihongo-api-zyfi6 --runtime "NODE:24-lts" --https-only true
az webapp config set -g rg-nihongo-dev -n app-nihongo-api-zyfi6 --startup-file "node dist/main.js" --ftps-state Disabled
az staticwebapp create -g rg-nihongo-dev -n swa-nihongo-dev -l westus2 --sku Free
az identity create -g rg-nihongo-dev -n id-nihongo-github -l westus3
az identity federated-credential create -g rg-nihongo-dev --identity-name id-nihongo-github -n github-main --issuer https://token.actions.githubusercontent.com --subject "repo:AlejandroArelis@68308333/Nihon-Go@1476137839:ref:refs/heads/main" --audiences api://AzureADTokenExchange
az role assignment create --assignee-object-id <principalId> --assignee-principal-type ServicePrincipal --role Contributor --scope <id de rg-nihongo-dev>
```

Para borrar todo: `az group delete -n rg-nihongo-dev`.
