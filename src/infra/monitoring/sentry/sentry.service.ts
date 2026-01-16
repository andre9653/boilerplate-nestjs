import { Injectable } from '@nestjs/common';
import * as Sentry from '@sentry/node';

@Injectable()
export class SentryService {
  captureException(
    exception: Error,
    context?: Record<string, unknown>,
  ): string {
    return Sentry.captureException(exception, {
      extra: context,
    });
  }

  captureMessage(
    message: string,
    level: 'info' | 'warning' | 'error' = 'info',
  ): string {
    return Sentry.captureMessage(message, {
      level: this.mapLevelToSentryLevel(level),
    });
  }

  setUser(user: { id: string; email?: string }): void {
    Sentry.setUser({
      id: user.id,
      email: user.email,
    });
  }

  private mapLevelToSentryLevel(
    level: 'info' | 'warning' | 'error',
  ): Sentry.SeverityLevel {
    const levelMap: Record<'info' | 'warning' | 'error', Sentry.SeverityLevel> =
      {
        info: 'info',
        warning: 'warning',
        error: 'error',
      };

    return levelMap[level];
  }
}
