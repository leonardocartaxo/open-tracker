import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { BaseService } from '../../utils/base.service';
import { CompanyDeviceCreateDto } from '../dtos/company-device-create.dto';
import { CompanyDeviceUpdateDto } from '../dtos/company-device-update.dto';
import { CompanyDeviceDto, toDto } from '../dtos/company-device.dto';
import { CompanyDeviceEntity } from '../entities/company-device.entity';
import { CompanyDevicesRepository } from '../repositories/company-devices.repository';

@Injectable()
export class CompanyDevicesService extends BaseService<
  CompanyDeviceEntity,
  CompanyDeviceDto,
  CompanyDeviceCreateDto,
  CompanyDeviceUpdateDto
> {
  constructor(
    @InjectRepository(CompanyDevicesRepository)
    private readonly companyDeviceRepository: CompanyDevicesRepository,
  ) {
    super(companyDeviceRepository, toDto);
  }
}
