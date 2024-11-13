import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
  tableName: 'letter_templates',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class LetterTemplate extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare subject: string;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare html: string;

  @Column({ type: DataType.JSONB, allowNull: true, field: 'merge_variables' })
  declare mergeVariables?: JSON;
}

export { LetterTemplate };
