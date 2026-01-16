import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import * as Sentry from '@sentry/node';
import { DomainException } from '@core/domain/exceptions';

@Catch()
export class SentryFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest();

    if (exception instanceof DomainException) {
      const status = this.mapDomainExceptionToHttpStatus(exception);

      response.status(status).json({
        statusCode: status,
        message: exception.message,
        code: exception.code,
        timestamp: new Date().toISOString(),
      });

      return;
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (status >= 500) {
        Sentry.captureException(exception, {
          tags: {
            statusCode: status,
            path: request.url,
            method: request.method,
          },
        });
      }

      response.status(status).json({
        statusCode: status,
        ...(typeof exceptionResponse === 'string'
          ? { message: exceptionResponse }
          : exceptionResponse),
        timestamp: new Date().toISOString(),
      });

      return;
    }

    const status = HttpStatus.INTERNAL_SERVER_ERROR;

    Sentry.captureException(exception instanceof Error ? exception : new Error(String(exception)), {
      tags: {
        statusCode: status,
        path: request.url,
        method: request.method,
      },
    });

    response.status(status).json({
      statusCode: status,
      message: 'Erro interno do servidor',
      timestamp: new Date().toISOString(),
    });
  }

  private mapDomainExceptionToHttpStatus(
    exception: DomainException,
  ): HttpStatus {
    const statusMap: Record<string, HttpStatus> = {
      EMAIL_ALREADY_EXISTS: HttpStatus.CONFLICT,
      INVALID_USER_ID: HttpStatus.BAD_REQUEST,
      INVALID_EMAIL: HttpStatus.BAD_REQUEST,
      INVALID_USER_NAME: HttpStatus.BAD_REQUEST,
      INVALID_PASSWORD: HttpStatus.BAD_REQUEST,
    };

    return statusMap[exception.code] || HttpStatus.BAD_REQUEST;
  }
}
