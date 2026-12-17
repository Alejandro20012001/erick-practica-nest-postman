import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Category } from '../categories/category.entity';
import { User } from '../users/user.entity';
import { Post } from './post.entity';
import { PostsService } from './posts.service';

describe('PostsService', () => {
  let service: PostsService;
  const postRepository = {
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        { provide: getRepositoryToken(Post), useValue: postRepository },
        { provide: getRepositoryToken(Category), useValue: {} },
        { provide: getRepositoryToken(User), useValue: {} },
      ],
    }).compile();

    service = module.get<PostsService>(PostsService);
  });

  it('removes an existing post', async () => {
    const post = { id: 'post-id' } as Post;
    postRepository.findOne.mockResolvedValue(post);

    await expect(service.remove(post.id)).resolves.toBeUndefined();

    expect(postRepository.remove).toHaveBeenCalledWith(post);
  });

  it('does not remove a post that does not exist', async () => {
    postRepository.findOne.mockResolvedValue(null);

    await expect(service.remove('missing-id')).rejects.toBeInstanceOf(NotFoundException);

    expect(postRepository.remove).not.toHaveBeenCalled();
  });
});
