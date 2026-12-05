import { Controller } from '@nestjs/common';

import { BaseController } from '../utils/base.controller';
import { DeviceService } from './device.service';
import { DeviceCreateDto } from './dtos/device-create.dto';
import { DeviceUpdateDto } from './dtos/device-update.dto';
import { DeviceDto } from './dtos/device.dto';
import { DeviceEntity } from './entities/device.entity';

@Controller('devices')
export class DeviceController extends BaseController<DeviceEntity, DeviceDto, DeviceCreateDto, DeviceUpdateDto> {
  constructor(private readonly deviceService: DeviceService) {
    super(deviceService);
  }
}
