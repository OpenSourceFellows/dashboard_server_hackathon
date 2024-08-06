import { Table, ForeignKey, Column, Model, DataType } from 'sequelize-typescript';
import Constituent from './Constituent.ts';


@Table({ 
  tableName: 'transactions',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class Transaction extends Model {
  
  @Column({ type: DataType.STRING, field: 'stripe_id' })
  declare stripeId: string;

  @Column({ type: DataType.INTEGER, field: 'amount' })
  declare amount: number;

  @Column({ type: DataType.STRING, field: 'status_id' })
  declare statusId: string;

  @ForeignKey(() => Constituent)
  @Column({ type: DataType.INTEGER, field: 'constituent_id' })
  declare constituentId: number;


}

export default Transaction;
