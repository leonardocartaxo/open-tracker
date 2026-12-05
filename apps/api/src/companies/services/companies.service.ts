import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate, Pagination } from 'nestjs-typeorm-paginate';
import { Repository } from 'typeorm';

import { CompanyCreateDto } from '../dtos/company-create.dto';
import { CompanyUpdateDto } from '../dtos/company-update.dto';
import { CompanyDto, toDto } from '../dtos/company.dto';
import { CompanyEntity } from '../entities/company.entity';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(CompanyEntity)
    private companiesRepository: Repository<CompanyEntity>,
  ) {}

  async create(createCompanyDto: CompanyCreateDto): Promise<CompanyDto> {
    const company = await this.companiesRepository.save(this.companiesRepository.create(createCompanyDto));

    return toDto(company);
  }

  async update(id: string, companyUpdateDto: CompanyUpdateDto): Promise<CompanyDto> {
    const company = await this.companiesRepository.preload({ id, ...companyUpdateDto });
    if (!company) throw new NotFoundException();

    return this.companiesRepository.save(company).then(toDto);
  }

  async findAll(): Promise<CompanyDto[]> {
    return (await this.companiesRepository.find()).map(toDto);
  }

  async findOne(id: string): Promise<CompanyDto | null> {
    const company = await this.companiesRepository.findOneBy({ id });

    return company ? toDto(company) : null;
  }

  async findAndPaginate(page = 1, limit = 10): Promise<Pagination<CompanyDto>> {
    const result = await paginate<CompanyEntity>(this.companiesRepository, { page, limit });

    return { ...result, items: result.items.map(toDto) };
  }

  async softDelete(id: string): Promise<void> {
    await this.companiesRepository.softDelete(id);
  }
}
