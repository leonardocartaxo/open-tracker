import {
  DeepPartial,
  DeleteResult,
  EntityManager,
  EntityTarget,
  FindOptionsRelations,
  FindOptionsWhere,
  ObjectLiteral,
  QueryRunner,
  RemoveOptions,
  Repository,
  SaveOptions,
  UpdateResult,
} from 'typeorm';
import type { ObjectId } from 'typeorm/driver/mongodb/typings';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import type { UpdateOptions } from 'typeorm/repository/UpdateOptions';

export default class BaseRepository<Entity extends ObjectLiteral> extends Repository<Entity> {
  constructor(target: EntityTarget<Entity>, manager: EntityManager, queryRunner?: QueryRunner) {
    super(target, manager, queryRunner);
  }

  public async getAll(populateRelations: FindOptionsRelations<Entity> = {}): Promise<Entity[]> {
    return await this.find({ relations: populateRelations });
  }

  async getNewQueryRunner(): Promise<QueryRunner> {
    const queryRunner = this.manager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    return queryRunner;
  }

  async getById(
    id: string,
    populateRelations: FindOptionsRelations<Entity> = {},
    manager?: EntityManager,
  ): Promise<Entity | null> {
    const em = manager ?? this.manager;

    return em.findOne(this.target, {
      where: { id } as unknown as FindOptionsWhere<Entity>,
      relations: populateRelations,
    });
  }

  async save<T extends DeepPartial<Entity>>(
    entity: T,
    options?: SaveOptions,
    manager?: EntityManager,
  ): Promise<T & Entity> {
    if (manager) {
      const createdEntity = this.create(entity);
      const transientEntity = await manager.save(createdEntity, options);

      return transientEntity as T & Entity;
    }

    return await super.save(entity, options);
  }

  async saveEntity<T extends DeepPartial<Entity>>(
    entity: T,
    options?: SaveOptions,
    manager?: EntityManager,
  ): Promise<T & Entity> {
    const em = manager ?? this.manager;
    const createdEntity = em.create(this.target, entity);

    return (await em.save(this.target, createdEntity, options)) as T & Entity;
  }

  // async update(
  //   criteria: string | string[] | number | number[] | Date | Date[] | ObjectID | ObjectID[] | FindConditions<Entity>,
  //   partialEntity: QueryDeepPartialEntity<Entity>,
  //   @TransactionManager() manager?: EntityManager,
  // ): Promise<UpdateResult> {
  //   if (manager) {
  //     return await manager.update(this.target, criteria, partialEntity);
  //   }
  //
  //   return await super.update(criteria, partialEntity);
  // }

  async update(
    criteria:
      | string
      | string[]
      | number
      | number[]
      | Date
      | Date[]
      | ObjectId
      | ObjectId[]
      | FindOptionsWhere<Entity>
      | FindOptionsWhere<Entity>[],
    partialEntity: QueryDeepPartialEntity<Entity>,
    options?: UpdateOptions,
    manager?: EntityManager,
  ): Promise<UpdateResult> {
    const em = manager ?? this.manager;

    return em.update(this.target, criteria, partialEntity, options);
  }

  async softRemove<T extends DeepPartial<Entity>>(
    entity: T,
    options?: SaveOptions,
    manager?: EntityManager,
  ): Promise<T & Entity> {
    if (manager) {
      const transientRemovedEntity = await manager.softRemove(this.target, entity, options);
      return transientRemovedEntity as T & Entity;
    }

    return await super.softRemove(entity, options);
  }

  async softDelete(
    criteria: string | string[] | number | number[] | Date | Date[] | FindOptionsWhere<Entity>,
    manager?: EntityManager,
  ): Promise<UpdateResult> {
    if (manager) {
      return await manager.softDelete(this.target, criteria);
    }

    return await super.softDelete(criteria);
  }

  async removeEntity(entity: Entity, options?: RemoveOptions, manager?: EntityManager): Promise<Entity> {
    if (manager) {
      return await manager.remove(this.target, entity);
    }
    return await super.remove(entity, options);
  }

  async removeEntities(entities: Entity[], options?: RemoveOptions, manager?: EntityManager): Promise<Entity[]> {
    if (manager) {
      return await manager.remove(this.target, entities);
    }
    return await super.remove(entities, options);
  }

  async delete(
    criteria: string | string[] | number | number[] | Date | Date[] | FindOptionsWhere<Entity>,
    manager?: EntityManager,
  ): Promise<DeleteResult> {
    if (manager) {
      return await manager.delete(this.target, criteria);
    }
    return await super.delete(criteria);
  }
}
