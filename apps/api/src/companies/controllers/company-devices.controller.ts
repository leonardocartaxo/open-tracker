import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Pagination } from 'nestjs-typeorm-paginate';

import { CompanyRolesAllowed } from '../../auth/decorators/company-roles.decorator';
import { UserRolesAllowed } from '../../auth/decorators/user-roles.decorator';
import { CompanyRoleGuard } from '../../auth/guards/company-role.guard';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { UserRoles } from '../../users/entities/user.entity';
import { BaseController } from '../../utils/base.controller';
import { CompanyDeviceCreateDto } from '../dtos/company-device-create.dto';
import { CompanyDeviceUpdateDto } from '../dtos/company-device-update.dto';
import { CompanyDeviceDto } from '../dtos/company-device.dto';
import { CompanyDeviceEntity } from '../entities/company-device.entity';
import { CompanyMemberRole } from '../entities/company-member.entity';
import { CompanyDevicesService } from '../services/company-devices.service';

@Controller('company-devices')
export class CompanyDevicesController extends BaseController<
  CompanyDeviceEntity,
  CompanyDeviceDto,
  CompanyDeviceCreateDto,
  CompanyDeviceUpdateDto
> {
  constructor(private readonly companyDevicesService: CompanyDevicesService) {
    super(companyDevicesService);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new company device' })
  @ApiResponse({ status: 201, description: 'Company device created successfully', type: CompanyDeviceCreateDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  create(@Body() companyDeviceCreateDto: CompanyDeviceCreateDto): Promise<CompanyDeviceDto> {
    return this.companyDevicesService.create(companyDeviceCreateDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve paginated company devices' })
  @ApiResponse({
    status: 200,
    description: 'Company devices retrieved successfully',
    type: Pagination<CompanyDeviceDto>,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @CompanyRolesAllowed(CompanyMemberRole.VIEWER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  findAndPaginate(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<Pagination<CompanyDeviceDto>> {
    return this.companyDevicesService.findAndPaginate({ page, limit });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a company device by ID' })
  @ApiResponse({ status: 200, description: 'Company device retrieved successfully', type: CompanyDeviceCreateDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @CompanyRolesAllowed(CompanyMemberRole.VIEWER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  findOne(@Param('id') id: string): Promise<CompanyDeviceDto> {
    return this.companyDevicesService.getById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Replace a company device' })
  @ApiResponse({ status: 200, description: 'Company device replaced successfully', type: CompanyDeviceCreateDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  put(@Param('id') id: string, @Body() companyDeviceCreateDto: CompanyDeviceCreateDto): Promise<CompanyDeviceDto> {
    return this.companyDevicesService.update(id, companyDeviceCreateDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a company device' })
  @ApiResponse({ status: 200, description: 'Company device updated successfully', type: CompanyDeviceCreateDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  patch(@Param('id') id: string, @Body() companyDeviceUpdateDto: CompanyDeviceUpdateDto): Promise<CompanyDeviceDto> {
    return this.companyDevicesService.update(id, companyDeviceUpdateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a company device' })
  @ApiResponse({ status: 200, description: 'Company device deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  delete(@Param('id') id: string): Promise<boolean> {
    return this.companyDevicesService.delete(id);
  }
}
