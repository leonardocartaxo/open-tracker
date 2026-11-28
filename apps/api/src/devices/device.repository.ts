import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import BaseRepository from '../utils/base.repository';
import { DeviceEntity } from './entities/device.entity';

@Injectable()
export class DeviceRepository extends BaseRepository<DeviceEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(DeviceEntity, dataSource.manager);
  }
}
