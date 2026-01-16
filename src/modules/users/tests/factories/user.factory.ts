import { faker } from '@faker-js/faker';
import { RegisterUserDto } from '../../application/dto/register-user.dto';
import { UserEntity } from '../../domain/entities/user.entity';
import { UserRole } from '../../domain/entities/user-role';

export class UserFactory {
  static createEntity(overrides: Partial<{
    id: string;
    email: string;
    name: string;
    passwordHash: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
  }> = {}): UserEntity {
    const defaults = {
      id: faker.string.uuid(),
      email: faker.internet.email().toLowerCase(),
      name: faker.person.fullName(),
      passwordHash: faker.internet.password({ length: 64 }),
      role: UserRole.USER,
      isActive: true,
      createdAt: new Date(),
    };

    const data = { ...defaults, ...overrides };
    return UserEntity.create(data);
  }

  static createRegisterDto(overrides: Partial<{
    email: string;
    name: string;
    password: string;
  }> = {}): RegisterUserDto {
    return new RegisterUserDto(
      overrides.email ?? faker.internet.email().toLowerCase(),
      overrides.name ?? faker.person.fullName(),
      overrides.password ?? faker.internet.password({ length: 12 }),
    );
  }

  static create(overrides: Partial<{
    id: string;
    email: string;
    name: string;
    passwordHash: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
  }> = {}) {
    return {
      id: faker.string.uuid(),
      email: faker.internet.email().toLowerCase(),
      name: faker.person.fullName(),
      passwordHash: faker.internet.password({ length: 64 }),
      role: UserRole.USER,
      isActive: true,
      createdAt: new Date(),
      ...overrides,
    };
  }
}
