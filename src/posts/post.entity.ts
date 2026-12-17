// src/posts/post.entity.ts
import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Category } from '../categories/category.entity';
import { User } from '../users/user.entity';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 200 })
  title!: string;

  @Column({ unique: true, length: 220 })
  slug!: string;

  /** `text` y no `varchar`: el contenido de un artículo no tiene tope razonable. */
  @Column({ type: 'text' })
  content!: string;

  @Column({ default: false })
  published!: boolean;

  /**
   * Un post SIEMPRE tiene categoría (nullable: false).
   * onDelete RESTRICT: PostgreSQL impedirá borrar una categoría con posts.
   */
  @ManyToOne(() => Category, (category) => category.posts, {
    eager: true,
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  /**
   * El autor SÍ puede faltar (nullable: true).
   * onDelete SET NULL: si se borra el usuario, el artículo sobrevive y
   * queda sin autor, en vez de desaparecer con él.
   */
  @ManyToOne(() => User, { eager: true, nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'author_id' })
  author!: User | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}