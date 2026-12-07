import { PASSWORD_RESET_MINUTES } from '@nihon-go/shared';
import type { Mail } from '../mail/mail.service.js';

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Correo con el enlace para restablecer la contraseña. */
export function resetEmail(to: string, name: string, link: string): Mail {
  const subject = 'Restablece tu contraseña de Nihon Go';
  const text = [
    `Hola, ${name}:`,
    '',
    'Pediste restablecer tu contraseña de Nihon Go. Abre este enlace para elegir una nueva:',
    link,
    '',
    `El enlace sirve una sola vez y vence en ${PASSWORD_RESET_MINUTES} minutos.`,
    'Si no lo pediste tú, ignora este correo: tu contraseña no cambia.',
  ].join('\n');
  const html = `<!doctype html><html lang="es"><body style="font-family:Arial,sans-serif;color:#1c1917;line-height:1.5">
<p>Hola, ${escape(name)}:</p>
<p>Pediste restablecer tu contraseña de Nihon Go. Toca el botón para elegir una nueva:</p>
<p><a href="${escape(link)}" style="display:inline-block;background:#c2410c;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Elegir contraseña nueva</a></p>
<p style="font-size:13px;color:#57534e">El enlace sirve una sola vez y vence en ${PASSWORD_RESET_MINUTES} minutos.<br>
Si no lo pediste tú, ignora este correo: tu contraseña no cambia.</p>
<p style="font-size:12px;color:#78716c">Si el botón no funciona, copia esta dirección en tu navegador:<br>${escape(link)}</p>
</body></html>`;
  return { to, subject, text, html };
}
