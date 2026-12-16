import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import BaseRepository from '../../utils/base.repository';
import { CompanyMemberEntity } from '../entities/company-member.entity';

@Injectable()
export class CompanyMembersRepository extends BaseRepository<CompanyMemberEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(CompanyMemberEntity, dataSource.manager);
  }
}
