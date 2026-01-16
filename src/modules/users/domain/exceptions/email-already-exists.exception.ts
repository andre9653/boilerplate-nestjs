import { DomainException } from '@core/domain/exceptions';

export class EmailAlreadyExistsException extends DomainException {
  constructor() {
    super('E-mail já cadastrado', 'EMAIL_ALREADY_EXISTS');
  }
}

