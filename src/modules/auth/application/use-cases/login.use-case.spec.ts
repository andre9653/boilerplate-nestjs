import { describe, expect, it, vi } from 'vitest';
import { DomainException } from '@core/domain/exceptions';
import { IUserRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { IRefreshTokenRepository } from '../../domain/repositories/refresh-token.repository.interface';
import { InvalidCredentialsException } from '../../domain/exceptions/invalid-credentials.exception';
import { InactiveUserException } from '../../domain/exceptions/inactive-user.exception';
import { IHashService } from '../services/hash.service.interface';
import { ITokenService } from '../services/token.service.interface';
import { LoginUseCase } from './login.use-case';
import { LoginDto } from '../dto/login.dto';
import { UserFactory } from '@modules/users/tests/factories/user.factory';
import { faker } from '@faker-js/faker';

describe('LoginUseCase', () => {
  it('should login successfully when credentials are correct and user is active (GWT)', async () => {
    const email = faker.internet.email().toLowerCase();
    const password = faker.internet.password();
    const hashedPassword = faker.internet.password({ length: 64 });
    const userWithHashedPassword = UserFactory.createEntity({
      email,
      passwordHash: hashedPassword,
      isActive: true,
    });

    const accessToken = faker.string.alphanumeric(100);
    const refreshToken = faker.string.alphanumeric(100);
    const refreshTokenHash = faker.string.alphanumeric(64);

    const mockUserRepository: IUserRepository = {
      create: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue(userWithHashedPassword),
      findById: vi.fn(),
    };

    const mockHashService: IHashService = {
      compare: vi.fn().mockResolvedValue(true),
    };

    const mockTokenService: ITokenService = {
      generateAccessToken: vi.fn().mockResolvedValue(accessToken),
      generateRefreshToken: vi.fn().mockResolvedValue(refreshToken),
      hashToken: vi.fn().mockReturnValue(refreshTokenHash),
    };

    const mockRefreshTokenRepository: IRefreshTokenRepository = {
      create: vi.fn().mockResolvedValue(undefined),
      findByTokenHash: vi.fn(),
      revoke: vi.fn(),
      revokeAllForUser: vi.fn(),
    };

    const useCase = new LoginUseCase(
      mockUserRepository,
      mockHashService,
      mockTokenService,
      mockRefreshTokenRepository,
    );

    const loginDto = new LoginDto(email, password);
    const result = await useCase.execute(loginDto);

    expect(result.accessToken).toBe(accessToken);
    expect(result.refreshToken).toBe(refreshToken);
    expect(result.expiresIn).toBe(15 * 60);
    expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
    expect(mockHashService.compare).toHaveBeenCalledWith(
      password,
      hashedPassword,
    );
    expect(mockTokenService.generateAccessToken).toHaveBeenCalledWith({
      userId: userWithHashedPassword.id,
      email: userWithHashedPassword.email,
      role: userWithHashedPassword.role,
    });
    expect(mockTokenService.generateRefreshToken).toHaveBeenCalledWith({
      userId: userWithHashedPassword.id,
    });
    expect(mockRefreshTokenRepository.create).toHaveBeenCalledTimes(1);
  });

  it('should throw InvalidCredentialsException when user does not exist (GWT)', async () => {
    const email = faker.internet.email().toLowerCase();
    const password = faker.internet.password();

    const mockUserRepository: IUserRepository = {
      create: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue(null),
      findById: vi.fn(),
    };

    const mockHashService: IHashService = {
      compare: vi.fn(),
    };

    const mockTokenService: ITokenService = {
      generateAccessToken: vi.fn(),
      generateRefreshToken: vi.fn(),
      hashToken: vi.fn(),
    };

    const mockRefreshTokenRepository: IRefreshTokenRepository = {
      create: vi.fn(),
      findByTokenHash: vi.fn(),
      revoke: vi.fn(),
      revokeAllForUser: vi.fn(),
    };

    const useCase = new LoginUseCase(
      mockUserRepository,
      mockHashService,
      mockTokenService,
      mockRefreshTokenRepository,
    );

    const loginDto = new LoginDto(email, password);

    await expect(useCase.execute(loginDto)).rejects.toThrow(
      InvalidCredentialsException,
    );
    await expect(useCase.execute(loginDto)).rejects.toThrow('Credenciais inválidas');
    expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
    expect(mockHashService.compare).not.toHaveBeenCalled();
  });

  it('should throw InactiveUserException when user is inactive (GWT)', async () => {
    const email = faker.internet.email().toLowerCase();
    const password = faker.internet.password();
    const user = UserFactory.createEntity({
      email,
      isActive: false,
    });

    const mockUserRepository: IUserRepository = {
      create: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue(user),
      findById: vi.fn(),
    };

    const mockHashService: IHashService = {
      compare: vi.fn(),
    };

    const mockTokenService: ITokenService = {
      generateAccessToken: vi.fn(),
      generateRefreshToken: vi.fn(),
      hashToken: vi.fn(),
    };

    const mockRefreshTokenRepository: IRefreshTokenRepository = {
      create: vi.fn(),
      findByTokenHash: vi.fn(),
      revoke: vi.fn(),
      revokeAllForUser: vi.fn(),
    };

    const useCase = new LoginUseCase(
      mockUserRepository,
      mockHashService,
      mockTokenService,
      mockRefreshTokenRepository,
    );

    const loginDto = new LoginDto(email, password);

    await expect(useCase.execute(loginDto)).rejects.toThrow(InactiveUserException);
    await expect(useCase.execute(loginDto)).rejects.toThrow('Usuário inativo');
    expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
    expect(mockHashService.compare).not.toHaveBeenCalled();
  });

  it('should throw InvalidCredentialsException when password is incorrect (GWT)', async () => {
    const email = faker.internet.email().toLowerCase();
    const password = faker.internet.password();
    const hashedPassword = faker.internet.password({ length: 64 });
    const user = UserFactory.createEntity({
      email,
      passwordHash: hashedPassword,
      isActive: true,
    });

    const mockUserRepository: IUserRepository = {
      create: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue(user),
      findById: vi.fn(),
    };

    const mockHashService: IHashService = {
      compare: vi.fn().mockResolvedValue(false),
    };

    const mockTokenService: ITokenService = {
      generateAccessToken: vi.fn(),
      generateRefreshToken: vi.fn(),
      hashToken: vi.fn(),
    };

    const mockRefreshTokenRepository: IRefreshTokenRepository = {
      create: vi.fn(),
      findByTokenHash: vi.fn(),
      revoke: vi.fn(),
      revokeAllForUser: vi.fn(),
    };

    const useCase = new LoginUseCase(
      mockUserRepository,
      mockHashService,
      mockTokenService,
      mockRefreshTokenRepository,
    );

    const loginDto = new LoginDto(email, password);

    await expect(useCase.execute(loginDto)).rejects.toThrow(
      InvalidCredentialsException,
    );
    await expect(useCase.execute(loginDto)).rejects.toThrow('Credenciais inválidas');
    expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
    expect(mockHashService.compare).toHaveBeenCalledWith(password, hashedPassword);
    expect(mockTokenService.generateAccessToken).not.toHaveBeenCalled();
  });
});
