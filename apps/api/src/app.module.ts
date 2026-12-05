import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { typeOrmModuleOptions } from './database/typeorm-options';
import { DevicesModule } from './devices/devices.module';
import { HealthController } from './health/health.controller';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: typeOrmModuleOptions,
    }),
    UsersModule,
    AuthModule,
    CompaniesModule,
    DevicesModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
