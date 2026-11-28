import { Body, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Pagination } from 'nestjs-typeorm-paginate';
import { DeepPartial, ObjectLiteral } from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

import { handleControllerGenericErrors } from './base.error-handler';
import { BaseService } from './base.service';

export abstract class BaseController<
  Entity extends ObjectLiteral,
  Dto,
  CreateDto extends DeepPartial<Entity>,
  UpdateDto extends QueryDeepPartialEntity<Entity>,
> {
  protected constructor(private baseService: BaseService<Entity, Dto, CreateDto, UpdateDto>) {}

  @Post('')
  @ApiOperation({ summary: 'Create an item' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async create(@Body() createDto: CreateDto): Promise<Dto> {
    try {
      return await this.baseService.create(createDto);
    } catch (error) {
      return handleControllerGenericErrors(error);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an item' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async get(@Param('id') id: string): Promise<Dto> {
    try {
      return await this.baseService.get(id);
    } catch (error) {
      return handleControllerGenericErrors(error);
    }
  }

  // @Get('')
  @ApiOperation({ summary: 'List all items' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async getAll(): Promise<Dto[]> {
    try {
      return await this.baseService.getAll();
    } catch (error) {
      return handleControllerGenericErrors(error);
    }
  }

  @Get('')
  @ApiOperation({ summary: 'Get and paginate all items' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async findAndPaginate(@Query('page') page = 1, @Query('limit') limit = 10): Promise<Pagination<Dto>> {
    try {
      return await this.baseService.findAndPaginate({ page: Number(page), limit: Number(limit) }, {});
    } catch (error) {
      return handleControllerGenericErrors(error);
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an item' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async update(@Param('id') id: string, @Body() updateDto: UpdateDto): Promise<Dto> {
    try {
      await this.baseService.update(id, updateDto);

      return await this.get(id);
    } catch (error) {
      return handleControllerGenericErrors(error);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an item' })
  @ApiResponse({ status: 200, type: Boolean })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async softDelete(@Param('id') id: string): Promise<boolean> {
    try {
      return await this.baseService.softDelete(id);
    } catch (error) {
      return handleControllerGenericErrors(error);
    }
  }
}
