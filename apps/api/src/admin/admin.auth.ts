import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto';

export interface AdminSessionPayload {
  email: string;
  name: string;
  role: 'acquisition_director';
  exp: number;
}

export function hashAdminPassword(password: string, saltHex: string): string {
  const derived = scryptSync(password, saltHex, 64).toString('hex');
  return `${saltHex}:${derived}`;
}

export function verifyAdminPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [saltHex, expectedHex] = parts;
  const actualBuf = scryptSync(password, saltHex, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(actualBuf, expectedBuf);
}

export function getAdminConfig() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const plainPassword = process.env.ADMIN_PASSWORD?.trim();
  const secret = process.env.ADMIN_SECRET?.trim();
  const displayName = process.env.ADMIN_NAME?.trim() || 'Lukas Lindemann';

  if (!email || !secret || (!passwordHash && !plainPassword)) {
    throw new ServiceUnavailableException(
      'Admin authentication is not configured on this server.',
    );
  }

  return { email, passwordHash, plainPassword, secret, displayName };
}

export function verifyAdminCredentials(emailInput: string, passwordInput: string): {
  email: string;
  name: string;
} {
  const cfg = getAdminConfig();
  const normalizedEmail = emailInput.trim().toLowerCase();

  const emailMatches =
    normalizedEmail.length === cfg.email.length &&
    timingSafeEqual(Buffer.from(normalizedEmail), Buffer.from(cfg.email));

  let passwordMatches = false;
  if (cfg.passwordHash) {
    passwordMatches = verifyAdminPassword(passwordInput, cfg.passwordHash);
  } else if (cfg.plainPassword) {
    const a = Buffer.from(passwordInput);
    const b = Buffer.from(cfg.plainPassword);
    passwordMatches = a.length === b.length && timingSafeEqual(a, b);
  }

  if (!emailMatches || !passwordMatches) {
    throw new UnauthorizedException('Invalid email or password.');
  }

  return { email: cfg.email, name: cfg.displayName };
}

export function signAdminToken(payload: AdminSessionPayload): string {
  const { secret } = getAdminConfig();
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token: string): AdminSessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  let secret: string;
  try {
    secret = getAdminConfig().secret;
  } catch {
    return null;
  }

  const expectedSig = createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8'),
    ) as AdminSessionPayload;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

@Injectable()
export class AdminAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
      adminUser?: AdminSessionPayload;
    }>();
    const authHeader = request.headers['authorization'] || '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

    const payload = token ? verifyAdminToken(token) : null;
    if (!payload) {
      throw new UnauthorizedException('Authentication required.');
    }

    request.adminUser = payload;
    return true;
  }
}
