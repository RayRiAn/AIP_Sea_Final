# Моря — Море-лаборатория

Учебный сайт на Node.js, Express, EJS и MongoDB. Главная знакомит с видами морей, а страницы Азовского, Балтийского и Чёрного морей показывают описания и фотографии. Страницы морей доступны после входа.

## Запуск на Windows

Понадобятся Git, MongoDB и Node.js от 20.19.0. Запуск проверен на Node.js 24. В первом окне PowerShell запусти отдельную локальную MongoDB. Если версия или папка установки отличаются, подставь путь к своему `mongod.exe`.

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

Загрузи данные из `data.js` и проверь модель. При повторном посеве добавляются только недостающие записи по `nick`. Уже существующие данные сохраняются.

```powershell
node createDB.js
if ($LASTEXITCODE -eq 0) { node testMongoose.js }
if ($LASTEXITCODE -eq 0) { npm start }
```

## Проверка входа и страниц

1. Открой [главную страницу](http://127.0.0.1:3000/). Нажми ссылку на любое море. Гость попадёт на форму входа.
2. Введи новое тестовое имя и пароль. Приложение создаст учётную запись и выполнит вход.
3. Открой из меню Азовское, Балтийское и Чёрное моря. На каждой странице должны появиться описание и фото.
4. Нажми «Выйти». Повторное открытие страницы моря снова приведёт к форме входа. Для повторного входа используй то же имя и пароль.
