import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

export const CORRELATION_ID_HEADER = 'X-Correlation-ID';

@Injectable()
export class CorrelationIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const correlationId =
      req.headers[CORRELATION_ID_HEADER.toLowerCase()] ||
      randomUUID();

    req.headers[CORRELATION_ID_HEADER.toLowerCase()] = correlationId as string;
    res.setHeader(CORRELATION_ID_HEADER, correlationId as string);

    (req as Request & { correlationId: string }).correlationId =
      correlationId as string;

    next();
  }
}
