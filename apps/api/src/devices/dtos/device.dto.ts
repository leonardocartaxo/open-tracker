import { ApiProperty } from '@nestjs/swagger';

import { CompanyEntity } from '../../companies/entities/company.entity';
import { UserEntity } from '../../users/entities/user.entity';
import { DeviceEntity } from '../entities/device.entity';

export class DeviceDto implements Omit<DeviceEntity, 'generateShortId'> {
  @ApiProperty()
  id: string;

  @ApiProperty()
  shortId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  deletedAt: Date | null;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  brand: string;

  @ApiProperty()
  model: string;

  @ApiProperty()
  serialNumber: string;

  @ApiProperty()
  obs: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  company: CompanyEntity;

  @ApiProperty()
  user: UserEntity;
}

export const toDto = (deviceEntity: DeviceEntity): DeviceDto => {
  return deviceEntity as unknown as DeviceDto;
};
