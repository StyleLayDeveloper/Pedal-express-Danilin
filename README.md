# Прокат велосипедов «Педаль»

Вариант 1 (базовый).

## Запуск

В PowerShell из папки проекта:

```powershell
cd server
npm install
Copy-Item .env.example .env
```

В файле `.env` укажите `PORT=3000` и запустите сервер:

```powershell
npm start
```

Откройте [http://localhost:3000](http://localhost:3000). Если PowerShell не запускает `npm`, используйте `npm.cmd`.

Запросы для проверки находятся в `server/requests.http`.

## Скриншоты

Главная страница

![Главная страница](screenshots/home.png)

Лог запросов

![Лог запросов](screenshots/requests-log.png)