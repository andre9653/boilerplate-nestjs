import { Module } from '@nestjs/common';
import { SentryService } from './sentry/sentry.service';
import { OtelInterceptor } from './opentelemetry/otel.interceptor';

@Module({
  providers: [SentryService, OtelInterceptor],
  exports: [SentryService, OtelInterceptor],
})
export class MonitoringModule {}
