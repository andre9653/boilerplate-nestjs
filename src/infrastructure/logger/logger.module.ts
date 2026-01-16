import { Global, Module } from '@nestjs/common';
import { MyLogger } from './logger.service';
import { EnvModule } from '@infra/config/env/env.module';

@Global()
@Module({
  imports: [EnvModule],
  providers: [MyLogger],
  exports: [MyLogger],
})
export class LoggerModule {}
