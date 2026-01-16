import { ApiProperty } from '@nestjs/swagger';

export class HttpErrorResponseDto {
  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({ example: 'Dados inválidos' })
  message: string | string[];

  @ApiProperty({ example: 'EMAIL_ALREADY_EXISTS', required: false })
  code?: string;

  @ApiProperty({ example: '2026-01-16T00:00:00.000Z' })
  timestamp: string;
}

