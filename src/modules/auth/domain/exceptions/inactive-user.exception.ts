import { DomainException } from '@core/domain/exceptions';

export class InactiveUserException extends DomainException {
  constructor() {
    super('Usuário inativo', 'INACTIVE_USER');
  }
}
