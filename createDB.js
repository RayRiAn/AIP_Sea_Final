const { MongoClient } = require('mongodb');
const { data } = require('./data');

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Укажите MONGODB_URI перед запуском');

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const seas = client.db().collection('seas');
    const operations = data.map(sea => ({
      updateOne: {
        filter: { nick: sea.nick },
        update: { $setOnInsert: sea },
        upsert: true
      }
    }));
    const result = await seas.bulkWrite(operations);
    console.log('Добавлено морей:', result.upsertedCount);
    console.log('Уже было в базе:', result.matchedCount);
  } finally {
    await client.close();
  }
}

seed().catch(error => {
  console.error('Посев не выполнен:', process.env.MONGODB_URI ? error.name : error.message);
  process.exitCode = 1;
});
