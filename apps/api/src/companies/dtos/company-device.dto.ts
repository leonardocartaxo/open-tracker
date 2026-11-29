import { ApiProperty } from '@nestjs/swagger';

import { DeviceEntity } from '../../devices/entities/device.entity';
import { CompanyDeviceEntity } from '../entities/company-device.entity';
import { CompanyEntity } from '../entities/company.entity';

export class CompanyDeviceDto implements CompanyDeviceEntity {
  @ApiProperty()
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  deletedAt: Date | null;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  company: CompanyEntity;

  @ApiProperty()
  companyId: string;

  @ApiProperty()
  deviceId: string;

  @ApiProperty()
  device: DeviceEntity;
}

export const toDto = (companyDeviceEntity: CompanyDeviceEntity): CompanyDeviceDto => {
  return companyDeviceEntity as unknown as CompanyDeviceDto;
};
