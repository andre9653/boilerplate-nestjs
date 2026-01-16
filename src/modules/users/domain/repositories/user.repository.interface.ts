import { UserEntity } from '../entities/user.entity';

export abstract class IUserRepository {
  abstract create(user: UserEntity): Promise<void>;
  abstract findByEmail(email: string): Promise<UserEntity | null>;
  abstract findById(id: string): Promise<UserEntity | null>;
}
