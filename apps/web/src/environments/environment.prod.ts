/** Build de producción (Azure Static Web Apps): la API vive en Azure App Service. */
export const environment = {
  apiUrl: 'https://app-nihongo-api-zyfi6.azurewebsites.net',
  /**
   * Clave pública de Cloudflare Turnstile (CAPTCHA en crear cuenta y entrar). Vacía = sin CAPTCHA.
   * La secreta va en la API (TURNSTILE_SECRET); ver infra/README.md.
   */
  turnstileSiteKey: '0x4AAAAAAGjdoOefnRE2u76Z'
};
