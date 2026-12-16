import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { BaseService } from '../utils/base.service';
import { UserCreateDto } from './dtos/user-create.dto';
import { UserUpdateDto } from './dtos/user-update.dto';
import { toDto, UserDto } from './dtos/user.dto';
import { UserEntity } from './entities/user.entity';
import { UserRepository } from './user.repository';

@Injectable()
export class UsersService extends BaseService<UserEntity, UserDto, UserCreateDto, UserUpdateDto> {
  constructor(
    @InjectRepository(UserRepository)
    private usersRepository: UserRepository,
  ) {
    super(usersRepository, toDto);
  }

  async findOneByEmail(email: string, relations?: any): Promise<UserEntity | null> {
    return this.usersRepository.findOne({ where: { email }, relations });
  }
}
