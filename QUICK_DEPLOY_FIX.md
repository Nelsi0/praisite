# ⚡ Быстрое решение проблемы с деплоем

## 🎯 Что нужно сделать СЕЙЧАС:

### 1️⃣ Настройте GitHub Pages (ОБЯЗАТЕЛЬНО!)

1. Откройте: https://github.com/Nelsi0/newpraitech-io/settings/pages
2. В разделе **"Source"** выберите: **"GitHub Actions"** (не "Deploy from a branch")
3. Сохраните

### 2️⃣ Добавьте переменные окружения (ОБЯЗАТЕЛЬНО!)

1. Откройте: https://github.com/Nelsi0/newpraitech-io/settings/secrets/actions
2. Нажмите **"New repository secret"** и добавьте 3 секрета:

   ```
   Name: VITE_SUPABASE_PROJECT_ID
   Value: emryrzlvfqekmahhmfwf
   ```

   ```
   Name: VITE_SUPABASE_PUBLISHABLE_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVtcnlyemx2ZnFla21haGhtZndmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5Nzg4NjYsImV4cCI6MjA3NzU1NDg2Nn0.zGnqXnqW8Anj-Vfd3UbmxtV3F9cAIBu-ftEpwVl9R1w
   ```

   ```
   Name: VITE_SUPABASE_URL
   Value: https://emryrzlvfqekmahhmfwf.supabase.co
   ```

### 3️⃣ Запушьте изменения

```bash
git add .
git commit -m "Add deployment configuration"
git push origin main
```

### 4️⃣ Проверьте деплой

1. Откройте: https://github.com/Nelsi0/newpraitech-io/actions
2. Дождитесь завершения workflow "Deploy to GitHub Pages"
3. Если все успешно - ваш сайт будет доступен по адресу из Settings > Pages

---

## ❓ Если репозиторий НЕ username.github.io

Если ваш репозиторий называется `newpraitech-io` (а не `nelsi0.github.io`), обновите `vite.config.ts`:

Замените строку 28:
```typescript
base: '/',
```

На:
```typescript
base: '/newpraitech-io/',
```

Затем:
```bash
git add vite.config.ts
git commit -m "Update base path for GitHub Pages"
git push origin main
```

---

## 🔍 Проверка проблем

Если деплой не работает, проверьте:

1. ✅ GitHub Pages настроен на "GitHub Actions"?
2. ✅ Все 3 Secrets добавлены?
3. ✅ Workflow запустился в Actions?
4. ✅ Нет ошибок в логах workflow?

---

**После выполнения этих шагов деплой должен заработать!** 🚀

