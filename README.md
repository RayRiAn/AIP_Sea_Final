# Моря — Море-лаборатория

Учебный сайт на Node.js, Express, EJS и MongoDB. Главная знакомит с видами морей, а страницы Азовского, Балтийского и Чёрного морей показывают описания и фотографии. Страницы морей доступны после входа.

## Запуск на Windows

Понадобятся Git, Node.js 24 и MongoDB. В первом окне PowerShell запусти отдельную локальную MongoDB. Если версия или папка установки отличаются, подставь путь к своему `mongod.exe`.

```powershell
$seaDbPath = Join-Path $env:LOCALAPPDATA 'AIP_Sea_Final\mongo-data'
New-Item -ItemType Directory -Force -Path $seaDbPath | Out-Null
& 'C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe' --dbpath $seaDbPath --port 27965 --bind_ip 127.0.0.1
```

Оставь первое окно открытым. Во втором окне PowerShell скачай итоговую ветку и установи зависимости.

```powershell
git clone --branch sea_10_8 --single-branch https://github.com/RayRiAn/AIP_Sea_Final.git
cd AIP_Sea_Final
npm ci
$env:MONGODB_URI = 'mongodb://127.0.0.1:27965/AIP_Sea_test'
$env:SESSION_SECRET = node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
$env:PORT = '3000'
```

Загрузи три записи из `data.js` в пустую тестовую коллекцию и запусти сервер. Если коллекция уже заполнена, команда пропустит посев.

```powershell
@'
const { MongoClient } = require('mongodb');
const { data } = require('./data');

async function seed() {
  const client = new MongoClient(process.env.MONGODB_URI);
  try {
    await client.connect();
    const db = client.db();
    if (db.databaseName !== 'AIP_Sea_test') throw new Error('Ожидалась база AIP_Sea_test');
    const seas = db.collection('seas');
    if (await seas.countDocuments() === 0) await seas.insertMany(data);
    console.log('Морей в базе:', await seas.countDocuments());
  } finally {
    await client.close();
  }
}

seed().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
'@ | node
if ($LASTEXITCODE -eq 0) { npm start }
```

## Проверка входа и страниц

1. Открой [главную страницу](http://127.0.0.1:3000/). Нажми ссылку на любое море. Гость попадёт на форму входа.
2. Введи новое тестовое имя и пароль. Приложение создаст учётную запись и выполнит вход.
3. Открой из меню Азовское, Балтийское и Чёрное моря. На каждой странице должны появиться описание и фото.
4. Нажми «Выйти». Повторное открытие страницы моря снова приведёт к форме входа. Для повторного входа используй то же имя и пароль.
