import { Table, Column, Model, DataType, Index } from 'sequelize-typescript';

@Table({ 
  tableName: 'advocacy_groups',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      unique: true,
      fields: ['email'],
    },
  ],
})

class AdvocacyGroup extends Model {
  
  @Column({ type: DataType.INTEGER, primaryKey:true,  autoIncrement: true })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING, field: 'main_contact', allowNull: false })
  declare mainContact: string;

  @Index({ unique: true })
  @Column({ type: DataType.STRING, allowNull: false })
  declare email: string;

}

export default AdvocacyGroup;

