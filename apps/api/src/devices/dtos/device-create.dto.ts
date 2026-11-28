import { OmitType } from '@nestjs/swagger';

import { DeviceDto } from './device.dto';

export class DeviceCreateDto extends OmitType(DeviceDto, [
  'id',
  'shortId',
  'createdAt',
  'updatedAt',
  'deletedAt',
  'isActive',
] as const) {}
