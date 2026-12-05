import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CompaniesController } from './controllers/companies.controller';
import { CompanyDevicesController } from './controllers/company-devices.controller';
import { CompanyMemberController } from './controllers/company-member.controller';
import { CompanyMemberEntity } from './entities/company-member.entity';
import { CompanyEntity } from './entities/company.entity';
import { CompanyDevicesRepository } from './repositories/company-devices.repository';
import { CompaniesService } from './services/companies.service';
import { CompanyDevicesService } from './services/company-devices.service';
import { CompanyMembersService } from './services/company-members.service';

@Module({
  imports: [TypeOrmModule.forFeature([CompanyEntity, CompanyMemberEntity])],
  controllers: [CompaniesController, CompanyMemberController, CompanyDevicesController],
  providers: [CompaniesService, CompanyMembersService, CompanyDevicesRepository, CompanyDevicesService],
})
export class CompaniesModule {}
