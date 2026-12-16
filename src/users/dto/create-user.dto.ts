// src/users/dto/create-user.dto.ts
import {
  IsBoolean, IsEmail, IsIn, IsOptional,
  IsString, Matches, MaxLength, MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(3, { message: 'El usuario debe tener al menos 3 caracteres' })
  @MaxLength(50)
  @Matches(/^[a-zA-Z0-9_.-]+$/, {
    message: 'El usuario solo admite letras, números, guion, guion bajo y punto',
  })
  username!: string;

  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @MaxLength(150)
  email!: string;

  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @MaxLength(72, { message: 'La contraseña no puede superar 72 caracteres' })
  password!: string;

  @IsOptional()
  @IsIn(['user', 'admin'], { message: 'El rol debe ser user o admin' })
  role?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}