import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  CreateRefreshTokenInput,
  IRefreshTokenRepository,
  RefreshTokenRecord,
} from '../../domain/repositories/refresh-token.repository.interface';
import { RefreshTokenOrmEntity } from '../persistence/refresh-token.orm-entity';

@Injectable()
export class TypeOrmRefreshTokenRepository implements IRefreshTokenRepository {
  constructor(
    @InjectRepository(RefreshTokenOrmEntity)
    private readonly refreshTokens: Repository<RefreshTokenOrmEntity>,
  ) {}

  async create(input: CreateRefreshTokenInput): Promise<void> {
    await this.refreshTokens.save(
      this.refreshTokens.create({
        id: input.id,
        userId: input.userId,
        tokenHash: input.tokenHash,
        expiresAt: input.expiresAt,
        revokedAt: input.revokedAt ?? null,
        replacedByTokenId: input.replacedByTokenId ?? null,
        createdAt: input.createdAt,
      }),
    );
  }

  async findByTokenHash(tokenHash: string): Promise<RefreshTokenRecord | null> {
    const found = await this.refreshTokens.findOne({ where: { tokenHash } });
    if (!found) {
      return null;
    }

    return {
      id: found.id,
      userId: found.userId,
      tokenHash: found.tokenHash,
      expiresAt: found.expiresAt,
      revokedAt: found.revokedAt,
      replacedByTokenId: found.replacedByTokenId,
      createdAt: found.createdAt,
    };
  }

  async revoke(
    input: Readonly<{
      id: string;
      revokedAt: Date;
      replacedByTokenId?: string | null;
    }>,
  ): Promise<void> {
    await this.refreshTokens.update(
      { id: input.id },
      {
        revokedAt: input.revokedAt,
        replacedByTokenId: input.replacedByTokenId ?? null,
      },
    );
  }

  async revokeAllForUser(input: Readonly<{ userId: string; revokedAt: Date }>): Promise<number> {
    const result = await this.refreshTokens
      .createQueryBuilder()
      .update(RefreshTokenOrmEntity)
      .set({ revokedAt: input.revokedAt })
      .where('user_id = :userId', { userId: input.userId })
      .andWhere('revoked_at IS NULL')
      .execute();

    return result.affected ?? 0;
  }
}

