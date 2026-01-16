import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { LoginDto } from '../../application/dto/login.dto';
import { LoginRequestDto } from '../dto/login-request.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { ApiLogin, ApiAuthTag } from './auth.controller.doc';
import { AuditInterceptor } from '@common/interceptors';

@ApiAuthTag()
@Controller('auth')
@UseInterceptors(AuditInterceptor)
export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiLogin()
  async login(
    @Body() requestDto: LoginRequestDto,
  ): Promise<LoginResponseDto> {
    const input = new LoginDto(requestDto.email, requestDto.password);

    const output = await this.loginUseCase.execute(input);

    return {
      accessToken: output.accessToken,
      refreshToken: output.refreshToken,
      expiresIn: output.expiresIn,
    };
  }
}
