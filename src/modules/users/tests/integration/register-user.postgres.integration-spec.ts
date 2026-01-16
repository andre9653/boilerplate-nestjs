import { Test, TestingModule } from '@nestjs/testing';
import { beforeAll, afterAll, describe, expect, it } from 'vitest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserFactory } from '../factories/user.factory';
import { UserOrmEntity } from '../../infrastructure/persistence/user.orm-entity';
import { TypeOrmUserRepository } from '../../infrastructure/repositories/typeorm-user.repository';

const databaseUrl = process.env.DATABASE_URL;
const describeIf = databaseUrl ? describe : describe.skip;

describeIf('User Integration (Postgres + TypeORM)', () => {
  let module: TestingModule;
  let dataSource: DataSource;
  let userRepository: IUserRepository;
  let registerUserUseCase: RegisterUserUseCase;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'postgres',
          url: databaseUrl,
          entities: [UserOrmEntity],
          synchronize: true,
          dropSchema: true,
        }),
        TypeOrmModule.forFeature([UserOrmEntity]),
      ],
      providers: [
        RegisterUserUseCase,
        {
          provide: IUserRepository,
          useClass: TypeOrmUserRepository,
        },
      ],
    }).compile();

    dataSource = module.get(DataSource);
    userRepository = module.get<IUserRepository>(IUserRepository);
    registerUserUseCase = module.get(RegisterUserUseCase);
  });

  afterAll(async () => {
    await dataSource.destroy();
    await module.close();
  });

  it('should persist user in Postgres', async () => {
    const registerDto = UserFactory.createRegisterDto();

    const result = await registerUserUseCase.execute(registerDto);

    const savedUser = await userRepository.findById(result.id);
    expect(savedUser).not.toBeNull();
    expect(savedUser?.email).toBe(registerDto.email.toLowerCase().trim());
  });
});

