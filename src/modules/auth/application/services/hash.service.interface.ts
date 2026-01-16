export abstract class IHashService {
  abstract compare(plain: string, hashed: string): Promise<boolean>;
}
