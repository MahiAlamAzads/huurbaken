import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';

const DEFAULT_ADMIN_EMAIL = 'admin@huurbaken.example';
const DEFAULT_ADMIN_PASSWORD = 'Huurbaken2026!';
const DEFAULT_TOKEN_SECRET = 'huurbaken-demo-admin-hmac-secret-2026';

export interface AdminSessionPayload {
  email: string;
  name: string;
  role: 'acquisition_director';
  exp: number;
}

export function getAdminCredentials() {
  return {
    email: (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD,
    secret: process.env.ADMIN_SECRET || DEFAULT_TOKEN_SECRET,
  };
}

export function signAdminToken(payload: AdminSessionPayload): string {
  const { secret } = getAdminCredentials();
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token: string): AdminSessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const { secret } = getAdminCredentials();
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
      throw new UnauthorizedException('Valid Huurbaken admin session required.');
    }

    request.adminUser = payload;
    return true;
  }
}
