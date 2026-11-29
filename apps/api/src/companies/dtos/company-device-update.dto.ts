import { PartialType } from '@nestjs/swagger';

import { CompanyDeviceCreateDto } from './company-device-create.dto';

export class CompanyDeviceUpdateDto extends PartialType(CompanyDeviceCreateDto) {}
