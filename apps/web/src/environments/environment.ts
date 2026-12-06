/** Desarrollo local: las llamadas a /api pasan por el proxy de ng serve (proxy.conf.json). */
export const environment = {
  apiUrl: '',
  /** Clave pública de Cloudflare Turnstile (CAPTCHA); vacía = sin CAPTCHA. */
  turnstileSiteKey: '',
};
