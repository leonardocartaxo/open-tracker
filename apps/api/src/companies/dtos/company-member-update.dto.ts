import { PartialType } from '@nestjs/swagger';

import { CompanyMemberCreateDto } from './company-member-create.dto';

export class CompanyMemberUpdateDto extends PartialType(CompanyMemberCreateDto) {}
