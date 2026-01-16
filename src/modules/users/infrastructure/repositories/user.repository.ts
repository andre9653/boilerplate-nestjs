import { Injectable } from '@nestjs/common';
import { UserEntity } from '../../domain/entities/user.entity';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';

@Injectable()
export class UserRepository implements IUserRepository {
  private readonly users: Map<string, UserEntity> = new Map();

  async create(user: UserEntity): Promise<void> {
    this.users.set(user.id, user);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const normalizedEmail = email.toLowerCase().trim();
    const user = Array.from(this.users.values()).find(
      (u) => u.email === normalizedEmail,
    );
    return user || null;
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.users.get(id) || null;
  }
}
