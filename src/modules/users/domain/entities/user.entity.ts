import { DomainException } from '@core/domain/exceptions';
import { UserRole } from './user-role';

export class UserEntity {
  private constructor(
    private readonly _id: string,
    private readonly _email: string,
    private readonly _name: string,
    private readonly _passwordHash: string,
    private readonly _role: UserRole,
    private readonly _isActive: boolean,
    private readonly _createdAt: Date,
  ) {}

  get id(): string {
    return this._id;
  }

  get email(): string {
    return this._email;
  }

  get name(): string {
    return this._name;
  }

  get passwordHash(): string {
    return this._passwordHash;
  }

  get role(): UserRole {
    return this._role;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  static create(
    props: Readonly<{
      id: string;
      email: string;
      name: string;
      passwordHash: string;
      role?: UserRole;
      isActive?: boolean;
      createdAt?: Date;
    }>,
  ): UserEntity {
    const { id, email, name, passwordHash } = props;
    const role = props.role ?? UserRole.USER;
    const isActive = props.isActive ?? true;
    const createdAt = props.createdAt ?? new Date();

    if (!id || id.trim().length === 0) {
      throw new DomainException('ID do usuário é obrigatório', 'INVALID_USER_ID');
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new DomainException('E-mail inválido', 'INVALID_EMAIL');
    }

    if (!name || name.trim().length === 0) {
      throw new DomainException('Nome é obrigatório', 'INVALID_USER_NAME');
    }

    if (!passwordHash || passwordHash.trim().length === 0) {
      throw new DomainException(
        'Password hash é obrigatório',
        'INVALID_PASSWORD_HASH',
      );
    }

    if (!Object.values(UserRole).includes(role)) {
      throw new DomainException('Role inválida', 'INVALID_USER_ROLE');
    }

    return new UserEntity(
      id,
      email.toLowerCase().trim(),
      name.trim(),
      passwordHash,
      role,
      isActive,
      createdAt,
    );
  }
}
