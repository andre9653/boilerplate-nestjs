import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case';
import { RegisterUserDto } from '../../application/dto/register-user.dto';
import { RegisterUserRequestDto } from '../dto/register-user-request.dto';
import { RegisterUserResponseDto } from '../dto/register-user-response.dto';
import { ApiRegisterUser, ApiUsersTag } from './user.controller.doc';
import { AuditInterceptor } from '@common/interceptors';

@ApiUsersTag()
@Controller('users')
@UseInterceptors(AuditInterceptor)
export class UserController {
  constructor(private readonly registerUserUseCase: RegisterUserUseCase) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiRegisterUser()
  async register(
    @Body() requestDto: RegisterUserRequestDto,
  ): Promise<RegisterUserResponseDto> {
    const input = new RegisterUserDto(
      requestDto.email,
      requestDto.name,
      requestDto.password,
    );

    const output = await this.registerUserUseCase.execute(input);

    return {
      id: output.id,
      email: output.email,
      name: output.name,
      createdAt: output.createdAt,
    };
  }
}
