import { paginate, Pagination } from 'nestjs-typeorm-paginate';
import { FindManyOptions, FindOptionsWhere, ObjectLiteral } from 'typeorm';

import BaseRepository from './base.repository';

export const PAGINATION_DEFAULT_PAGE = 1;
export const PAGINATION_DEFAULT_LIMIT = 10;

export interface IPaginationOptions {
  limit: number | string;
  page: number | string;
  route?: string;
}

export function paginateArray<Entity>(
  items: Entity[],
  paginationOptions: IPaginationOptions = {
    page: PAGINATION_DEFAULT_PAGE,
    limit: PAGINATION_DEFAULT_LIMIT,
  },
): Pagination<Entity> {
  const limit = Math.max(Number.parseInt(paginationOptions.limit.toString(), 10) || PAGINATION_DEFAULT_LIMIT, 1);
  const page = Math.max(Number.parseInt(paginationOptions.page.toString(), 10) || PAGINATION_DEFAULT_PAGE, 1);

  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / limit);

  const start = (page - 1) * limit;
  const paginatedItems = items.slice(start, start + limit);

  return {
    items: paginatedItems,
    meta: {
      currentPage: page,
      totalItems,
      itemsPerPage: limit,
      totalPages,
      itemCount: paginatedItems.length,
    },
  };
}

export async function findAndPaginate<Entity extends ObjectLiteral>(
  repository: BaseRepository<Entity>,
  searchOptions: FindOptionsWhere<Entity> | FindManyOptions<Entity> = {},
  paginationOptions: IPaginationOptions = {
    page: PAGINATION_DEFAULT_PAGE,
    limit: PAGINATION_DEFAULT_LIMIT,
  },
): Promise<Pagination<Entity>> {
  return await paginate<Entity>(repository, paginationOptions, searchOptions);
}

export async function findAndPaginateToDto<Entity extends ObjectLiteral, Dto>(
  repository: BaseRepository<Entity>,
  funcEntityToDto: Function,
  searchOptions: FindOptionsWhere<Entity> | FindManyOptions<Entity> = {},
  paginationOptions: IPaginationOptions = {
    page: PAGINATION_DEFAULT_PAGE,
    limit: PAGINATION_DEFAULT_LIMIT,
  },
): Promise<Pagination<Dto>> {
  const pagination = await findAndPaginate(repository, searchOptions, paginationOptions);

  if (!pagination) {
    throw new Error('Error on BaseService.getAll()');
  }

  return {
    links: pagination.links,
    meta: pagination.meta,
    items: pagination.items.map((it) => funcEntityToDto(it)),
  };
}
