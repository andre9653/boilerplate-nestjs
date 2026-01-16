import { DynamicModule, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnvService } from '@infra/config/env/env.service';

@Module({})
export class DatabaseModule {
  static forRoot(): DynamicModule {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      return { module: DatabaseModule };
    }

    return {
      module: DatabaseModule,
      imports: [
        TypeOrmModule.forRootAsync({
          inject: [EnvService],
          useFactory: (env: EnvService) => {
            const dbUrl = env.get('DATABASE_URL');
            return {
              type: 'postgres',
              url: dbUrl,
              autoLoadEntities: true,
              synchronize: false,
            };
          },
        }),
      ],
    };
  }
}

