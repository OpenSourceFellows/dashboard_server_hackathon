import {
    Table,
    Column,
    Model,
    DataType,
    ForeignKey
} from 'sequelize-typescript';
import Transaction from '@db/models/Transaction.ts';
import LetterType from '@db/models/LetterType.ts';
import LetterStatus from '@db/models/LetterStatus.ts';
import Constituent from '@db/models/Constituent.ts';

@Table({
    tableName: 'letter',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})

class Letter extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    declare id: number;

    // @ForeignKey(() => Campaigns)
    // @Column({ type: DataType.INTEGER, allowNull: false, field: 'campaign_id' })
    // declare campaignId: number;

    @ForeignKey(() => Transaction)
    @Column({ type: DataType.INTEGER, allowNull: false, field: 'transaction_id' })
    declare transactionId: number;

    @ForeignKey(() => LetterType)
    @Column({ type: DataType.INTEGER, allowNull: false, field: 'letter_type_id' })
    declare letterTypeId: number;

    @ForeignKey(() => LetterStatus)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: 'letter_status_id'
    })
    declare letterStatusId: number;

    // @ForeignKey(() => Address)
    // @Column({ type: DataType.INTEGER, allowNull: false, field: 'to_address_id' })
    // declare toAddressId: number;

    @ForeignKey(() => Constituent)
    @Column({ type: DataType.INTEGER, allowNull: false, field: 'constituent_id' })
    declare constituentId: number;

    @Column({ type: DataType.TEXT, allowNull: false })
    declare html: string;

    @Column({ type: DataType.JSONB, allowNull: false, field: 'merge_variables' })
    declare mergeVariables: JSON;
}

export default Letter;
