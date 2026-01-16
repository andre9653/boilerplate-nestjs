import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { UseCase } from '@core/use-cases/use-case.interface';
import { EmailAlreadyExistsException } from '../../domain/exceptions/email-already-exists.exception';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { RegisterUserDto } from '../dto/register-user.dto';
import { UserResponseDto } from '../dto/user-response.dto';
import { UserMapper } from '../mappers/user.mapper';

@Injectable()
export class RegisterUserUseCase
  implements UseCase<RegisterUserDto, UserResponseDto>
{
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: RegisterUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.findByEmail(input.email);

    if (existingUser) {
      throw new EmailAlreadyExistsException();
    }

    const userId = randomUUID();
    const hashedPassword = input.password;

    const user = UserMapper.toEntity(userId, input, hashedPassword);

    await this.userRepository.create(user);

    return UserMapper.toResponseDto(user);
  }
}
