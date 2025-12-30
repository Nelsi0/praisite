# 🚀 Настройка GitHub Pages для автоматического деплоя

## ⚠️ Важно: Перед первым деплоем нужно настроить GitHub Pages!

## Шаг 1: Настройка GitHub Pages в репозитории

1. Перейдите в ваш репозиторий: `https://github.com/Nelsi0/newpraitech-io`
2. Откройте **Settings** (Настройки)
3. В левом меню найдите **Pages**
4. В разделе **Source** выберите:
   - **Source**: `GitHub Actions` (не Deploy from a branch!)
5. Сохраните изменения

## Шаг 2: Добавление переменных окружения (Secrets)

1. В репозитории перейдите в **Settings** > **Secrets and variables** > **Actions**
2. Нажмите **New repository secret**
3. Добавьте три секрета:

   **Secret 1:**
   - Name: `VITE_SUPABASE_PROJECT_ID`
   - Value: `emryrzlvfqekmahhmfwf`

   **Secret 2:**
   - Name: `VITE_SUPABASE_PUBLISHABLE_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVtcnlyemx2ZnFla21haGhtZndmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5Nzg4NjYsImV4cCI6MjA3NzU1NDg2Nn0.zGnqXnqW8Anj-Vfd3UbmxtV3F9cAIBu-ftEpwVl9R1w`

   **Secret 3:**
   - Name: `VITE_SUPABASE_URL`
   - Value: `https://emryrzlvfqekmahhmfwf.supabase.co`

## Шаг 3: Проверка деплоя

После настройки:

1. Сделайте коммит и пуш:
   ```bash
   git add .
   git commit -m "Setup GitHub Pages deployment"
   git push origin main
   ```

2. Перейдите в **Actions** в вашем репозитории
3. Вы увидите запущенный workflow "Deploy to GitHub Pages"
4. Дождитесь завершения (обычно 2-3 минуты)
5. После успешного деплоя ваш сайт будет доступен по адресу:
   - `https://nelsi0.github.io/newpraitech-io/` (если репозиторий не username.github.io)
   - Или по адресу, указанному в настройках Pages

## 🔧 Если репозиторий НЕ username.github.io

Если ваш репозиторий называется `newpraitech-io` (а не `nelsi0.github.io`), нужно обновить `base` в `vite.config.ts`:

```typescript
base: '/newpraitech-io/',
```

После этого пересоберите и запушьте:
```bash
npm run build
git add .
git commit -m "Update base path for GitHub Pages"
git push origin main
```

## 🐛 Решение проблем

### Проблема: Workflow не запускается

**Решение:**
- Убедитесь, что файл `.github/workflows/deploy.yml` существует в репозитории
- Проверьте, что вы пушите в ветку `main` (не `master`)

### Проблема: Build fails (Ошибка сборки)

**Решение:**
- Проверьте, что все Secrets добавлены правильно
- Посмотрите логи в разделе Actions для деталей ошибки
- Убедитесь, что в `package.json` есть скрипт `build`

### Проблема: 404 на всех страницах кроме главной

**Решение:**
- Убедитесь, что файл `public/_redirects` существует
- Проверьте, что `base` в `vite.config.ts` правильный
- GitHub Pages автоматически обрабатывает SPA роутинг через файл `_redirects`

### Проблема: Переменные окружения не работают

**Решение:**
- Убедитесь, что Secrets добавлены в **Settings** > **Secrets and variables** > **Actions**
- Проверьте, что имена Secrets точно совпадают (чувствительны к регистру!)
- После добавления Secrets, сделайте новый push для пересборки

## 📝 Проверка статуса деплоя

1. Перейдите в **Actions** в вашем репозитории
2. Выберите последний workflow run
3. Проверьте логи каждого шага
4. Если все зеленое - деплой успешен!

## 🌐 Где найти ваш сайт

После успешного деплоя:
1. Перейдите в **Settings** > **Pages**
2. Там будет указан URL вашего сайта
3. Обычно это: `https://nelsi0.github.io/newpraitech-io/`

---

**Готово!** После выполнения этих шагов, каждый `git push origin main` будет автоматически деплоить ваш сайт на GitHub Pages.

