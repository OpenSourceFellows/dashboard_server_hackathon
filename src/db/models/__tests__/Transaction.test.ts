import Transaction from '@db/models/Transaction.ts'; 
import Constituent from '@db/models/Constituent.ts';

describe('Transaction Model', () => {
  // Create a mock Constituent record
  let constituentId: number;

  beforeAll( async () => {
    const constituent = new Constituent({
      firstName: 'Lawson',
      lastName: 'Ngole',
      email: 'ngolelaws0n7@gmail.com',
      phone: '+237686625997',
      addressLine1: 'Buea',
      addressLine2: 'Limbe',
      city: 'Limbe',
      state: 'SWR',
      zipCode: '00237',
      password: 'gotcha237',
    });
  
    await constituent.save();

    constituentId = constituent.id;
  });


  afterAll(async () => {
    // Clean up: delete the created constituent
    await Constituent.destroy({
      where: { id: constituentId },
    });
  
  });

  

  test('should create a transaction successfully', async () => {
    const transaction = await Transaction.create({
      stripeId: 'stripe_test_id',
      amount: 100,
      statusId: 'completed',
      constituentId: constituentId,
    });

    console.log('Created Transaction:', transaction.toJSON());

    expect(transaction).toBeDefined();
    expect(transaction.stripeId).toBe('stripe_test_id');
    expect(transaction.amount).toBe(100);
    expect(transaction.statusId).toBe('completed');
    expect(transaction.constituentId).toBe(constituentId);
  });


  test('should fail to create a transaction with missing required constituentId', async () => {
    await expect(Transaction.create({
      stripeId: 'stripe_test_id',
      amount: 123.45,
      statusId: 'completed',
    })).rejects.toThrow(); // Missing constituentId
  });

  test('should fail to create a transaction with missing required stripeId', async () => {
    await expect(Transaction.create({
      amount: 123.45,
      statusId: 'completed',
      constituentId: constituentId,
    })).rejects.toThrow(); // Missing stripeId
  });

  test('should fail to create a transaction with missing required amount', async () => {
    await expect(Transaction.create({
      stripeId: 'stripe_test_id',
      statusId: 'completed',
      constituentId: constituentId,
    })).rejects.toThrow(); // Missing amount
  });

  test('should fail to create a transaction with missing required statusId', async () => {
    await expect(Transaction.create({
      stripeId: 'stripe_test_id',
      amount: 123.5,
      constituentId: constituentId,
    })).rejects.toThrow(); // Missing statusId
  });

  test('should fail to create a transaction with invalid amount datatype', async () => {
    await expect(Transaction.create({
      stripeId: 'test_stripe_id',
      amount: '123.56', // Invalid type
      statusId: 1,
      constituentId: constituentId,
    })).rejects.toThrow();
  });

  test('should fail to create a transaction with invalid stripeId datatype', async () => {
    await expect(Transaction.create({
      stripeId: 11, // Invalid type
      amount: 123.45, 
      statusId: 1,
      constituentId: constituentId,
    })).rejects.toThrow();
  });

  test('should fail to create a transaction with invalid statusId datatype', async () => {
    await expect(Transaction.create({
      stripeId: 'stripe_test_id',
      amount: 123.45, 
      statusId: true, // Invalid type
      constituentId: constituentId,
    })).rejects.toThrow();
  });


  test('should fail to create a transaction with invalid constituentId datatype', async () => {
    await expect(Transaction.create({
      stripeId: 'stripe_test_id',
      amount: 123.45, 
      statusId: '10',
      constituentId: '`${constituentId}`', // Invalid type
    })).rejects.toThrow();
  });

  test('should update a transaction successfully', async () => {
    const transaction = await Transaction.create({
      stripeId: 'test_stripe_id',
      amount: 123.45,
      statusId: 'completed',
      constituentId: constituentId,
    });

    transaction.amount = 200.00;
    transaction.stripeId = 'new_test_stripe_id';
    transaction.statusId = 'pending';
    transaction.constituentId = 2;
    const updatedTransaction = await transaction.save();

    expect(updatedTransaction.amount).toBe(200.00);
    expect(updatedTransaction.stripeId).toBe('new_test_stripe_id');
    expect(updatedTransaction.statusId).toBe('pending');
    expect(updatedTransaction.constituentId).toBe(2);
  });

  test('should delete a transaction successfully', async () => {
    const transaction = await Transaction.create({
      stripeId: 'test_stripe_id',
      amount: 123.45,
      statusId: 'completed',
      constituentId: constituentId,
    });

    await transaction.destroy();
    const foundTransaction = await Transaction.findByPk(transaction.id);

    expect(foundTransaction).toBeNull();
  });

  test('should find transactions by various criteria', async () => {
    await Transaction.create({
      stripeId: 'test_stripe_id_1',
      amount: 100.00,
      statusId: 'completed1',
      constituentId: 1,
    });

    await Transaction.create({
      stripeId: 'test_stripe_id_2',
      amount: 200.00,
      statusId: 'completed2',
      constituentId: 2,
    });

    const transactions = await Transaction.findAll({ where: { statusId: 'completed1' } });
    expect(transactions.length).toBe(1);
    expect(transactions[0].stripeId).toBe('test_stripe_id_1');
  });
});
