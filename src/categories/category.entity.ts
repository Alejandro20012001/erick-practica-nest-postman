// src/categories/category.entity.ts
import {
  Column, CreateDateColumn, Entity, OneToMany,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Post } from '../posts/post.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 80 })
  name!: string;

  /** Versión del nombre apta para URL: "Programación Web" → "programacion-web" */
  @Column({ unique: true, length: 100 })
  slug: string;

  @Column({ type: 'text', default: '' })
  description: string;

  @Column({ default: true })
  isActive: boolean;

  /**
   * El lado "uno" de la relación. NO crea ninguna columna en esta tabla:
   * la clave foránea vive en `posts.category_id`. Esto solo permite pedir
   * las categorías con sus posts usando relations: ['posts'].
   */
  @OneToMany(() => Post, (post) => post.category)
  posts: Post[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}