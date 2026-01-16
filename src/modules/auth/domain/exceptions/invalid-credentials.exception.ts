import { DomainException } from '@core/domain/exceptions';

export class InvalidCredentialsException extends DomainException {
  constructor() {
    super('Credenciais inválidas', 'INVALID_CREDENTIALS');
  }
}
