export type RefreshTokenRecord = Readonly<{
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  revokedAt: Date | null;
  replacedByTokenId: string | null;
  createdAt: Date;
}>;

export type CreateRefreshTokenInput = Readonly<{
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  revokedAt?: Date | null;
  replacedByTokenId?: string | null;
  createdAt?: Date;
}>;

export abstract class IRefreshTokenRepository {
  abstract create(input: CreateRefreshTokenInput): Promise<void>;
  abstract findByTokenHash(tokenHash: string): Promise<RefreshTokenRecord | null>;
  abstract revoke(input: Readonly<{
    id: string;
    revokedAt: Date;
    replacedByTokenId?: string | null;
  }>): Promise<void>;
  abstract revokeAllForUser(input: Readonly<{ userId: string; revokedAt: Date }>): Promise<number>;
}

