import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { UseCase } from '@core/use-cases/use-case.interface';
import { IUserRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { IRefreshTokenRepository } from '../../domain/repositories/refresh-token.repository.interface';
import { InvalidCredentialsException } from '../../domain/exceptions/invalid-credentials.exception';
import { InactiveUserException } from '../../domain/exceptions/inactive-user.exception';
import { IHashService } from '../services/hash.service.interface';
import { ITokenService } from '../services/token.service.interface';
import { LoginDto } from '../dto/login.dto';
import { LoginResponseDto } from '../dto/login-response.dto';

@Injectable()
export class LoginUseCase implements UseCase<LoginDto, LoginResponseDto> {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly hashService: IHashService,
    private readonly tokenService: ITokenService,
    private readonly refreshTokenRepository: IRefreshTokenRepository,
  ) {}

  async execute(input: LoginDto): Promise<LoginResponseDto> {
    const user = await this.userRepository.findByEmail(input.email);

    if (!user) {
      throw new InvalidCredentialsException();
    }

    if (!user.isActive) {
      throw new InactiveUserException();
    }

    const isPasswordValid = await this.hashService.compare(
      input.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }

    const accessToken = await this.tokenService.generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = await this.tokenService.generateRefreshToken({
      userId: user.id,
    });

    const refreshTokenHash = this.tokenService.hashToken(refreshToken);
    const refreshTokenId = randomUUID();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.refreshTokenRepository.create({
      id: refreshTokenId,
      userId: user.id,
      tokenHash: refreshTokenHash,
      expiresAt,
    });

    const expiresIn = 15 * 60;

    return new LoginResponseDto(accessToken, refreshToken, expiresIn);
  }
}
