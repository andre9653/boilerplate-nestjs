import pino from 'pino';
import { Env } from '@infra/config/env/env';

export function createLoggerConfig(env: Pick<Env, 'NODE_ENV' | 'LOG_LEVEL'>): pino.LoggerOptions {
  const isDevelopment = env.NODE_ENV === 'dev';
  const logLevel = env.LOG_LEVEL || 'info';

  const baseConfig: pino.LoggerOptions = {
    level: logLevel,
    formatters: {
      level: (label) => ({ level: label.toUpperCase() }),
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  };

  if (isDevelopment) {
    return {
      ...baseConfig,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'HH:MM:ss Z',
          ignore: 'pid,hostname',
        },
      },
    };
  }

  return {
    ...baseConfig,
  };
}
