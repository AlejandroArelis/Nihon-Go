# Configura el repositorio de GitHub para el workflow .github/workflows/deploy.yml.
#
# Requisitos:
#   - az login en la suscripción donde está rg-nihongo-dev
#   - gh auth login con una cuenta con permiso de admin sobre el repo
#
# Uso (PowerShell, desde la raíz del repo):
#   ./infra/configure-github.ps1
#
# Detrás de Norton (inspección TLS), configura antes REQUESTS_CA_BUNDLE para az.
param(
  [string]$Repo = 'AlejandroArelis/Nihon-Go',
  [string]$ResourceGroup = 'rg-nihongo-dev',
  [string]$WebApp = 'app-nihongo-api-zyfi6',
  [string]$SqlServer = 'sql-nihongo-zyfi6-westus3',
  [string]$StaticWebApp = 'swa-nihongo-dev',
  [string]$Identity = 'id-nihongo-github'
)
$ErrorActionPreference = 'Stop'

function Invoke-Az {
  $out = az @args
  if ($LASTEXITCODE -ne 0) { throw "az $($args -join ' ') falló" }
  return $out
}

$account = Invoke-Az account show -o json | ConvertFrom-Json
$clientId = Invoke-Az identity show -g $ResourceGroup -n $Identity --query clientId -o tsv

Write-Host 'Variables del repo...'
$vars = [ordered]@{
  AZURE_CLIENT_ID       = $clientId
  AZURE_TENANT_ID       = $account.tenantId
  AZURE_SUBSCRIPTION_ID = $account.id
  AZURE_RESOURCE_GROUP  = $ResourceGroup
  AZURE_WEBAPP_NAME     = $WebApp
  AZURE_SQL_SERVER      = $SqlServer
}
foreach ($name in $vars.Keys) {
  gh variable set $name --repo $Repo --body $vars[$name]
  if ($LASTEXITCODE -ne 0) { throw "No se pudo guardar la variable $name" }
}

Write-Host 'Secrets del repo (no se muestran)...'
# DATABASE_URL del repo es la del administrador de SQL (las migraciones necesitan crear tablas).
# La API ya no usa contraseña (managed identity), así que esta cadena no está en Azure:
# pásala en la variable de entorno NIHONGO_ADMIN_DATABASE_URL o el secret actual se conserva.
if ($env:NIHONGO_ADMIN_DATABASE_URL) {
  $env:NIHONGO_ADMIN_DATABASE_URL | gh secret set DATABASE_URL --repo $Repo
  if ($LASTEXITCODE -ne 0) { throw 'No se pudo guardar DATABASE_URL' }
} else {
  Write-Host '  DATABASE_URL: sin cambios (define NIHONGO_ADMIN_DATABASE_URL para reemplazarlo)'
}

$swaToken = Invoke-Az staticwebapp secrets list -g $ResourceGroup -n $StaticWebApp --query properties.apiKey -o tsv
$swaToken | gh secret set AZURE_STATIC_WEB_APPS_API_TOKEN --repo $Repo
if ($LASTEXITCODE -ne 0) { throw 'No se pudo guardar AZURE_STATIC_WEB_APPS_API_TOKEN' }

Write-Host 'Desactivando GitHub Pages (la web ahora vive en Azure Static Web Apps)...'
gh api -X DELETE "repos/$Repo/pages" 2>$null
if ($LASTEXITCODE -ne 0) { Write-Host '  (Pages ya estaba desactivado o no se pudo desactivar; revísalo en Settings > Pages)' }

Write-Host 'Listo. El próximo push a main desplegará la API y la web.'
