import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
    tableName: 'letter_status',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})

class LetterStatus extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    declare id: number;

    @Column({
        type: DataType.ENUM('SENT', 'UNSENT', 'UNDELIVERABLE'),
        allowNull: false
    })
    declare status: string;
}

export default LetterStatus;
