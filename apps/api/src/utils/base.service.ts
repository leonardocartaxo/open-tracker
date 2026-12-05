import { NotFoundException } from '@nestjs/common';
import { paginate, Pagination } from 'nestjs-typeorm-paginate';
import {
  DeepPartial,
  EntityManager,
  FindManyOptions,
  FindOptionsRelations,
  FindOptionsWhere,
  ObjectLiteral,
  QueryRunner,
  RemoveOptions,
  SaveOptions,
} from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import type { UpdateOptions } from 'typeorm/repository/UpdateOptions';

import BaseRepository from './base.repository';
import { IPaginationOptions } from './find-and-paginate';

export abstract class BaseService<
  Entity extends ObjectLiteral,
  Dto,
  CreateDto extends DeepPartial<Entity>,
  UpdateDto extends QueryDeepPartialEntity<Entity>,
> {
  protected constructor(
    private readonly baseRepository: BaseRepository<Entity>,
    private readonly funcEntityToDto: (entity: Entity) => Dto,
    protected readonly populateRelations: FindOptionsRelations<Entity> = {},
  ) {}

  async getNewQueryRunner(): Promise<QueryRunner> {
    return await this.baseRepository.getNewQueryRunner();
  }

  async create(createDto: CreateDto, options?: SaveOptions, manager?: EntityManager): Promise<Dto> {
    const entity = await this.baseRepository.save(createDto, options, manager);

    return this.funcEntityToDto(entity);
  }

  async getEntity(
    id: string,
    manager?: EntityManager,
    populateRelations: FindOptionsRelations<Entity> = this.populateRelations,
  ): Promise<Entity> {
    const entity = await this.baseRepository.getById(id, populateRelations, manager);
    if (!entity) throw new NotFoundException();

    return entity;
  }

  async getById(
    id: string,
    manager?: EntityManager,
    populateRelations: FindOptionsRelations<Entity> = this.populateRelations,
  ): Promise<Dto> {
    const entity = await this.getEntity(id, manager, populateRelations);

    return this.funcEntityToDto(entity);
  }

  async getAll(populateRelations: FindOptionsRelations<Entity> = this.populateRelations): Promise<Dto[]> {
    const entities = await this.baseRepository.getAll(populateRelations);

    return entities.map((it) => this.funcEntityToDto(it));
  }

  async update(id: string, updateDto: UpdateDto, options?: UpdateOptions, manager?: EntityManager): Promise<Dto> {
    await this.baseRepository.update(id, updateDto, options, manager);

    return await this.getById(id, manager);
  }

  async delete(id: string, manager?: EntityManager): Promise<boolean> {
    const result = await this.baseRepository.delete(id, manager);

    return (result.affected ?? 0) > 0;
  }

  async softDelete(id: string, manager?: EntityManager): Promise<boolean> {
    const result = await this.baseRepository.softDelete(id, manager);

    return (result.affected ?? 0) > 0;
  }

  async remove(entity: Entity, options?: RemoveOptions, manager?: EntityManager): Promise<boolean> {
    const entityRemoved = await this.baseRepository.removeEntity(entity, options, manager);

    return !!entityRemoved;
  }

  async softRemove(id: string, options?: RemoveOptions, manager?: EntityManager): Promise<boolean> {
    const entity = await this.baseRepository.getById(id, this.populateRelations, manager);
    if (!entity) {
      throw new NotFoundException();
    }
    const result = await this.baseRepository.softRemove(entity, options, manager);

    return (result.affected ?? 0) > 0;
  }

  async findAndPaginate(
    paginationOptions: IPaginationOptions = { limit: 10, page: 1 },
    searchOptions: FindOptionsWhere<Entity> | FindManyOptions<Entity> = {},
  ): Promise<Pagination<Dto>> {
    const pagination = await paginate<Entity>(this.baseRepository, paginationOptions, searchOptions);

    return {
      ...pagination,
      items: pagination.items.map((it) => this.funcEntityToDto(it)),
    };
  }
}
