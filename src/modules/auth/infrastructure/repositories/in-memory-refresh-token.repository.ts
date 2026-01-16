import { Injectable } from '@nestjs/common';
import {
  CreateRefreshTokenInput,
  IRefreshTokenRepository,
  RefreshTokenRecord,
} from '../../domain/repositories/refresh-token.repository.interface';

@Injectable()
export class InMemoryRefreshTokenRepository implements IRefreshTokenRepository {
  private readonly tokensById = new Map<string, RefreshTokenRecord>();

  async create(input: CreateRefreshTokenInput): Promise<void> {
    const record: RefreshTokenRecord = {
      id: input.id,
      userId: input.userId,
      tokenHash: input.tokenHash,
      expiresAt: input.expiresAt,
      revokedAt: input.revokedAt ?? null,
      replacedByTokenId: input.replacedByTokenId ?? null,
      createdAt: input.createdAt ?? new Date(),
    };

    this.tokensById.set(record.id, record);
  }

  async findByTokenHash(tokenHash: string): Promise<RefreshTokenRecord | null> {
    for (const token of this.tokensById.values()) {
      if (token.tokenHash === tokenHash) {
        return token;
      }
    }
    return null;
  }

  async revoke(
    input: Readonly<{
      id: string;
      revokedAt: Date;
      replacedByTokenId?: string | null;
    }>,
  ): Promise<void> {
    const existing = this.tokensById.get(input.id);
    if (!existing) {
      return;
    }

    this.tokensById.set(input.id, {
      ...existing,
      revokedAt: input.revokedAt,
      replacedByTokenId: input.replacedByTokenId ?? null,
    });
  }

  async revokeAllForUser(input: Readonly<{ userId: string; revokedAt: Date }>): Promise<number> {
    let affected = 0;

    for (const token of this.tokensById.values()) {
      if (token.userId !== input.userId || token.revokedAt) {
        continue;
      }

      this.tokensById.set(token.id, { ...token, revokedAt: input.revokedAt });
      affected += 1;
    }

    return affected;
  }
}

