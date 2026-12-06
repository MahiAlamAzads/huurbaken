import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express, { Request, Response } from 'express';
import { AppModule } from './app.module';
import { configureApp } from './app-factory';

const server = express();
let initPromise: Promise<void> | null = null;

function ensureApp(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      const app = await NestFactory.create(AppModule, new ExpressAdapter(server), {
        logger: ['error', 'warn', 'log'],
      });
      configureApp(app);
      await app.init();
    })();
  }
  return initPromise;
}

export default async function handler(req: Request, res: Response) {
  await ensureApp();
  server(req, res);
}
