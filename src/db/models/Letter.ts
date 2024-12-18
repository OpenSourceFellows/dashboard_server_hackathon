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

enum LetterStatusEnum {
  SENT = 'SENT',
  UNSENT = 'UNSENT',
  UNDELIVERABLE = 'UNDELIVERABLE',
}

enum LetterTypeEnum {
  SNAIL_MAIL = 'SNAIL_MAIL',
  EMAIL = 'EMAIL',
}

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
    values: Object.values(LetterStatusEnum),
    allowNull: false,
    field: 'letter_status',
  })
  declare letterStatus: LetterStatusEnum;

  @Column({
    type: DataType.ENUM,
    values: Object.values(LetterTypeEnum),
    allowNull: false,
    field: 'letter_type',
  })
  declare letterType: LetterTypeEnum;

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

export { Letter, LetterStatusEnum, LetterTypeEnum };
