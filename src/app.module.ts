import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { DatabaseModule } from './infra/persistence/typeorm/database.module';
import { AuthModule } from './modules/auth';
import { UsersModule } from './modules/users/users.module';
import { LoggerModule } from './infrastructure/logger';
import { CorrelationIdMiddleware } from './common/middleware';
import { LoggingInterceptor } from './common/interceptors';
import { EnvModule } from './infra/config/env/env.module';
import { OtelInterceptor } from './infra/monitoring/opentelemetry/otel.interceptor';

@Module({
  imports: [EnvModule, LoggerModule, DatabaseModule.forRoot(), AuthModule, UsersModule],
  controllers: [],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: OtelInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(CorrelationIdMiddleware).forRoutes('*');
  }
}
