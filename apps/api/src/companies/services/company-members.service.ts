import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { BaseService } from '../../utils/base.service';
import { CompanyMemberCreateDto } from '../dtos/company-member-create.dto';
import { CompanyMemberUpdateDto } from '../dtos/company-member-update.dto';
import { CompanyMemberDto, toDto } from '../dtos/company-member.dto';
import { CompanyMemberEntity } from '../entities/company-member.entity';
import { CompanyMembersRepository } from '../repositories/company-member.repository';

@Injectable()
export class CompanyMembersService extends BaseService<
  CompanyMemberEntity,
  CompanyMemberDto,
  CompanyMemberCreateDto,
  CompanyMemberUpdateDto
> {
  constructor(
    @InjectRepository(CompanyMembersRepository)
    private companyMemberEntityRepository: CompanyMembersRepository,
  ) {
    super(companyMemberEntityRepository, toDto);
  }
}
