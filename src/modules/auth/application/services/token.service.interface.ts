export type AccessTokenPayload = Readonly<{
  userId: string;
  email: string;
  role: string;
}>;

export type RefreshTokenPayload = Readonly<{
  userId: string;
}>;

export abstract class ITokenService {
  abstract generateAccessToken(payload: AccessTokenPayload): Promise<string>;
  abstract generateRefreshToken(payload: RefreshTokenPayload): Promise<string>;
  abstract hashToken(token: string): string;
}
