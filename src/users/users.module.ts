// src/users/users.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
  // ⬇️ IMPRESCINDIBLE: sin esto, AuthModule no podrá inyectar UsersService
  //    en la página 7 y Nest fallará al arrancar.
  exports: [UsersService],
})
export class UsersModule {}