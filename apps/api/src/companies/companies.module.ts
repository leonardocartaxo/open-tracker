import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CompaniesController } from './controllers/companies.controller';
import { CompanyDevicesController } from './controllers/company-devices.controller';
import { CompanyMemberController } from './controllers/company-member.controller';
import { CompanyMemberEntity } from './entities/company-member.entity';
import { CompanyEntity } from './entities/company.entity';
import { CompanyDevicesRepository } from './repositories/company-devices.repository';
import { CompanyMembersRepository } from './repositories/company-member.repository';
import { CompaniesService } from './services/companies.service';
import { CompanyDevicesService } from './services/company-devices.service';
import { CompanyMembersService } from './services/company-members.service';

@Module({
  imports: [TypeOrmModule.forFeature([CompanyEntity, CompanyMemberEntity])],
  controllers: [CompaniesController, CompanyMemberController, CompanyDevicesController],
  providers: [
    CompanyMembersRepository,
    CompanyDevicesRepository,
    CompaniesService,
    CompanyMembersService,
    CompanyDevicesService,
  ],
})
export class CompaniesModule {}
