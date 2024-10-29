import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import Campaign from '@db/models/Campaign.ts';

@Table({
  tableName: 'letter_templates',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class LetterTemplate extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @ForeignKey(() => Campaign)
  @Column({ type: DataType.INTEGER, allowNull: true, field: 'campaign_id' })
  declare campaignId?: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare subject: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare html?: string;

  @Column({ type: DataType.JSONB, allowNull: true, field: 'merge_variables' })
  declare mergeVariables?: JSON;
}

export default LetterTemplate;
