import { otelSDK } from './infra/monitoring/opentelemetry/sdk';

if (process.env.OTEL_EXPORTER_OTLP_ENDPOINT) {
  otelSDK.start();
}

import * as Sentry from '@sentry/node';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';
import { SentryFilter } from './infra/monitoring/sentry/sentry.filter';
import { createOpenApiDocument } from './common/swagger';
import { MyLogger } from './infrastructure/logger';
import { EnvService } from './infra/config/env/env.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: false,
  });

  const env = app.get(EnvService);
  const sentryDsn = env.get('SENTRY_DSN');
  if (sentryDsn) {
    Sentry.init({
      dsn: sentryDsn,
      tracesSampleRate: env.get('SENTRY_TRACES_SAMPLE_RATE') ?? 1.0,
    });
  }

  const logger = app.get(MyLogger);
  app.useLogger(logger);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(new SentryFilter());

  const document = createOpenApiDocument(app);
  SwaggerModule.setup('api', app, document);
  app.use(
    '/docs',
    apiReference({
      url: '/api-json',
      title: 'NestJS Boilerplate API',
      pageTitle: 'NestJS Boilerplate API Docs',
      pathRouting: { basePath: '/docs' },
    }),
  );

  const port = env.get('PORT');
  await app.listen(port);
}
bootstrap();
