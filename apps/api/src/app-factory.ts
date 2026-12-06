import { INestApplication, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { rateLimitMiddleware } from './common/rate-limit.middleware';
import { ProductionExceptionFilter } from './common/http-exception.filter';

export function configureApp(app: INestApplication) {
  app.setGlobalPrefix('api/v1');

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );
  app.use(rateLimitMiddleware);

  const envOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',')
        .map((o) => o.trim())
        .filter(Boolean)
    : null;

  const allowedOrigins =
    envOrigins && envOrigins.length > 0
      ? envOrigins
      : process.env.NODE_ENV === 'production'
        ? ['https://huurbaken-rust.vercel.app']
        : ['http://localhost:3000', 'http://127.0.0.1:3000', 'https://huurbaken-rust.vercel.app'];

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'Accept-Language', 'Authorization'],
  });

  app.useGlobalFilters(new ProductionExceptionFilter());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}
