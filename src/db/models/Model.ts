import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ 
  tableName: 'tests',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})

class Test extends Model {
  
  @Column({ type: DataType.STRING, field: 'first_name' })
  declare firstName: string;
}

export default Test;