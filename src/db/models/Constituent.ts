import { Table, Column, Model, DataType, Index } from 'sequelize-typescript';

@Table({
  tableName: 'constituents',
  createdAt: 'created_at',
  updatedAt: 'updated_at',

  indexes: [
    {
      unique: true,
      fields: ['email'],
    },
  ],
})
class Constituent extends Model {
  
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Column({ type: DataType.STRING, field: 'first_name', allowNull: false })
  declare firstName: string;

  @Column({ type: DataType.STRING, field: 'last_name', allowNull: false })
  declare lastName: string;

  @Index({ unique: true })
  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare phone: string;

  @Column({ type: DataType.STRING, field: 'address_line_1', allowNull: false })
  declare addressLine1: string;

  @Column({ type: DataType.STRING, field: 'address_line_2' })
  declare addressLine2: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare city: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare state: string;

  @Column({ type: DataType.STRING, field: 'zip_code', allowNull: false })
  declare zipCode: string;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare password: string;

}

export default Constituent;
