import { UserEntity } from '../../domain/entities/user.entity';
import { UserRole } from '../../domain/entities/user-role';
import { RegisterUserDto } from '../dto/register-user.dto';
import { UserResponseDto } from '../dto/user-response.dto';

export class UserMapper {
  static toEntity(
    id: string,
    dto: RegisterUserDto,
    hashedPassword: string,
    role: UserRole = UserRole.USER,
  ): UserEntity {
    return UserEntity.create({
      id,
      email: dto.email,
      name: dto.name,
      passwordHash: hashedPassword,
      role,
      isActive: true,
    });
  }

  static toResponseDto(entity: UserEntity): UserResponseDto {
    return new UserResponseDto(
      entity.id,
      entity.email,
      entity.name,
      entity.createdAt,
    );
  }
}
