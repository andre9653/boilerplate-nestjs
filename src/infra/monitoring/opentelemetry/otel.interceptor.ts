import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { trace, Span, context as otelContext } from '@opentelemetry/api';

const tracer = trace.getTracer('nestjs-use-cases');

@Injectable()
export class OtelInterceptor implements NestInterceptor {
  intercept(executionContext: ExecutionContext, next: CallHandler): Observable<unknown> {
    const handler = executionContext.getHandler();
    const instance = executionContext.getClass();

    const isUseCase = this.isUseCase(instance, handler as (...args: unknown[]) => unknown);

    if (!isUseCase) {
      return next.handle();
    }

    const useCaseName = instance.name;
    const span: Span = tracer.startSpan(`use-case.${useCaseName}`, {
      attributes: {
        'use-case.name': useCaseName,
        'use-case.class': instance.name,
      },
    });

    const spanContext = trace.setSpan(otelContext.active(), span);

    return otelContext.with(spanContext, () => {
      const startTime = Date.now();

      return next.handle().pipe(
        tap({
          next: () => {
            const duration = Date.now() - startTime;
            span.setAttribute('use-case.duration_ms', duration);
            span.setStatus({ code: 1 });
            span.end();
          },
        }),
        catchError((error: Error) => {
          const duration = Date.now() - startTime;
          span.setAttribute('use-case.duration_ms', duration);
          span.setAttribute('use-case.error', true);
          span.setAttribute('use-case.error.message', error.message);
          span.setAttribute('use-case.error.name', error.name);
          span.recordException(error);
          span.setStatus({
            code: 2,
            message: error.message,
          });
          span.end();
          throw error;
        }),
      );
    });
  }

  private isUseCase(
    instance: new () => unknown,
    handler: (...args: unknown[]) => unknown,
  ): boolean {
    const handlerName = handler.name;

    if (handlerName !== 'execute') {
      return false;
    }

    const prototype = instance.prototype;

    if (!prototype) {
      return false;
    }

    const executeMethod = prototype.execute;

    return typeof executeMethod === 'function';
  }
}
