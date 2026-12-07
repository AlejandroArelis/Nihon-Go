# Infraestructura en Azure (entorno de desarrollo)

Todo vive en el grupo de recursos **`rg-nihongo-dev`** de la suscripción *Visual Studio
Enterprise – MPN*. Se eligieron niveles gratuitos para que el costo sea US$0.

| Recurso | Nombre | Región | Nivel | Costo |
| --- | --- | --- | --- | --- |
| Web (Angular) | `swa-nihongo-dev` → https://gray-pond-06a738e1e.3.azurestaticapps.net | West US 2 (contenido global) | Static Web Apps **Free** | $0 |
| API (NestJS) | `app-nihongo-api-zyfi6` → https://app-nihongo-api-zyfi6.azurewebsites.net/api | West US 3 | App Service **F1** Linux, Node 24 (`plan-nihongo-dev`) | $0 |
| Base de datos | `sql-nihongo-zyfi6-westus3` / base `nihongo` | West US 3 | Azure SQL **oferta gratuita** (serverless GP, 32 GB) | $0 |
| Secretos | `kv-nihongo-zyfi6` | West US 3 | Key Vault Standard (RBAC) | centavos al mes |
| Despliegue | `id-nihongo-github` | West US 3 | Managed identity (OIDC para GitHub Actions) | $0 |
| Pronunciación | `speech-nihongo-zyfi6` | West US 3 | Azure AI Speech **F0** (5 h de audio al mes) | $0 |
| Correo | `acs-nihongo-dev` + `ecs-nihongo-dev` (dominio administrado por Azure) | Global (datos en Estados Unidos) | Communication Services, pago por uso | ~US$0.00025 por correo |

**¿Por qué West US 3?** Mexico Central y South Central US no aceptan servidores nuevos de
Azure SQL para esta suscripción. Se usó la región más cercana disponible y se puso la API en la
misma región que la base para reducir la latencia. Static Web Apps no existe en México; su
región solo guarda metadatos, el contenido se sirve desde la red global.

## Límites de los niveles gratuitos

- **App Service F1:** 60 minutos de CPU al día y sin *Always On*. Tras unos 20 minutos sin
  uso la API se apaga; la primera petición tarda de 10 a 30 segundos en despertarla.
- **Azure SQL gratis:** 100 000 vCore-segundos y 32 GB al mes. Se pausa sola tras unos 15
  minutos sin uso (la primera consulta después tarda alrededor de 1 minuto). Si se agota el
  límite mensual, la base **queda en pausa hasta el día 1 del mes siguiente** (`AutoPause`) en
  lugar de cobrar: la app no funciona hasta entonces. Cada vez que despierta consume al menos
  15 minutos, y las conexiones abiertas (VS Code, SSMS, el editor de consultas del portal) la
  mantienen despierta. Mira lo que queda en el portal: base `nihongo` → *Overview* → *Free
  monthly vCore amount* (métrica *Free amount remaining*).

  > Pasó el 30 de noviembre de 2026, el primer día de la base: a las 09:23 UTC se pausó y no
  > volvió hasta el 1 de diciembre, y los inicios de sesión de ese rato fallaron con 500.

- **Si la base no responde**, la API devuelve `503` con un mensaje claro
  (`apps/api/src/database-unavailable.filter.ts`) y registra el error en los logs; la web lo
  muestra, y si el inicio de sesión tarda más de 5 s avisa que el servidor está despertando.
- **Static Web Apps Free:** 100 GB de transferencia al mes, sin SLA.

## Configuración de la API (App Settings de `app-nihongo-api-zyfi6`)

| Variable | Valor |
| --- | --- |
| `DATABASE_URL` | `sqlserver://sql-nihongo-zyfi6-westus3.database.windows.net:1433;database=nihongo;authentication=DefaultAzureCredential;encrypt=true;connectTimeout=90000` (sin contraseña: usa la managed identity) |
| `JWT_SECRET` | `@Microsoft.KeyVault(VaultName=kv-nihongo-zyfi6;SecretName=jwt-secret)`: referencia al secreto en Key Vault |
| `WEB_ORIGIN` | `https://gray-pond-06a738e1e.3.azurestaticapps.net` (CORS; varios separados por coma) |
| `SCM_DO_BUILD_DURING_DEPLOYMENT` | `false` (el paquete ya trae `node_modules`) |
| `SPEECH_KEY` / `SPEECH_REGION` | Clave y región de Azure AI Speech (evaluar la pronunciación) |
| `TURNSTILE_SECRET` | Clave secreta del widget de Cloudflare Turnstile (CAPTCHA); vacía = sin CAPTCHA |
| `ACS_CONNECTION_STRING` | `@Microsoft.KeyVault(VaultName=kv-nihongo-zyfi6;SecretName=acs-connection-string)`: cadena de conexión de `acs-nihongo-dev` |
| `MAIL_FROM` | `DoNotReply@6a5371c5-1c7b-4f2a-ab7e-3ece45ef856a.azurecomm.net` (remitente «Nihon Go») |

Comando de inicio: `node dist/main.js`.

**Logs:** la salida de la API se guarda en el sistema de archivos de la App Service (3 días).
Para verlos:

```powershell
az webapp log tail -g rg-nihongo-dev -n app-nihongo-api-zyfi6
az webapp log download -g rg-nihongo-dev -n app-nihongo-api-zyfi6 --log-file logs.zip
```

**Errores del navegador:** lo que solo ve el navegador (por ahora, fallas del CAPTCHA) la web lo
manda a `POST /api/client-errors` y la API lo escribe en estos mismos logs como una línea
`WARN [ClientError] turnstile <código> en <página> · <navegador>`. No usa la base de datos (no la
despierta), acepta solo campos cortos y conocidos, y tiene límite de 10 por minuto por IP. La
web manda cada error una sola vez por carga de página. Para buscarlos en los logs descargados:
`Expand-Archive logs.zip logs; Get-ChildItem logs -Recurse -Filter *.log | Select-String ClientError`. Los códigos se explican en la
[lista de Cloudflare](https://developers.cloudflare.com/turnstile/troubleshooting/client-side-errors/error-codes/).

## Seguridad

### Acceso de la API a la base: managed identity con permisos mínimos

La App Service tiene una identidad administrada (*system-assigned*). En la base `nihongo` es el
usuario `app-nihongo-api-zyfi6` con solo `db_datareader` y `db_datawriter`: puede leer y
escribir datos, pero no crear, cambiar ni borrar tablas. No hay contraseña de por medio.

- **Administrador de Entra del servidor SQL:** `alejandro.arelis@mobiik.com`, necesario para
  crear usuarios de Entra en la base.
- **Administrador SQL `nihongoadmin`:** solo lo usan las migraciones y el seed, desde GitHub
  Actions (secret `DATABASE_URL`) y desde `apps/api/.env` en desarrollo. Para cambiar su
  contraseña:
  ```powershell
  az sql server update -g rg-nihongo-dev -n sql-nihongo-zyfi6-westus3 --admin-password <nueva>
  ```
  Después actualiza `apps/api/.env` y el secret, sin que la contraseña quede en el historial
  de la terminal:
  ```powershell
  $env:NIHONGO_ADMIN_DATABASE_URL = Read-Host 'Cadena de conexión de nihongoadmin'
  ./infra/configure-github.ps1
  ```
- Para recrear el usuario de la API (por ejemplo si se recrea la App Service), conéctate como
  administrador de Entra y ejecuta, con el *client id* de la identidad
  (`az ad sp show --id <principalId> --query appId`) en el formato de bytes de un GUID:
  ```sql
  CREATE USER [app-nihongo-api-zyfi6] WITH SID = <sid>, TYPE = E;
  ALTER ROLE db_datareader ADD MEMBER [app-nihongo-api-zyfi6];
  ALTER ROLE db_datawriter ADD MEMBER [app-nihongo-api-zyfi6];
  ```
  O, si el servidor puede leer el directorio: `CREATE USER [app-nihongo-api-zyfi6] FROM EXTERNAL PROVIDER;`.

### Límite de intentos (`@nestjs/throttler`)

| Ruta | Límite por IP |
| --- | --- |
| `POST /api/auth/login` | 5 por minuto |
| `POST /api/auth/register` | 5 por hora |
| `POST /api/auth/refresh` | 10 por minuto |
| `PATCH /api/auth/preferences` | 20 por minuto |
| `POST /api/auth/logout-all` | 5 por hora |
| `POST /api/progress/reviews` | 40 por minuto |
| `POST /api/auth/forgot-password` | 3 por hora (y un correo cada 2 minutos por cuenta) |
| `POST /api/auth/reset-password` y `POST /api/auth/change-password` | 10 por hora |
| `DELETE /api/auth/account` | 5 por hora |
| `POST /api/progress/import` | 3 por hora |
| `DELETE /api/progress` | 5 por hora |
| `POST /api/client-errors` | 10 por minuto |
| Todas las demás | 50 por minuto |

Al pasarse, la API responde `429`. La app hace una petición por tarjeta repasada, así que 50 por
minuto alcanza de sobra; si alguien responde más rápido, la web guarda los repasos en su cola y los
reenvía a los 30 s (un `429` no descarta nada). La IP sale de la última entrada de `X-Forwarded-For`, que
agrega el proxy de App Service, sin el puerto (`apps/api/src/rate-limit/client-ip.ts`). Los
contadores viven en memoria: se reinician cuando la API se reinicia, lo que basta para una sola
instancia.

### Protección de la base de datos

Azure SQL serverless se pausa sin uso y cobra (o agota el free tier) mientras está despierta, así
que la API evita leerla cuando no hace falta:

- **Sesiones en caché**: `AuthGuard` guarda 60 s en memoria el `tokenVersion` de cada usuario
  (`apps/api/src/auth/session-cache.ts`). Las peticiones con sesión ya no leen la base cada vez.
  «Cerrar todas las sesiones» limpia la caché de ese usuario, así que el efecto es inmediato en
  esta instancia.
- **Kanji en caché**: la lista, los datos de práctica y cada kanji se leen una vez y se quedan en
  memoria (son contenido fijo). Un kanji que no existe responde 404 sin consultar la base.
- **Cuota diaria de repasos**: cada cuenta puede guardar hasta 3000 repasos por día UTC
  (`apps/api/src/progress/review-quota.ts`); después responde `429` hasta el día siguiente.

### CAPTCHA en registro y login (Cloudflare Turnstile)

El registro y el login piden el widget «No soy un robot» de Turnstile (gratis) **solo si está
configurado**. Sin claves, todo funciona igual que antes. **Está activo en producción** desde el
7 de diciembre de 2026: widget `NihonGo` (modo *Managed*, casi siempre se resuelve solo), con
hostnames `gray-pond-06a738e1e.3.azurestaticapps.net` y `localhost`. Para configurarlo desde cero:

1. En el panel de Cloudflare: *Turnstile → Add widget*, con el dominio de la Static Web App
   (y `localhost` si lo quieres probar en local). Modo *Managed*. Revisa que el hostname quede
   escrito completo: si falta una letra, el widget no carga y da el error `110200`.
2. Copia la **site key** (pública) en `turnstileSiteKey` de
   `apps/web/src/environments/environment.prod.ts` y despliega la web.
3. Guarda la **secret key** como setting `TURNSTILE_SECRET` de la App Service (o como referencia
   a Key Vault: `@Microsoft.KeyVault(SecretUri=...)`). La API la lee al arrancar.

Despliega primero la web (paso 2) y después pon la secreta (paso 3): con solo la site key la API
ignora el token y todo sigue funcionando, pero con solo la secreta nadie podría entrar porque la
web no mandaría el token. La CSP de `staticwebapp.config.json` ya permite
`https://challenges.cloudflare.com`.

**Si el CAPTCHA falla**, la web no reintenta sola (con un error de configuración se quedaría en
bucle): explica al usuario qué pasa según el código (`apps/web/src/app/auth/turnstile-errors.ts`),
muestra el código y, si tiene sentido, un botón **Reintentar**. Los errores de configuración
(`110100`, `110200`, `400020`…) le dicen que es un problema nuestro y que intente más tarde. El
error queda en los logs de la API (ver *Errores del navegador* arriba).

**Claves de prueba** de Cloudflare para probar en local (`environment.ts` y `TURNSTILE_SECRET` en
`apps/api/.env`; no las subas):

| Site key | Qué hace |
| --- | --- |
| `1x00000000000000000000AA` | Siempre aprueba |
| `2x00000000000000000000AB` | Siempre falla (código `600010`) |
| `3x00000000000000000000FF` | Pide marcar la casilla |

Con cualquiera de ellas, la secret de prueba `1x0000000000000000000000000000000AA` acepta el token.

### Correo: recuperar la contraseña

`POST /api/auth/forgot-password` manda un enlace `https://<web>/restablecer#<token>` con Azure
Communication Services (`apps/api/src/mail/mail.service.ts`):

- **Recursos:** `ecs-nihongo-dev` (Email Communication Service) con el dominio
  `AzureManagedDomain` (gratis, sin dominio propio; remitente
  `DoNotReply@6a5371c5-…azurecomm.net`, nombre «Nihon Go», sin seguimiento de aperturas), enlazado
  a `acs-nihongo-dev` (Communication Service). Datos en Estados Unidos.
- **Costo:** unos US$0.00025 por correo, así que centavos al mes. El dominio administrado tiene un
  límite bajo de envíos por hora, de sobra para esto. Algunos correos pueden caer en spam; con un
  dominio propio verificado se arregla.
- **Seguridad:** el token (32 bytes al azar) solo existe en el correo; la base guarda su SHA-256
  (`PasswordReset`). Sirve una vez y vence en 30 minutos. Va después de `#` para que no quede en
  logs ni en el Referer, y la web lo quita de la barra de direcciones. La API responde igual exista
  o no la cuenta (no sirve para averiguar quién está registrado), pide CAPTCHA, y manda como
  máximo un correo cada 2 minutos por cuenta. Al restablecer o cambiar la contraseña se cierran
  las demás sesiones (`tokenVersion`).
- **Sin configurar** (`ACS_CONNECTION_STRING` o `MAIL_FROM` vacíos): en desarrollo el correo, con
  el enlace, se escribe en la consola de la API; en producción solo queda un aviso en los logs.
- **Configurar o rotar la clave** (la cadena no se muestra en pantalla):
  ```powershell
  $cs = az rest --method post --url "https://management.azure.com/subscriptions/<sub>/resourceGroups/rg-nihongo-dev/providers/Microsoft.Communication/communicationServices/acs-nihongo-dev/listKeys?api-version=2023-04-01" --query primaryConnectionString -o tsv
  az keyvault secret set --vault-name kv-nihongo-zyfi6 -n acs-connection-string --value $cs -o none; Remove-Variable cs
  @{ ACS_CONNECTION_STRING = '@Microsoft.KeyVault(VaultName=kv-nihongo-zyfi6;SecretName=acs-connection-string)'; MAIL_FROM = 'DoNotReply@6a5371c5-1c7b-4f2a-ab7e-3ece45ef856a.azurecomm.net' } | ConvertTo-Json | Out-File -Encoding ascii mail-settings.json
  az webapp config appsettings set -g rg-nihongo-dev -n app-nihongo-api-zyfi6 --settings "@mail-settings.json" -o none; Remove-Item mail-settings.json
  ```
  Los settings van en un archivo porque `az` en Windows pasa por `cmd`, que rompe los valores con
  `(`, `)` o `;` («No se esperaba … en este momento»).

### Secreto JWT en Key Vault

`kv-nihongo-zyfi6` (permisos RBAC, retención de borrado 7 días) guarda `jwt-secret`. La
managed identity de la API tiene *Key Vault Secrets User* (solo leer) y tu cuenta *Key Vault
Secrets Officer*. App Service resuelve la referencia de `JWT_SECRET` al arrancar. Para rotar el
secreto (cierra todas las sesiones):

```powershell
$b = New-Object byte[] 48; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
az keyvault secret set --vault-name kv-nihongo-zyfi6 -n jwt-secret --value ([Convert]::ToBase64String($b)) -o none
az webapp restart -g rg-nihongo-dev -n app-nihongo-api-zyfi6
```

### Sesiones

Los JWT duran 7 días y llevan `ver` = `User.tokenVersion`. El guard comprueba la versión en
cada petición (con la caché de 60 s de arriba), y **Cerrar sesión en todos los dispositivos**
(`POST /api/auth/logout-all`) limpia esa caché, así que los invalida al instante. La web pide un token nuevo (`POST /api/auth/refresh`) cada vez que se
abre.

### Cabeceras de seguridad

- **Web** (`apps/web/public/staticwebapp.config.json`): CSP sin scripts inline
  (`script-src 'self' https://challenges.cloudflare.com`; por eso `inlineCritical` está
  desactivado en `angular.json`), `frame-src` solo para el widget de Turnstile, estilos
  propios y de Google Fonts, `connect-src` solo a la API y a Azure AI Speech, `frame-ancestors 'none'`, HSTS,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y COOP. Si cambia la URL de la
  API, actualiza `connect-src`.
- **API** (`helmet` en `apps/api/src/main.ts`): CSP `default-src 'none'`, HSTS, `nosniff`,
  `Cache-Control: no-store`, etc.

### Alerta de presupuesto

`presupuesto-nihongo-dev` sobre `rg-nihongo-dev`: US$1 al mes, con correo a la cuenta de Azure al
50 % y 100 % del gasto real y al 100 % del pronosticado. Cámbialo en el portal en
*Cost Management → Budgets*. El gasto se actualiza con unas horas de retraso.

### Evaluación de pronunciación (Azure AI Speech)

`speech-nihongo-zyfi6` (Speech **F0**, West US 3) evalúa la pronunciación en japonés (ja-JP):
puntaje 0-100 de exactitud, fluidez y completitud contra la lectura en kana. La prosodia
(entonación) solo existe para inglés.

- La clave está en Key Vault (`speech-key`) y llega a la API como referencia en `SPEECH_KEY`
  (`SPEECH_REGION=westus3`).
- La web pide `GET /api/speech/token` (con sesión, 20 por minuto) y recibe un **token de 10
  minutos**; la clave nunca llega al navegador. La API reutiliza el token 8 minutos.
- El navegador se conecta directo a `wss://westus3.stt.speech.microsoft.com` (permitido en
  `connect-src` de la CSP) y necesita `microphone=(self)` en `Permissions-Policy`.
- Capa F0: **5 horas de audio al mes** gratis (cada intento dura unos segundos). Si se agotan,
  Azure rechaza hasta el mes siguiente y la app muestra «No se pudo evaluar…». Solo se permite
  un recurso F0 de Speech por suscripción.

El mismo recurso genera los **audios pregrabados** (Azure TTS, voz `ja-JP-NanamiNeural`) con
`npm run data:audio`: unos 560 MP3 en `apps/web/public/audio/`, servidos por Static Web Apps
(sin costo en tiempo de ejecución). La capa F0 incluye 0.5 M de caracteres de voz neural al
mes; generar todos usa ~1,500.

Para rotar la clave:

```powershell
az cognitiveservices account keys regenerate -g rg-nihongo-dev -n speech-nihongo-zyfi6 --key-name key1 -o none
$k = az cognitiveservices account keys list -g rg-nihongo-dev -n speech-nihongo-zyfi6 --query key1 -o tsv
az keyvault secret set --vault-name kv-nihongo-zyfi6 -n speech-key --value $k -o none
az webapp restart -g rg-nihongo-dev -n app-nihongo-api-zyfi6
```

### Alerta del límite gratuito de Azure SQL

`alerta-limite-gratuito-sql` (Azure Monitor) avisa por correo a la cuenta de Azure, mediante el
grupo de acciones `ag-nihongo-dev`, cuando la métrica *Free amount remaining* de la base
`nihongo` baja de **10 000 vCore-segundos** (10 % del límite mensual). Se evalúa cada hora
sobre las últimas 6 horas. Cuesta unos US$0.10 al mes.

```powershell
az monitor metrics alert show -g rg-nihongo-dev -n alerta-limite-gratuito-sql -o table
```

### Repositorio

- **Rama `main` protegida:** exige PR y que pase "Build y pruebas" antes del merge; no se
  permite push directo ni force-push.
- **Dependabot:** alertas, PRs de seguridad y actualizaciones semanales agrupadas
  (`.github/dependabot.yml`).
- **`npm audit --audit-level=high`** en el CI: una vulnerabilidad alta o crítica detiene el
  despliegue. `effect` se fuerza a `^3.22.1` en `overrides` del `package.json` raíz por
  GHSA-7589-6fvf-x4pw (lo usa el CLI de Prisma); quítalo cuando Prisma traiga una versión
  corregida.
- **Secret scanning y push protection** activados: GitHub bloquea pushes que contengan
  secretos conocidos.

## Firewall de Azure SQL

- `AllowAzureServices` (0.0.0.0): permite que la App Service se conecte. Abre la red a
  cualquier servicio dentro de Azure (aun así necesitan credenciales); cerrarlo requiere VNet,
  que el plan F1 no tiene.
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

Guarda las variables `AZURE_*` y el secret `AZURE_STATIC_WEB_APPS_API_TOKEN`, y desactiva
GitHub Pages. El secret `DATABASE_URL` (administrador de SQL) solo se reemplaza si defines
`NIHONGO_ADMIN_DATABASE_URL` antes de correrlo.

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

# Seguridad (ver la sección "Seguridad")
az webapp identity assign -g rg-nihongo-dev -n app-nihongo-api-zyfi6
az sql server ad-admin create -g rg-nihongo-dev -s sql-nihongo-zyfi6-westus3 --display-name <tu correo> --object-id <tu object id>
az keyvault create -g rg-nihongo-dev -n kv-nihongo-zyfi6 -l westus3 --sku standard --enable-rbac-authorization true --retention-days 7
az role assignment create --assignee-object-id <principalId de la App Service> --assignee-principal-type ServicePrincipal --role "Key Vault Secrets User" --scope <id del Key Vault>
```

Para borrar todo: `az group delete -n rg-nihongo-dev`.
