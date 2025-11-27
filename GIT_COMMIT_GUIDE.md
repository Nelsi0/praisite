# 📦 Инструкция по коммиту изменений

## 📊 Текущий статус

```
✅ 24 коммита готовы к push
⚠️ 23 измененных файла
➕ 4 новые директории/файла
```

---

## 🔧 Что было изменено СЕЙЧАС

### Файлы (исправления):
1. **src/App.tsx** - добавлены React Router v7 future flags
2. **vite.config.ts** - настроен sourcemap для development

### Новые файлы (документация):
1. **TESTING_CHECKLIST.md** - полный чек-лист регрессионного тестирования
2. **QUICK_TEST.md** - быстрая проверка (15 минут)
3. **CONSOLE_FIXES.md** - описание исправлений консольных предупреждений
4. **GIT_COMMIT_GUIDE.md** - эта инструкция

---

## 📝 Рекомендуемая последовательность коммитов

### Вариант 1: Один большой коммит (проще)

```bash
# Добавить все изменения
git add .

# Создать коммит
git commit -m "feat: complete website refactoring with testing documentation

- Fixed React Router v7 future flags warnings
- Configured Vite sourcemaps for development
- Added comprehensive testing checklist
- Organized case studies by language (en/ru/ua)
- Updated all forms and dialogs
- Enhanced UI components
- Added SaaS product images
- Updated video showcase assets"

# Запушить на GitHub
git push origin main
```

### Вариант 2: Разделить на логические коммиты (правильнее)

#### Коммит 1: Исправления консоли
```bash
git add src/App.tsx vite.config.ts
git commit -m "fix: resolve React Router v7 warnings and configure sourcemaps"
```

#### Коммит 2: Документация тестирования
```bash
git add TESTING_CHECKLIST.md QUICK_TEST.md CONSOLE_FIXES.md GIT_COMMIT_GUIDE.md
git commit -m "docs: add comprehensive testing and debugging documentation"
```

#### Коммит 3: Контент (кейс-стади)
```bash
git add src/content/cases/en/ src/content/cases/ru/ src/content/cases/ua/
git commit -m "feat: organize case studies by language"
```

#### Коммит 4: Компоненты и формы
```bash
git add src/components/ src/pages/
git commit -m "feat: update forms, dialogs, and UI components"
```

#### Коммит 5: Локализация
```bash
git add src/locales/
git commit -m "feat: update translations for all languages"
```

#### Коммит 6: Стили
```bash
git add src/index.css
git commit -m "style: update global styles"
```

#### Коммит 7: Медиа-файлы
```bash
git add public/images/ public/videos/
git commit -m "assets: add SaaS images and update showcase videos"
```

#### Коммит 8: Удаленные файлы
```bash
git add -u
git commit -m "chore: remove obsolete showcase poster"
```

#### Push всех коммитов
```bash
git push origin main
```

---

## 🚀 Быстрый вариант (один коммит)

Если не хотите разбивать на много коммитов:

```bash
git add .
git commit -m "feat: finalize website with testing documentation"
git push origin main
```

---

## ⚠️ Что проверить ПЕРЕД коммитом

```bash
# 1. Линтинг
npm run lint

# 2. Сборка
npm run build

# 3. Проверка TypeScript
# (должно быть чисто в VS Code / Cursor)
```

Если есть ошибки — исправьте их перед коммитом!

---

## 🔍 Проверка после push

1. **GitHub:** Откройте репозиторий, убедитесь что все файлы загрузились
2. **CI/CD:** Если настроен автоматический деплой — дождитесь успешной сборки
3. **Production:** Проверьте что сайт работает

---

## 📋 .gitignore - что НЕ коммитить

Убедитесь что эти директории/файлы в `.gitignore`:
```
node_modules/
dist/
.env
.env.local
*.log
.cursor/
.vscode/
.DS_Store
```

**Важно:** `.cursor/` уже в untracked, можно добавить в .gitignore

---

## 🔐 Секретные ключи

**НЕ КОММИТИТЬ:**
- API ключи Supabase
- Environment variables с секретами
- Приватные токены

Если случайно закоммитили — используйте:
```bash
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all
```

---

## 📈 После коммита

### 1. Запустить тестирование
```bash
npm run dev
```

Используйте **QUICK_TEST.md** или **TESTING_CHECKLIST.md**

### 2. Проверить production
```bash
npm run build
npm run preview
```

### 3. Деплой (если нужно)
- Lovable: автоматически
- Vercel/Netlify: через dashboard или CLI
- Вручную: скопировать `dist/` на сервер

---

## ❓ FAQ

**Q: У меня 24 коммита "ahead of origin". Что это?**  
A: Это коммиты которые есть локально, но не на GitHub. Сделайте `git push`.

**Q: Нужно ли коммитить .cursor/?**  
A: Нет, это служебная папка Cursor IDE. Добавьте в .gitignore

**Q: Что делать если git push выдает ошибку?**  
A: 
```bash
# Обновить локальную ветку
git pull origin main --rebase

# Разрешить конфликты если есть
# Затем снова push
git push origin main
```

**Q: Как откатить последний коммит?**  
A:
```bash
# Откатить но сохранить изменения
git reset --soft HEAD~1

# Откатить и удалить изменения (ОПАСНО!)
git reset --hard HEAD~1
```

---

## ✅ Чек-лист перед push

- [ ] `npm run lint` — без ошибок
- [ ] `npm run build` — успешно
- [ ] Проверен один язык в браузере
- [ ] Нет console errors
- [ ] .env файлы в .gitignore
- [ ] Осмысленное commit message
- [ ] Все нужные файлы добавлены в git

---

**Готовы коммитить? 🚀**

```bash
git add .
git commit -m "feat: finalize website with testing documentation"
git push origin main
```

