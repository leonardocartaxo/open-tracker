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

import { CompanyRolesAllowed } from '../auth/decorators/company-roles.decorator';
import { UserRolesAllowed } from '../auth/decorators/user-roles.decorator';
import { CompanyRoleGuard } from '../auth/guards/company-role.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserRoleGuard } from '../auth/guards/user-role.guard';
import { CompanyMemberRole } from '../companies/entities/company-member.entity';
import { UserRoles } from '../users/entities/user.entity';
import { DeviceService } from './device.service';
import { DeviceCreateDto } from './dtos/device-create.dto';
import { DeviceUpdateDto } from './dtos/device-update.dto';
import { DeviceDto } from './dtos/device.dto';

@Controller('devices')
export class DeviceController {
  constructor(private readonly deviceService: DeviceService) {}

  @Post()
  @ApiOperation({ summary: 'Create a Device' })
  @ApiResponse({ status: 200, description: 'The Device has been successfully created.', type: DeviceDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @UseGuards(JwtAuthGuard, UserRoleGuard)
  create(@Body() createDeviceDto: DeviceCreateDto): Promise<DeviceDto> {
    return this.deviceService.create(createDeviceDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve paginated Devices' })
  @ApiResponse({ status: 200, description: 'The Devices have been successfully found.', type: Pagination<DeviceDto> })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @UseGuards(JwtAuthGuard, UserRoleGuard)
  findAndPaginate(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<Pagination<DeviceDto>> {
    return this.deviceService.findAndPaginate({ page, limit });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Find a Device by ID' })
  @ApiResponse({ status: 200, description: 'The Device has been successfully found.', type: DeviceDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @UseGuards(JwtAuthGuard, UserRoleGuard)
  findOne(@Param('id') id: string) {
    return this.deviceService.getById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Replace a Device' })
  @ApiResponse({ status: 200, description: 'Device replaced successfully', type: DeviceCreateDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  put(@Param('id') id: string, @Body() deviceCreateDto: DeviceCreateDto): Promise<DeviceDto> {
    return this.deviceService.update(id, deviceCreateDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a Device' })
  @ApiResponse({ status: 200, description: 'Device updated successfully', type: DeviceUpdateDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  patch(@Param('id') id: string, @Body() deviceUpdateDto: DeviceUpdateDto): Promise<DeviceDto> {
    return this.deviceService.update(id, deviceUpdateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Device' })
  @ApiResponse({ status: 200, description: 'The Device has been successfully deleted.' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @UseGuards(JwtAuthGuard, UserRoleGuard)
  softDelete(@Param('id') id: string) {
    return this.deviceService.softDelete(id);
  }
}
