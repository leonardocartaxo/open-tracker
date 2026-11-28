import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { BaseService } from '../utils/base.service';
import { DeviceRepository } from './device.repository';
import { DeviceCreateDto } from './dtos/device-create.dto';
import { DeviceUpdateDto } from './dtos/device-update.dto';
import { DeviceDto, toDto } from './dtos/device.dto';
import { DeviceEntity } from './entities/device.entity';

@Injectable()
export class DeviceService extends BaseService<DeviceEntity, DeviceDto, DeviceCreateDto, DeviceUpdateDto> {
  constructor(
    @InjectRepository(DeviceRepository)
    private readonly deviceRepository: DeviceRepository,
  ) {
    super(deviceRepository, toDto);
  }
}
