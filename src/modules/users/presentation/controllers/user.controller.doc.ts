import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { HttpStatus } from '@nestjs/common';
import { HttpErrorResponseDto } from '@common/swagger';
import { RegisterUserRequestDto } from '../dto/register-user-request.dto';
import { RegisterUserResponseDto } from '../dto/register-user-response.dto';

export function ApiRegisterUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Registrar novo usuário',
      description:
        'Cria um novo usuário no sistema. O e-mail será normalizado para lowercase e a senha deve ter no mínimo 8 caracteres.',
        operationId: 'registerUser',
    }),
    ApiBody({ type: RegisterUserRequestDto }),
    ApiResponse({
      status: HttpStatus.CREATED,
      description: 'Usuário criado com sucesso',
      type: RegisterUserResponseDto,
    }),
    ApiResponse({
      status: HttpStatus.BAD_REQUEST,
      description: 'Dados inválidos',
      type: HttpErrorResponseDto,
    }),
    ApiResponse({
      status: HttpStatus.CONFLICT,
      description: 'E-mail já cadastrado',
      type: HttpErrorResponseDto,
    }),
  );
}

export function ApiUsersTag() {
  return ApiTags('Users');
}
