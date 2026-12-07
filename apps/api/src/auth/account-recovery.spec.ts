import { createHash } from 'node:crypto';
import { BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { describe, expect, it, vi } from 'vitest';
import type { MailService, Mail } from '../mail/mail.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';
import { AuthService } from './auth.service.js';
import { hashPassword } from './password.js';
import { SessionCache } from './session-cache.js';

interface Reset {
  userId: number;
  tokenHash: string;
  expiresAt: Date;
  createdAt: Date;
}

async function setup() {
  const user = { id: 7, email: 'ana@example.test', name: 'Ana', passwordHash: await hashPassword('vieja-1234'), tokenVersion: 0, hideKanaWarning: false };
  const resets: Reset[] = [];
  let deleted = false;
  const prisma = {
    user: {
      findUnique: vi.fn(async ({ where }: { where: { email?: string; id?: number } }) =>
        !deleted && (where.email === user.email || where.id === user.id) ? user : null,
      ),
      update: vi.fn(async ({ data }: { data: { passwordHash: string } }) => {
        user.passwordHash = data.passwordHash;
        user.tokenVersion += 1;
        return user;
      }),
      delete: vi.fn(async () => {
        deleted = true;
      }),
    },
    passwordReset: {
      findFirst: vi.fn(async ({ where }: { where: { createdAt: { gt: Date } } }) =>
        resets.find((r) => r.createdAt > where.createdAt.gt) ?? null,
      ),
      create: vi.fn(async ({ data }: { data: Omit<Reset, 'createdAt'> }) => resets.push({ ...data, createdAt: new Date() })),
      findUnique: vi.fn(async ({ where }: { where: { tokenHash: string } }) => resets.find((r) => r.tokenHash === where.tokenHash) ?? null),
      deleteMany: vi.fn(async () => resets.splice(0)),
    },
    $transaction: vi.fn(async (ops: Promise<unknown>[]) => Promise.all(ops)),
  };
  const sent: Mail[] = [];
  const mail = { send: vi.fn(async (m: Mail) => void sent.push(m)) } as unknown as MailService;
  const sessions = new SessionCache();
  const forget = vi.spyOn(sessions, 'forget');
  const service = new AuthService(prisma as unknown as PrismaService, new JwtService({ secret: 'x' }), sessions, mail);
  const tokenFrom = (m: Mail) => m.text.match(/#([\w-]+)/)![1]!;
  return { service, user, resets, sent, prisma, forget, tokenFrom, isDeleted: () => deleted };
}

describe('recuperar contraseña', () => {
  it('manda un enlace y guarda solo el hash del token', async () => {
    const t = await setup();
    await t.service.forgotPassword('ana@example.test');
    expect(t.sent).toHaveLength(1);
    const token = t.tokenFrom(t.sent[0]!);
    expect(t.sent[0]!.text).toContain('/restablecer#');
    expect(t.resets[0]!.tokenHash).toBe(createHash('sha256').update(token).digest('hex'));
    expect(t.resets[0]!.tokenHash).not.toContain(token);
  });

  it('no avisa si el correo no tiene cuenta y no repite el correo antes de 2 minutos', async () => {
    const t = await setup();
    await t.service.forgotPassword('nadie@example.test');
    await t.service.forgotPassword('ana@example.test');
    await t.service.forgotPassword('ana@example.test');
    expect(t.sent).toHaveLength(1);
  });

  it('con el token cambia la contraseña, cierra las demás sesiones y el enlace ya no sirve', async () => {
    const t = await setup();
    await t.service.forgotPassword('ana@example.test');
    const token = t.tokenFrom(t.sent[0]!);
    const res = await t.service.resetPassword(token, 'nueva-12345');
    expect(res.user.id).toBe(7);
    expect(t.user.tokenVersion).toBe(1);
    expect(t.forget).toHaveBeenCalledWith(7);
    await expect(t.service.login('ana@example.test', 'nueva-12345')).resolves.toBeTruthy();
    await expect(t.service.resetPassword(token, 'otra-123456')).rejects.toThrow(BadRequestException);
  });

  it('rechaza un enlace vencido', async () => {
    const t = await setup();
    await t.service.forgotPassword('ana@example.test');
    t.resets[0]!.expiresAt = new Date(Date.now() - 1000);
    await expect(t.service.resetPassword(t.tokenFrom(t.sent[0]!), 'nueva-12345')).rejects.toThrow('venció');
  });
});

describe('cuenta', () => {
  it('cambiar contraseña pide la actual', async () => {
    const t = await setup();
    await expect(t.service.changePassword(7, 'mal-123456', 'nueva-12345')).rejects.toThrow('actual');
    const res = await t.service.changePassword(7, 'vieja-1234', 'nueva-12345');
    expect(res.token).toBeTruthy();
    expect(t.user.tokenVersion).toBe(1);
  });

  it('borrar la cuenta pide la contraseña', async () => {
    const t = await setup();
    await expect(t.service.deleteAccount(7, 'mal-123456')).rejects.toThrow(BadRequestException);
    expect(t.isDeleted()).toBe(false);
    await t.service.deleteAccount(7, 'vieja-1234');
    expect(t.isDeleted()).toBe(true);
    expect(t.forget).toHaveBeenCalledWith(7);
  });
});
