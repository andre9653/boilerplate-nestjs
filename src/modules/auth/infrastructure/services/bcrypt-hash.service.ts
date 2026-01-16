import { Injectable } from '@nestjs/common';
import { compare } from 'bcrypt';
import { IHashService } from '../../application/services/hash.service.interface';

@Injectable()
export class BcryptHashService implements IHashService {
  async compare(plain: string, hashed: string): Promise<boolean> {
    return compare(plain, hashed);
  }
}
