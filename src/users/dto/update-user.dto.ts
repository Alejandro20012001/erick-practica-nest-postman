// src/users/dto/update-user.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

/** Todos los campos de CreateUserDto, opcionales, con sus mismas validaciones. */
export class UpdateUserDto extends PartialType(CreateUserDto) {}