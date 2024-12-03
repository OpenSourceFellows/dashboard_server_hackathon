import { Table, Column, Model, DataType } from 'sequelize-typescript';

enum LetterTypeEnum {
  SNAIL_MAIL = 'SNAIL_MAIL',
  EMAIL = 'EMAIL',
}

@Table({
  tableName: 'letter_types',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class LetterType extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Column({
    type: DataType.ENUM,
    values: Object.values(LetterTypeEnum),
    allowNull: false,
  })
  declare type: LetterTypeEnum;
}

export { LetterType, LetterTypeEnum };
