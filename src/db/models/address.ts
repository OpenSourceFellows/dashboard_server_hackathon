import { Table, Column, Model, DataType } from 'sequelize-typescript';
// import { Constituent } from './constituent.ts';

@Table({
  tableName: 'addresses',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
class Address extends Model {
  @Column({ 
    type: DataType.STRING(100),
    allowNull: false,
    field: 'address_line1',
  })
  declare addressLine1: string;

  @Column({ 
    type: DataType.STRING(100),
    allowNull: false,
    field: 'address_line2',
  })
  declare addressLine2: string;

  @Column({ 
    type: DataType.STRING(100),
    allowNull: false,
  })
  declare city: string;

  @Column({ 
    type: DataType.STRING(100),
    allowNull: false,
  })
  declare state: string;

  @Column({ 
    type: DataType.STRING(100),
    allowNull: false,
  })
  declare country: string;

  @Column({ 
    type: DataType.STRING(100),
    allowNull: false,
    field: 'postal_code',
  })
  declare postalCode: string;

  @Column({ 
    type: DataType.STRING(100),
    allowNull: true,
    field: 'postal_code_extension',
  })
  declare postalCodeExtension: string;
}

export { Address };
