# News Feed — Стрічка новин

Мобільний застосунок (Ionic + Angular + Capacitor) для перегляду останніх новин за категоріями.
Курсова робота з дисципліни «Крос-платформне програмування», варіант 3.

## Функціонал
- Список топ-новин за категоріями (головні, бізнес, технології, спорт, наука, здоров’я, розваги)
- Пошук, оновлення потягуванням, підвантаження наступних сторінок
- Екран статті: зображення, опис, текст, перехід до повної статті у браузері
- Закладки (зберігаються між запусками), «Поділитися»
- Кеш першої сторінки: без інтернету показуються збережені новини
- Налаштування: API-ключ NewsAPI і країна новин

## Плагіни Capacitor
| Плагін | Призначення |
|---|---|
| `@capacitor/preferences` | API-ключ, налаштування, закладки, кеш новин |
| `@capacitor/network` | Визначення відсутності інтернету |
| `@capacitor/share` | Поділитися статтею |
| `@capacitor/browser` | Відкриття повної статті |
| `@capacitor/haptics` | Вібровідгук при додаванні в закладки |

## Запуск
Потрібні: Node.js LTS, Android Studio (для збірки Android).

```bash
npm install
npm start               # запуск у браузері (ng serve)
npm run build:android   # збірка вебчастини та синхронізація з Android
npx cap open android    # відкрити проєкт в Android Studio, далі Run / Build APK
```

## API-ключ
Безкоштовний ключ: https://newsapi.org/register. Ключ вводиться в застосунку на екрані «Налаштування»
і зберігається лише на пристрої, тому в репозиторії його немає.

> Безкоштовний тариф NewsAPI має ліміт запитів на добу. У нативному застосунку запити йдуть через
> `CapacitorHttp`, що обходить CORS.

## Форматування
`npm run format` — Prettier (конфіг `.prettierrc`).

## Структура
```
src/app/models/     типи TypeScript (Article, NewsResponse, Category)
src/app/services/   NewsService, SettingsService, BookmarksService, NetworkService
src/app/pages/      home, article, bookmarks, settings
android/            нативний проєкт Android (Capacitor)
```
