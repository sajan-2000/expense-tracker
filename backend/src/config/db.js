import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment');
  }

  try {
    const conn = await mongoose.connect(mongoUri, { dbName: 'egc-expense-tracker' });

    console.log('✅ MongoDB Database Connected Successfully!');
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    console.log(`   State: ${conn.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('✅ MongoDB reconnected');
    });

  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
}


export async function initializeSchemas() {
  try {
    const db = mongoose.connection.db;

    if (!db) {
      throw new Error('Database connection not established');
    }

    console.log('\n🔍 Verifying database schemas/collections...');

    const { Transaction } = await import('../models/Transaction.model.js');

    const models = [
      { name: 'Transaction', model: Transaction }
    ];

    const existingCollections = await db.listCollections().toArray();
    const collectionNames = existingCollections.map(col => col.name);

    for (const { name, model } of models) {
      const collectionName = model.collection.name;

      if (collectionNames.includes(collectionName)) {
        const count = await model.countDocuments();
        console.log(`   ✓ Collection "${collectionName}" exists (${count} documents)`);
      } else {
        await db.createCollection(collectionName);
        console.log(`   ✓ Collection "${collectionName}" created`);
      }
    }

    console.log('✅ All database schemas verified and ready!\n');

  } catch (error) {
    console.error('❌ Error initializing schemas:', error.message);
    throw error;
  }
}