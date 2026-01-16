import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { HttpStatus } from '@nestjs/common';
import { HttpErrorResponseDto } from '@common/swagger';
import { LoginRequestDto } from '../dto/login-request.dto';
import { LoginResponseDto } from '../dto/login-response.dto';

export function ApiLogin() {
  return applyDecorators(
    ApiOperation({
      summary: 'Autenticar usuário',
      description:
        'Realiza a autenticação do usuário via e-mail e senha. Retorna Access Token e Refresh Token para manutenção da sessão.',
      operationId: 'login',
    }),
    ApiBody({ type: LoginRequestDto }),
    ApiResponse({
      status: HttpStatus.OK,
      description: 'Autenticação realizada com sucesso',
      type: LoginResponseDto,
    }),
    ApiResponse({
      status: HttpStatus.BAD_REQUEST,
      description: 'Dados inválidos',
      type: HttpErrorResponseDto,
    }),
    ApiResponse({
      status: HttpStatus.UNAUTHORIZED,
      description: 'Credenciais inválidas',
      type: HttpErrorResponseDto,
    }),
    ApiResponse({
      status: HttpStatus.FORBIDDEN,
      description: 'Usuário inativo',
      type: HttpErrorResponseDto,
    }),
  );
}

export function ApiAuthTag() {
  return applyDecorators(
    ApiTags('Auth'),
    ApiOperation({
      summary: 'Autenticação',
      description: `
      ### Endpoints relacionados a autenticação

      - **POST /auth/login**: Autenticar usuário
      `,
    }),
  );
}
