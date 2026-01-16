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
  user?: {
    id: string;
    email?: string;
  };
}

const MUTABLE_METHODS = ['POST', 'PATCH', 'PUT', 'DELETE'];

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private readonly logger: MyLogger) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<RequestWithCorrelationId>();
    const { method, url, body, ip } = request;
    const userAgent = request.get('user-agent') || 'unknown';

    if (!MUTABLE_METHODS.includes(method)) {
      return next.handle();
    }

    const correlationId = request.correlationId || 'unknown';
    const handlerName = context.getHandler().name;
    const userId = request.user?.id || 'anonymous';
    const userEmail = request.user?.email;

    return next.handle().pipe(
      tap(() => {
        const auditPayload: Record<string, unknown> = {
          correlationId,
          userId,
          action: handlerName,
          method,
          url,
          ip,
          userAgent,
          timestamp: new Date().toISOString(),
        };

        if (userEmail) {
          auditPayload.userEmail = userEmail;
        }

        if (method !== 'GET' && body) {
          const sanitizedBody = this.sanitizeBody(body);
          if (Object.keys(sanitizedBody).length > 0) {
            auditPayload.payload = sanitizedBody;
          }
        }

        this.logger.log(`Audit: ${method} ${url}`, auditPayload);
      }),
    );
  }

  private sanitizeBody(body: Record<string, unknown>): Record<string, unknown> {
    const sanitized: Record<string, unknown> = {};
    const sensitiveFields = ['password', 'passwordHash', 'token', 'secret'];

    for (const [key, value] of Object.entries(body)) {
      if (sensitiveFields.includes(key.toLowerCase())) {
        sanitized[key] = '[REDACTED]';
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }
}
