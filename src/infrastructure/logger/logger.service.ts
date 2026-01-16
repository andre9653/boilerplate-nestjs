import { Injectable, LoggerService } from '@nestjs/common';
import pino from 'pino';
import { createLoggerConfig } from './logger.config';
import { EnvService } from '@infra/config/env/env.service';

@Injectable()
export class MyLogger implements LoggerService {
  private readonly logger: pino.Logger;

  constructor(private env: EnvService) {
    const envValues = {
      NODE_ENV: this.env.get('NODE_ENV'),
      LOG_LEVEL: this.env.get('LOG_LEVEL'),
    };
    const config = createLoggerConfig(envValues);
    this.logger = pino(config);
  }

  log(message: string, ...optionalParams: unknown[]): void {
    const context = this.extractContext(optionalParams);
    this.logger.info(context, message);
  }

  error(message: string, ...optionalParams: unknown[]): void {
    const context = this.extractContext(optionalParams);
    this.logger.error(context, message);
  }

  warn(message: string, ...optionalParams: unknown[]): void {
    const context = this.extractContext(optionalParams);
    this.logger.warn(context, message);
  }

  debug(message: string, ...optionalParams: unknown[]): void {
    const context = this.extractContext(optionalParams);
    this.logger.debug(context, message);
  }

  verbose(message: string, ...optionalParams: unknown[]): void {
    const context = this.extractContext(optionalParams);
    this.logger.trace(context, message);
  }

  private extractContext(params: unknown[]): Record<string, unknown> {
    if (params.length === 0) {
      return {};
    }

    if (params.length === 1 && typeof params[0] === 'object' && params[0] !== null) {
      return params[0] as Record<string, unknown>;
    }

    return { data: params };
  }
}
