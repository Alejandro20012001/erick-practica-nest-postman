import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { CategoriesService } from '../categories/categories.service';
import { User } from '../users/user.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './post.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private async buscarCategoria(categoryId: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id: categoryId } });
    if (!category) {
      throw new NotFoundException(`No existe una categoría con el id ${categoryId}`);
    }
    return category;
  }

  private async buscarAutor(authorId: string): Promise<User> {
    const author = await this.userRepository.findOne({ where: { id: authorId } });
    if (!author) {
      throw new NotFoundException(`No existe un usuario con el id ${authorId}`);
    }
    return author;
  }

  private async slugUnico(title: string, idActual?: string): Promise<string> {
    const base = CategoriesService.generarSlug(title);
    let slug = base;
    let suffix = 2;

    while (
      await this.postRepository.findOne({
        where: idActual ? { slug, id: Not(idActual) } : { slug },
      })
    ) {
      slug = `${base}-${suffix++}`;
    }

    return slug;
  }

  async create(dto: CreatePostDto): Promise<Post> {
    const category = await this.buscarCategoria(dto.categoryId);
    const author = dto.authorId ? await this.buscarAutor(dto.authorId) : null;
    const post = this.postRepository.create({
      title: dto.title.trim(),
      slug: await this.slugUnico(dto.title),
      content: dto.content,
      published: dto.published ?? false,
      category,
      author,
    });

    return this.postRepository.save(post);
  }

  async findAll(): Promise<Post[]> {
    return this.postRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Post> {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) throw new NotFoundException(`No existe un post con el id ${id}`);
    return post;
  }

  async findBySlug(slug: string): Promise<Post> {
    const post = await this.postRepository.findOne({ where: { slug } });
    if (!post) throw new NotFoundException(`No existe un post con el slug "${slug}"`);
    return post;
  }

  async update(id: string, dto: UpdatePostDto): Promise<Post> {
    const post = await this.findOne(id);

    if (dto.categoryId) post.category = await this.buscarCategoria(dto.categoryId);
    if (dto.authorId) post.author = await this.buscarAutor(dto.authorId);

    if (dto.title !== undefined) {
      post.title = dto.title.trim();
      post.slug = await this.slugUnico(dto.title, id);
    }
    if (dto.content !== undefined) post.content = dto.content;
    if (dto.published !== undefined) post.published = dto.published;

    return this.postRepository.save(post);
  }

  async remove(id: string): Promise<void> {
    const post = await this.findOne(id);
    await this.postRepository.remove(post);
  }
}
