// src/users/user.entity.ts
import {
  Column, CreateDateColumn, Entity,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true, length: 50 })
  username!: string;

  @Column({ unique: true, length: 150 })
  email!: string;

  /**
   * select: false hace que TypeORM NO traiga esta columna en los find()
   * normales. Es la forma más barata de evitar filtrar el hash de la
   * contraseña en una respuesta JSON por descuido.
   * Para leerla explícitamente (en el login) hay que pedirla con
   * addSelect('user.password') — lo hacemos en la página 7.
   */
  @Column({ select: false })
  password!: string;

  @Column({ default: 'user' })
  role!: string;

  @Column({ default: true })
  isActive!: boolean;

  /**
   * Nombre del archivo de la foto de perfil. Se llena en la página 11.
   *
   * ⚠️ El `type: 'varchar'` es OBLIGATORIO aquí, no decorativo. Ver la nota
   * de abajo: sin él la aplicación compila pero no arranca.
   */
  @Column({ type: 'varchar', length: 255, nullable: true })
  profile!: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}