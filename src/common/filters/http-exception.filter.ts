import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { DomainException } from '@core/domain/exceptions';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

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

      response.status(status).json({
        statusCode: status,
        ...(typeof exceptionResponse === 'string'
          ? { message: exceptionResponse }
          : exceptionResponse),
        timestamp: new Date().toISOString(),
      });

      return;
    }

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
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
      INVALID_CREDENTIALS: HttpStatus.UNAUTHORIZED,
      INACTIVE_USER: HttpStatus.FORBIDDEN,
    };

    return statusMap[exception.code] || HttpStatus.BAD_REQUEST;
  }
}
