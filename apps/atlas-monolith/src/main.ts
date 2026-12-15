// apps/atlas-monolith/src/main.ts — bootstrap skeleton (step 8).
//
// WRITE THE REST YOURSELF:
//  - [ ] validate config -> crash on invalid (done below; wire your real env schema)
//  - [ ] init telemetry before creating the app (stage 5, step 41)
//  - [ ] global pipes/filters (step 9), /v1 prefix, body limits, helmet (helmet done below)
//  - [ ] graceful shutdown: readiness false -> drain -> close clients -> exit 0 (step 36)
//  - [ ] listen; log port + commit sha + env (never secrets)

import 'reflect-metadata';

import { readProcessEnv } from '@atlas/platform-config';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';


import { AppModule } from './app.module.js';
import { InvalidEnvError, parseEnv, type Env } from './config/env.schema.js';

async function bootstrap(): Promise<void> {
  let env: Env;
  try {
    env = parseEnv(readProcessEnv());
  } catch (error) {
    const message = error instanceof InvalidEnvError ? error.message : String(error);
    process.stderr.write(`${message}\n`);
    process.exit(1);
  }

  const app = await NestFactory.create(AppModule);
  app.use(helmet());
  app.enableShutdownHooks();

  await app.listen(env.PORT);

  const logger = new Logger('bootstrap');
  logger.log(`atlas-monolith listening on ${String(env.PORT)} env=${env.NODE_ENV} log=${env.LOG_LEVEL}`);
}

void bootstrap();
