import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '@modules/users/users.module';
import { IRefreshTokenRepository } from './domain/repositories/refresh-token.repository.interface';
import { RefreshTokenOrmEntity } from './infrastructure/persistence/refresh-token.orm-entity';
import { InMemoryRefreshTokenRepository } from './infrastructure/repositories/in-memory-refresh-token.repository';
import { TypeOrmRefreshTokenRepository } from './infrastructure/repositories/typeorm-refresh-token.repository';
import { EnvService } from '@infra/config/env/env.service';
import { IHashService } from './application/services/hash.service.interface';
import { ITokenService } from './application/services/token.service.interface';
import { BcryptHashService } from './infrastructure/services/bcrypt-hash.service';
import { JwtTokenService } from './infrastructure/services/jwt-token.service';
import { LoginUseCase } from './application/use-cases/login.use-case';
import { AuthController } from './presentation/controllers/auth.controller';

@Module({
  imports: [
    UsersModule,
    (() => {
      const databaseUrl = process.env.DATABASE_URL;
      return databaseUrl ? [TypeOrmModule.forFeature([RefreshTokenOrmEntity])] : [];
    })(),
  ],
  controllers: [AuthController],
  providers: [
    LoginUseCase,
    {
      provide: IHashService,
      useClass: BcryptHashService,
    },
    {
      provide: ITokenService,
      useClass: JwtTokenService,
    },
    {
      provide: IRefreshTokenRepository,
      inject: [EnvService, ...(process.env.DATABASE_URL ? [TypeOrmRefreshTokenRepository] : [])],
      useFactory: (env: EnvService, typeOrmRepo?: TypeOrmRefreshTokenRepository) => {
        const databaseUrl = env.get('DATABASE_URL');
        if (databaseUrl && typeOrmRepo) {
          return typeOrmRepo;
        }
        return new InMemoryRefreshTokenRepository();
      },
    },
    ...(process.env.DATABASE_URL ? [TypeOrmRefreshTokenRepository] : []),
  ],
  exports: [IRefreshTokenRepository],
})
export class AuthModule {}

