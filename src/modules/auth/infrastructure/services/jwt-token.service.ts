import { Injectable } from '@nestjs/common';
import { createHash } from 'crypto';
import { sign } from 'jsonwebtoken';
import { EnvService } from '@infra/config/env/env.service';
import {
  AccessTokenPayload,
  ITokenService,
  RefreshTokenPayload,
} from '../../application/services/token.service.interface';

@Injectable()
export class JwtTokenService implements ITokenService {
  constructor(private readonly env: EnvService) {}

  async generateAccessToken(payload: AccessTokenPayload): Promise<string> {
    const secret = this.env.get('JWT_SECRET');
    if (!secret) {
      throw new Error('JWT_SECRET não configurado');
    }

    const expiresIn = this.env.get('JWT_EXPIRES_IN') ?? '15m';

    return sign(
      {
        userId: payload.userId,
        email: payload.email,
        role: payload.role,
      },
      secret,
      { expiresIn },
    );
  }

  async generateRefreshToken(payload: RefreshTokenPayload): Promise<string> {
    const secret = this.env.get('JWT_SECRET');
    if (!secret) {
      throw new Error('JWT_SECRET não configurado');
    }

    return sign({ userId: payload.userId }, secret, { expiresIn: '7d' });
  }

  hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
