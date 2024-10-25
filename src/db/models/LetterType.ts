import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
    tableName: 'letter_type',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})

class LetterType extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    declare id: number;

    @Column({
        type: DataType.ENUM('SNAIL_MAIL', 'EMAIL'),
        allowNull: false
    })
    declare type: string;
}

export default LetterType;
