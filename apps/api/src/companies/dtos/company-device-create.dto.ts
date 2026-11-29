import { OmitType } from '@nestjs/swagger';

import { CompanyDeviceDto } from './company-device.dto';

export class CompanyDeviceCreateDto extends OmitType(CompanyDeviceDto, [
  'id',
  'createdAt',
  'updatedAt',
  'deletedAt',
  'isActive',
  'company',
  'device',
] as const) {}
