import shortid from 'shortid';
import { BeforeInsert, Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

import { CompanyEntity } from '../../companies/entities/company.entity';
import { UserEntity } from '../../users/entities/user.entity';
import { BaseEntity } from '../../utils/base.entity';

@Entity('devices')
export class DeviceEntity extends BaseEntity {
  @Column({ unique: true })
  shortId: string;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column()
  serialNumber: string;

  @Column()
  description: string;
  @Column()
  obs: string;

  @ManyToOne(() => CompanyEntity, { onDelete: 'CASCADE' })
  @JoinColumn()
  company: CompanyEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  user: UserEntity;

  @BeforeInsert()
  private generateShortId() {
    this.shortId ??= shortid.generate();
  }
}
