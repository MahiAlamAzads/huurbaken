import type { NextFunction, Request, Response } from 'express';

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function resolveLimit(path: string, method: string): { max: number; windowMs: number } | null {
  if (method === 'OPTIONS') return null;
  if (path.includes('/admin/login') && method === 'POST') {
    return { max: 10, windowMs: 15 * 60 * 1000 }; // 10 login attempts / 15 min
  }
  if (path.includes('/agent/chat') && method === 'POST') {
    return { max: 30, windowMs: 60 * 1000 }; // 30 chat turns / min
  }
  if (path.endsWith('/inquiries') && method === 'POST') {
    return { max: 10, windowMs: 10 * 60 * 1000 }; // 10 lead submissions / 10 min
  }
  return { max: 120, windowMs: 60 * 1000 };
}

export function rateLimitMiddleware(req: Request, res: Response, next: NextFunction) {
  const rule = resolveLimit(req.path, req.method);
  if (!rule) return next();

  const key = `${getClientIp(req)}:${req.method}:${req.path.split('?')[0]}`;
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || now > current.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + rule.windowMs });
    if (buckets.size > 5000) {
      for (const [k, b] of buckets.entries()) {
        if (now > b.resetAt) buckets.delete(k);
      }
    }
    return next();
  }

  current.count += 1;
  if (current.count > rule.max) {
    const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSec));
    res.status(429).json({
      statusCode: 429,
      error: 'Too Many Requests',
      message: 'Rate limit exceeded. Please try again shortly.',
    });
    return;
  }

  next();
}
