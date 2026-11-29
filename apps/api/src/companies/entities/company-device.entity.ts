import { Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm';

import { DeviceEntity } from '../../devices/entities/device.entity';
import { BaseEntity } from '../../utils/base.entity';
import { CompanyEntity } from './company.entity';

@Entity('companyDevices')
@Unique(['deviceId', 'companyId'])
export class CompanyDeviceEntity extends BaseEntity {
  @Column()
  companyId: string;

  @ManyToOne(() => CompanyEntity, { onDelete: 'CASCADE' })
  @JoinColumn()
  company: CompanyEntity;

  @Column()
  deviceId: string;

  @ManyToOne(() => DeviceEntity, { onDelete: 'CASCADE' })
  @JoinColumn()
  device: DeviceEntity;
}
