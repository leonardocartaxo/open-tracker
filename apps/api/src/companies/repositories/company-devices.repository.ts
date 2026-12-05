import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import BaseRepository from '../../utils/base.repository';
import { CompanyDeviceEntity } from '../entities/company-device.entity';

@Injectable()
export class CompanyDevicesRepository extends BaseRepository<CompanyDeviceEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(CompanyDeviceEntity, dataSource.manager);
  }
}
