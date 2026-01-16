import { Test, TestingModule } from '@nestjs/testing';
import { describe, expect, it, beforeAll } from 'vitest';
import { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserRepository } from '../../infrastructure/repositories/user.repository';
import { UserFactory } from '../factories/user.factory';

describe('User Integration (In-Memory Repository)', () => {
  let module: TestingModule;
  let userRepository: IUserRepository;
  let registerUserUseCase: RegisterUserUseCase;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      providers: [
        RegisterUserUseCase,
        {
          provide: IUserRepository,
          useClass: UserRepository,
        },
      ],
    }).compile();

    userRepository = module.get<IUserRepository>(IUserRepository);
    registerUserUseCase = module.get<RegisterUserUseCase>(RegisterUserUseCase);
  });

  it('should persist user in repository', async () => {
    const registerDto = UserFactory.createRegisterDto();

    const result = await registerUserUseCase.execute(registerDto);

    expect(result).toBeDefined();
    expect(result.email).toBe(registerDto.email.toLowerCase().trim());
    expect(result.name).toBe(registerDto.name.trim());
    expect(result.id).toBeDefined();

    const savedUser = await userRepository.findByEmail(registerDto.email);
    expect(savedUser).toBeDefined();
    expect(savedUser?.email).toBe(registerDto.email.toLowerCase().trim());
  });

  it('should find user by id after creation', async () => {
    const registerDto = UserFactory.createRegisterDto();

    const result = await registerUserUseCase.execute(registerDto);

    const foundUser = await userRepository.findById(result.id);
    expect(foundUser).toBeDefined();
    expect(foundUser?.id).toBe(result.id);
    expect(foundUser?.email).toBe(result.email);
  });

  it('should prevent duplicate email registration', async () => {
    const registerDto = UserFactory.createRegisterDto();

    await registerUserUseCase.execute(registerDto);

    await expect(registerUserUseCase.execute(registerDto)).rejects.toThrow();
  });

  it('should handle multiple users with different emails', async () => {
    const user1 = UserFactory.createRegisterDto();
    const user2 = UserFactory.createRegisterDto({ email: 'different@example.com' });

    const result1 = await registerUserUseCase.execute(user1);
    const result2 = await registerUserUseCase.execute(user2);

    expect(result1.email).not.toBe(result2.email);
    expect(result1.id).not.toBe(result2.id);

    const found1 = await userRepository.findByEmail(user1.email);
    const found2 = await userRepository.findByEmail(user2.email);

    expect(found1).toBeDefined();
    expect(found2).toBeDefined();
    expect(found1?.id).toBe(result1.id);
    expect(found2?.id).toBe(result2.id);
  });
});
