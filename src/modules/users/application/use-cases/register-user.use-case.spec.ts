import { describe, expect, it, vi } from 'vitest';
import { DomainException } from '@core/domain/exceptions';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { RegisterUserUseCase } from './register-user.use-case';
import { UserFactory } from '../../tests/factories/user.factory';

describe('RegisterUserUseCase', () => {
  it('should register a new user when data is valid (GWT)', async () => {
    const registerDto = UserFactory.createRegisterDto();
    const mockRepository: IUserRepository = {
      create: vi.fn().mockResolvedValue(undefined),
      findByEmail: vi.fn().mockResolvedValue(null),
      findById: vi.fn().mockResolvedValue(null),
    };

    const useCase = new RegisterUserUseCase(mockRepository);

    const result = await useCase.execute(registerDto);

    expect(result.email).toBe(registerDto.email.toLowerCase().trim());
    expect(result.name).toBe(registerDto.name.trim());
    expect(mockRepository.findByEmail).toHaveBeenCalledWith(registerDto.email);
    expect(mockRepository.create).toHaveBeenCalledTimes(1);
  });

  it('should throw DomainException when email already exists (GWT)', async () => {
    const registerDto = UserFactory.createRegisterDto();
    const existingUser = UserFactory.createEntity({ email: registerDto.email });

    const mockRepository: IUserRepository = {
      create: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue(existingUser),
      findById: vi.fn().mockResolvedValue(null),
    };

    const useCase = new RegisterUserUseCase(mockRepository);

    await expect(useCase.execute(registerDto)).rejects.toThrow(DomainException);
    await expect(useCase.execute(registerDto)).rejects.toThrow('E-mail já cadastrado');
    expect(mockRepository.findByEmail).toHaveBeenCalledWith(registerDto.email);
    expect(mockRepository.create).not.toHaveBeenCalled();
  });

  it('should normalize email to lowercase (GWT)', async () => {
    const registerDto = UserFactory.createRegisterDto({
      email: 'Test@Example.COM',
    });

    const mockRepository: IUserRepository = {
      create: vi.fn().mockResolvedValue(undefined),
      findByEmail: vi.fn().mockResolvedValue(null),
      findById: vi.fn().mockResolvedValue(null),
    };

    const useCase = new RegisterUserUseCase(mockRepository);

    const result = await useCase.execute(registerDto);

    expect(result.email).toBe('test@example.com');
    expect(mockRepository.findByEmail).toHaveBeenCalledWith(registerDto.email);
  });
});
