import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './presentation/controllers/user.controller';
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case';
import { IUserRepository } from './domain/repositories/user.repository.interface';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { UserOrmEntity } from './infrastructure/persistence/user.orm-entity';
import { TypeOrmUserRepository } from './infrastructure/repositories/typeorm-user.repository';
import { EnvService } from '@infra/config/env/env.service';

@Module({
  imports: (() => {
    const databaseUrl = process.env.DATABASE_URL;
    return databaseUrl ? [TypeOrmModule.forFeature([UserOrmEntity])] : [];
  })(),
  controllers: [UserController],
  providers: [
    RegisterUserUseCase,
    {
      provide: IUserRepository,
      inject: [EnvService, ...(process.env.DATABASE_URL ? [TypeOrmUserRepository] : [])],
      useFactory: (env: EnvService, typeOrmRepo?: TypeOrmUserRepository) => {
        const databaseUrl = env.get('DATABASE_URL');
        if (databaseUrl && typeOrmRepo) {
          return typeOrmRepo;
        }
        return new UserRepository();
      },
    },
    ...(process.env.DATABASE_URL ? [TypeOrmUserRepository] : []),
  ],
  exports: [IUserRepository],
})
export class UsersModule {}
