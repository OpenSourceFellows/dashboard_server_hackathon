import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { LetterTemplate } from '@db/models/LetterTemplate.ts';
import { AdvocacyGroup } from '@db/models/AdvocacyGroup.ts';

@Table({
  tableName: 'campaigns',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class Campaign extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare name: string;

  @Column({ type: DataType.JSONB, allowNull: false, field: 'campaign_text' })
  declare campaignText: JSON;

  @Column({ type: DataType.JSONB, allowNull: false, field: 'campaign_assets' })
  declare campaignAssets: JSON;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    field: 'politistats_template',
  })
  declare politistatsTemplate: JSON;

  @ForeignKey(() => LetterTemplate)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: 'letter_template_id',
  })
  declare letterTemplateId: number;

  @ForeignKey(() => AdvocacyGroup)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: 'advocacy_group_id',
  })
  declare advocacyGroupId: number;
}

export { Campaign };
