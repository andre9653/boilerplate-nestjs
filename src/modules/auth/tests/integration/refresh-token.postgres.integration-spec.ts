import { Test, TestingModule } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';
import {
  IRefreshTokenRepository,
} from '../../domain/repositories/refresh-token.repository.interface';
import { RefreshTokenOrmEntity } from '../../infrastructure/persistence/refresh-token.orm-entity';
import { TypeOrmRefreshTokenRepository } from '../../infrastructure/repositories/typeorm-refresh-token.repository';

const databaseUrl = process.env.DATABASE_URL;
const describeIf = databaseUrl ? describe : describe.skip;

describeIf('RefreshToken Integration (Postgres + TypeORM)', () => {
  let module: TestingModule;
  let dataSource: DataSource;
  let refreshTokenRepository: IRefreshTokenRepository;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'postgres',
          url: databaseUrl,
          entities: [RefreshTokenOrmEntity],
          synchronize: true,
          dropSchema: true,
        }),
        TypeOrmModule.forFeature([RefreshTokenOrmEntity]),
      ],
      providers: [
        {
          provide: IRefreshTokenRepository,
          useClass: TypeOrmRefreshTokenRepository,
        },
      ],
    }).compile();

    dataSource = module.get(DataSource);
    refreshTokenRepository = module.get(IRefreshTokenRepository);
  });

  afterAll(async () => {
    await dataSource.destroy();
    await module.close();
  });

  it('should create and retrieve a refresh token by hash', async () => {
    const tokenHash = faker.string.alphanumeric(64);
    const recordId = faker.string.uuid();
    const userId = faker.string.uuid();
    const expiresAt = faker.date.soon({ days: 30 });

    await refreshTokenRepository.create({
      id: recordId,
      userId,
      tokenHash,
      expiresAt,
    });

    const found = await refreshTokenRepository.findByTokenHash(tokenHash);
    expect(found).not.toBeNull();
    expect(found?.id).toBe(recordId);
    expect(found?.userId).toBe(userId);
  });

  it('should revoke a refresh token', async () => {
    const tokenHash = faker.string.alphanumeric(64);
    const recordId = faker.string.uuid();
    const userId = faker.string.uuid();
    const expiresAt = faker.date.soon({ days: 30 });

    await refreshTokenRepository.create({
      id: recordId,
      userId,
      tokenHash,
      expiresAt,
    });

    const revokedAt = new Date();
    await refreshTokenRepository.revoke({ id: recordId, revokedAt });

    const found = await refreshTokenRepository.findByTokenHash(tokenHash);
    expect(found?.revokedAt?.getTime()).toBe(revokedAt.getTime());
  });
});

