import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';
import { MyLogger } from '@infrastructure/logger';
import { CORRELATION_ID_HEADER } from '../middleware';

interface RequestWithCorrelationId extends Request {
  correlationId?: string;
}

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: MyLogger) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<RequestWithCorrelationId>();
    const { method, url, ip } = request;
    const correlationId = request.correlationId || 'unknown';
    const startTime = Date.now();

    this.logger.log(`Incoming request: ${method} ${url}`, {
      correlationId,
      method,
      url,
      ip,
    });

    return next.handle().pipe(
      tap({
        next: () => {
          const response = context.switchToHttp().getResponse();
          const duration = Date.now() - startTime;

          this.logger.log(`Request completed: ${method} ${url}`, {
            correlationId,
            method,
            url,
            statusCode: response.statusCode,
            duration: `${duration}ms`,
            ip,
          });
        },
        error: (error: Error) => {
          const duration = Date.now() - startTime;

          this.logger.error(`Request failed: ${method} ${url}`, {
            correlationId,
            method,
            url,
            duration: `${duration}ms`,
            ip,
            error: error.message,
            stack: error.stack,
          });
        },
      }),
    );
  }
}
