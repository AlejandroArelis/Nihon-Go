/**
 * Explica al usuario un código de error de Cloudflare Turnstile.
 * Códigos: https://developers.cloudflare.com/turnstile/troubleshooting/client-side-errors/error-codes/
 */
export interface TurnstileProblem {
  message: string;
  /** Tiene sentido volver a intentar desde el navegador. */
  canRetry: boolean;
}

/** El script de Cloudflare no se pudo descargar. */
export const SCRIPT_FAILED = 'script';

export function turnstileProblem(code: string): TurnstileProblem {
  if (code === SCRIPT_FAILED || code.startsWith('2005')) {
    return {
      message:
        'No se pudo conectar con el servicio de verificación (Cloudflare). Revisa tu conexión; si usas un bloqueador de anuncios o una VPN, desactívalos para este sitio y vuelve a intentar.',
      canRetry: true,
    };
  }
  if (/^(1101|1102|1104|400)/.test(code)) {
    return {
      message:
        'La verificación de seguridad no está funcionando por un problema de nuestro lado, no tuyo. Ya quedó registrado y lo vamos a revisar. Intenta de nuevo más tarde.',
      canRetry: false,
    };
  }
  if (code.startsWith('1105')) {
    return {
      message:
        'Tu navegador no es compatible con la verificación de seguridad. Actualízalo o prueba con otro reciente (Chrome, Edge, Firefox o Safari).',
      canRetry: false,
    };
  }
  if (code.startsWith('1106') || code === '200100') {
    return {
      message:
        'La verificación tardó demasiado o la fecha y hora de tu dispositivo no son correctas. Revisa el reloj de tu dispositivo y vuelve a intentar.',
      canRetry: true,
    };
  }
  if (/^[36]/.test(code)) {
    return {
      message:
        'No pudimos confirmar que eres una persona. Suele pasar con VPN, bloqueadores o extensiones de privacidad. Vuelve a intentar; si sigue fallando, prueba más tarde o desde otra red.',
      canRetry: true,
    };
  }
  return {
    message: 'La verificación de seguridad falló. Vuelve a intentar; si sigue fallando, prueba más tarde.',
    canRetry: true,
  };
}
