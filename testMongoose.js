const mongoose = require('mongoose');
const { Sea } = require('./models/sea');

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Укажите MONGODB_URI перед запуском');

  try {
    await mongoose.connect(uri, {
      autoIndex: false,
      autoCreate: false,
      serverSelectionTimeoutMS: 5000
    });
    const sea = await Sea.findOne({ nick: 'azov' });
    if (!sea) throw new Error('Азовское море не найдено. Сначала выполни посев.');
    await sea.validate();
    console.log('Модель Sea проверена:', sea.title);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch(error => {
  console.error('Проверка модели не выполнена:', error.message.startsWith('Укажите') || error.message.startsWith('Азовское море') ? error.message : error.name);
  process.exitCode = 1;
});
