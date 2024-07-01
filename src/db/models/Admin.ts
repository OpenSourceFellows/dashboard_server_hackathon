// import { Table, Column, Model, DataType, Index, ForeignKey } from 'sequelize-typescript';
// import AdvocacyGroup from './AdvocacyGroup.ts';

import { Table, Column, Model, DataType, Index } from 'sequelize-typescript';

@Table({
  tableName: 'admins',
  createdAt: 'created_at',
  updatedAt: 'updated_at',

  indexes: [
    {
      unique: true,
      fields: ['email'],
    },
  ],
})
class Admin extends Model {
  @Column({ 
    type: DataType.STRING,
    field: 'first_name', 
    allowNull: false,
  })
  declare firstName: string;

  @Column({
    type: DataType.STRING, 
    field: 'last_name', 
    allowNull: false,
  })
  declare lastName: string;

  @Index({ unique: true })
  @Column({
    type: DataType.STRING,
    field: 'email',
    allowNull: false,
    unique: true,
  })
  declare email: string;

  @Column({
    type: DataType.TEXT, 
    field: 'password', 
    allowNull: false,
  })
  declare password: string;

  @Column({
    type: DataType.BOOLEAN,
    field: 'active',
    allowNull: false,
  })
  declare active: boolean;

  // @ForeignKey(() => AdvocacyGroup)
  // @Column({
  //   type: DataType.INTEGER,
  //   field: 'advocacy_group_id',
  //   allowNull: false,
  // })
  // declare advocacyGroupId: number;
}

export default Admin;
