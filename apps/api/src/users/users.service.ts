import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate, Pagination } from 'nestjs-typeorm-paginate';
import { Repository } from 'typeorm';

import { UserCreateDto } from './dtos/user-create.dto';
import { UserUpdateDto } from './dtos/user-update.dto';
import { toDto, UserDto } from './dtos/user.dto';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
  ) {}

  async create(userCreateDto: UserCreateDto): Promise<UserDto> {
    return this.usersRepository.save(this.usersRepository.create(userCreateDto)).then(toDto);
  }

  async update(id: string, userUpdateDto: UserUpdateDto): Promise<UserDto> {
    const user = await this.usersRepository.preload({ id, ...userUpdateDto });
    if (!user) throw new NotFoundException();

    return this.usersRepository.save(user).then(toDto);
  }

  async findAll(): Promise<UserDto[]> {
    const users = await this.usersRepository.find({
      select: {
        id: true,
        createdAt: true,
        updatedAt: true,
        isActive: true,
        deletedAt: true,
        name: true,
        email: true,
        role: true,
      },
    });

    return users.map(toDto);
  }

  async findAndPaginate(page = 1, limit = 10): Promise<Pagination<UserDto>> {
    const result = await paginate<UserEntity>(
      this.usersRepository,
      { page, limit },
      {
        select: {
          id: true,
          createdAt: true,
          updatedAt: true,
          isActive: true,
          deletedAt: true,
          name: true,
          email: true,
          role: true,
        },
        order: { createdAt: 'DESC' },
      },
    );

    return { ...result, items: result.items.map(toDto) };
  }

  async findOne(id: string): Promise<UserDto | null> {
    const user = await this.usersRepository.findOne({ where: { id } });

    return user ? toDto(user) : null;
  }

  async findOneByEmail(email: string, relations?: any): Promise<UserEntity | null> {
    return this.usersRepository.findOne({ where: { email }, relations });
  }

  async softDelete(id: string): Promise<void> {
    await this.usersRepository.softDelete(id);
  }
}
