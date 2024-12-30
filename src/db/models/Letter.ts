import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
} from 'sequelize-typescript';
import { Campaign } from '@db/models/Campaign.ts';
import Transaction from '@db/models/Transaction.ts';
import Constituent from '@db/models/Constituent.ts';

const STATUS = ['undeliverable', 'unsent', 'sent'] as const;
type Status = typeof STATUS[number];

const DELIVERY_METHOD = ['email', 'snail_mail'] as const;
type DeliveryMethod = typeof DELIVERY_METHOD[number];

@Table({
  tableName: 'letters',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class Letter extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @ForeignKey(() => Campaign)
  @Column({ type: DataType.INTEGER, allowNull: false, field: 'campaign_id' })
  declare campaignId: number;

  @ForeignKey(() => Transaction)
  @Column({ type: DataType.INTEGER, allowNull: false, field: 'transaction_id' })
  declare transactionId: number;

  @ForeignKey(() => Constituent)
  @Column({ type: DataType.INTEGER, allowNull: false, field: 'constituent_id' })
  declare constituentId: number;

  @Column({
    type: DataType.ENUM,
    values: STATUS,
    allowNull: false,
    field: 'status',
  })
  declare status: Status;

  @Column({
    type: DataType.ENUM,
    values: DELIVERY_METHOD,
    allowNull: false,
    field: 'delivery_method',
  })
  declare deliveryMethod: DeliveryMethod;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare html: string;

  @Column({ type: DataType.JSONB, allowNull: false, field: 'merge_variables' })
  declare mergeVariables: JSON;

  // @ForeignKey(() => Address)
  // @Column({ type: DataType.INTEGER, allowNull: false, field: 'to_address_id' })
  // declare toAddressId: number;

  // @ForeignKey(() => Address)
  // @Column({ type: DataType.INTEGER, allowNull: false, field: 'return_address_id' })
  // declare returnAddressId: number;
}

export { Letter, type Status, type DeliveryMethod };
