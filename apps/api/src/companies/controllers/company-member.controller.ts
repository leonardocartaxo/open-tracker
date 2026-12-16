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
import { CompanyMemberCreateDto } from '../dtos/company-member-create.dto';
import { CompanyMemberUpdateDto } from '../dtos/company-member-update.dto';
import { CompanyMemberDto } from '../dtos/company-member.dto';
import { CompanyMemberRole } from '../entities/company-member.entity';
import { CompanyMembersService } from '../services/company-members.service';

@Controller('company-members')
export class CompanyMemberController {
  constructor(private readonly companyMembersService: CompanyMembersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new company member' })
  @ApiResponse({ status: 201, description: 'Company member created successfully', type: CompanyMemberCreateDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  create(@Body() companyMemberCreateDto: CompanyMemberCreateDto): Promise<CompanyMemberCreateDto> {
    return this.companyMembersService.create(companyMemberCreateDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all company members' })
  @ApiResponse({
    status: 200,
    description: 'Company members retrieved successfully',
    type: Pagination<CompanyMemberDto>,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  findAndPaginate(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<Pagination<CompanyMemberDto>> {
    return this.companyMembersService.findAndPaginate({ page, limit });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a company member by ID' })
  @ApiResponse({ status: 200, description: 'Company member retrieved successfully', type: CompanyMemberDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  findOne(@Param('id') id: string): Promise<CompanyMemberDto> {
    return this.companyMembersService.getById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Replace a company member' })
  @ApiResponse({ status: 200, description: 'Company member replaced successfully', type: CompanyMemberDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  put(@Param('id') id: string, @Body() companyMemberCreateDto: CompanyMemberCreateDto): Promise<CompanyMemberDto> {
    return this.companyMembersService.update(id, companyMemberCreateDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a company member' })
  @ApiResponse({ status: 200, description: 'Company member updated successfully', type: CompanyMemberDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  patch(@Param('id') id: string, @Body() companyMemberUpdateDto: CompanyMemberUpdateDto): Promise<CompanyMemberDto> {
    return this.companyMembersService.update(id, companyMemberUpdateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a company member' })
  @ApiResponse({ status: 200, description: 'Company member deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiBearerAuth()
  @UserRolesAllowed(UserRoles.ADMIN)
  @CompanyRolesAllowed(CompanyMemberRole.MANAGER)
  @UseGuards(JwtAuthGuard, CompanyRoleGuard)
  remove(@Param('id') id: string): Promise<boolean> {
    return this.companyMembersService.delete(id);
  }
}
