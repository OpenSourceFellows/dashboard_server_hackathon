import { Table, Column, Model, DataType } from 'sequelize-typescript';

enum LetterStatusEnum {
  SENT = 'SENT',
  UNSENT = 'UNSENT',
  UNDELIVERABLE = 'UNDELIVERABLE',
}

@Table({
  tableName: 'letter_statuses',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class LetterStatus extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Column({
    type: DataType.ENUM,
    values: Object.values(LetterStatusEnum),
    allowNull: false,
  })
  declare status: LetterStatusEnum;
}

export { LetterStatus, LetterStatusEnum };
