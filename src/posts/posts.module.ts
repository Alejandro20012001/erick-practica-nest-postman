// src/posts/posts.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { Post } from './post.entity';
import { Category } from '../categories/category.entity';
import { User } from '../users/user.entity';

@Module({
  // Tres repositorios: el propio y los dos que el servicio necesita resolver.
  imports: [TypeOrmModule.forFeature([Post, Category, User])],
  controllers: [PostsController],
  providers: [PostsService],
  exports: [PostsService],
})
export class PostsModule {}