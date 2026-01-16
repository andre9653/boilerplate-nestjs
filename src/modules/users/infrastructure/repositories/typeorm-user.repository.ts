import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../../domain/entities/user.entity';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserOrmEntity } from '../persistence/user.orm-entity';

@Injectable()
export class TypeOrmUserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly users: Repository<UserOrmEntity>,
  ) {}

  async create(user: UserEntity): Promise<void> {
    await this.users.save(
      this.users.create({
        id: user.id,
        email: user.email,
        name: user.name,
        passwordHash: user.passwordHash,
        role: user.role,
        isActive: user.isActive,
      }),
    );
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const normalizedEmail = email.toLowerCase().trim();

    const found = await this.users.findOne({ where: { email: normalizedEmail } });
    if (!found) {
      return null;
    }

    return UserEntity.create({
      id: found.id,
      email: found.email,
      name: found.name,
      passwordHash: found.passwordHash,
      role: found.role,
      isActive: found.isActive,
      createdAt: found.createdAt,
    });
  }

  async findById(id: string): Promise<UserEntity | null> {
    const found = await this.users.findOne({ where: { id } });
    if (!found) {
      return null;
    }

    return UserEntity.create({
      id: found.id,
      email: found.email,
      name: found.name,
      passwordHash: found.passwordHash,
      role: found.role,
      isActive: found.isActive,
      createdAt: found.createdAt,
    });
  }
}

