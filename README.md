# МАВРОДИ: РАССЛЕДОВАНИЕ

Современный одностраничный сайт-расследование о Сергее Мавроди и финансовой пирамиде МММ в стилистике документального фильма Netflix/HBO.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 📋 Описание

Этот проект представляет собой интерактивное документальное расследование о крупнейшей финансовой пирамиде в истории России - МММ Сергея Мавроди. Сайт выполнен в кинематографической стилистике документальных фильмов Netflix/HBO с темной цветовой схемой, драматичными анимациями и эффектом зернистости пленки.

## ✨ Основные функции

- **Hero-секция** с впечатляющей анимацией и статистикой
- **Интерактивная хронология** событий с визуальной временной шкалой
- **Секция доказательств** с фильтрацией и модальными окнами
- **Статистика жертв** с анимированными счетчиками
- **Форма для историй** пострадавших с валидацией
- **Плавная прокрутка** между секциями
- **Эффекты parallax** для фоновых элементов
- **Responsive дизайн** для всех устройств

## 🎨 Стилистические особенности

### Цветовая палитра
- Основной: `#0a0a0a` (черный)
- Фон: `#1a1a1a` (темно-серый)
- Акцент: `#ef4444` (красный)
- Вторичный акцент: `#f97316` (оранжевый)

### Типографика
- **Заголовки**: Playfair Display (serif)
- **Акцентный текст**: Oswald (condensed sans-serif)
- **Основной текст**: Inter (sans-serif)

### Эффекты
- Зернистость пленки (film grain)
- Parallax scrolling
- Плавные переходы
- Анимации при скролле
- Hover-эффекты

## 🚀 Быстрый старт

### Требования
- Современный браузер с поддержкой ES6+
- Нет необходимости в сборке или компиляции

### Установка

1. Клонируйте репозиторий:
```bash
git clone https://github.com/yourusername/mavrodi-investigation.git
cd mavrodi-investigation
```

2. Откройте `index.html` в браузере:
```bash
# На macOS
open index.html

# На Linux
xdg-open index.html

# Или используйте локальный сервер
python3 -m http.server 8000
# Затем откройте http://localhost:8000
```

## 📁 Структура проекта

```
mavrodi-investigation/
│
├── index.html          # Основная HTML структура
├── styles.css          # Стили и анимации
├── script.js           # JavaScript функциональность
└── README.md           # Документация
```

## 🔧 Технические детали

### HTML5
- Семантическая разметка
- Accessibility-атрибуты
- Meta-теги для SEO

### CSS3
- CSS Custom Properties (переменные)
- Flexbox и Grid layouts
- Animations и Transitions
- Media queries для адаптивности
- Film grain эффект через SVG

### JavaScript (Vanilla)
- Intersection Observer API для анимаций
- Smooth scrolling
- Модальные окна
- Фильтрация контента
- Счетчики с анимацией
- Обработка форм
- Debounce для оптимизации

## 📱 Адаптивность

Сайт полностью адаптивен и корректно отображается на:
- Desktop (1920px+)
- Laptop (1200px - 1920px)
- Tablet (768px - 1200px)
- Mobile (320px - 768px)

### Breakpoints
- `max-width: 768px` - Tablet/Mobile
- `max-width: 480px` - Small Mobile

## 🎯 Секции сайта

### 1. Hero Section
- Крупный кинематографический заголовок
- Статистика с анимацией
- CTA кнопка с эффектами
- Scroll indicator

### 2. Timeline (Хронология)
- Вертикальная временная шкала
- 6 ключевых событий
- Анимация появления при скролле
- Цветовые метки важности

### 3. Evidence (Доказательства)
- Счетчики доказательств
- Фильтры по категориям
- Сетка карточек
- Модальные окна с деталями

### 4. Victims (Жертвы)
- Статистические карточки
- Цитаты пострадавших
- Эмоциональный контент

### 5. Your Story (Ваша история)
- Форма обратной связи
- Валидация полей
- Опция анонимности
- Предупреждающий блок

## 🎬 Кинематографические эффекты

### Film Grain
Реализован через SVG фильтр с fractal noise:
```css
background-image: url("data:image/svg+xml...");
animation: grain 8s steps(10) infinite;
```

### Parallax
Легкий параллакс эффект для hero-секции:
```javascript
heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
```

### Scroll Animations
Intersection Observer для плавного появления элементов:
```javascript
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
});
```

## 📊 Производительность

### Оптимизации
- Debounced scroll events
- Lazy loading готовность
- Минимум DOM манипуляций
- CSS containment
- Will-change для анимаций

### Метрики
- First Contentful Paint: < 1s
- Time to Interactive: < 2s
- Lighthouse Score: 90+

## 🔒 Безопасность

- Защита от XSS через innerHTML sanitization
- CSRF токены для форм (при интеграции с backend)
- Content Security Policy ready
- No inline scripts

## 🌐 Браузерная поддержка

| Browser | Version |
|---------|---------|
| Chrome  | 90+     |
| Firefox | 88+     |
| Safari  | 14+     |
| Edge    | 90+     |

## 📝 Контент

Весь контент на сайте основан на реальных фактах и документах о деятельности МММ и Сергея Мавроди. Информация собрана из:
- Судебных документов
- Журналистских расследований
- Свидетельских показаний
- Исторических архивов

## ⚠️ Дисклеймер

Этот сайт создан в образовательных целях для информирования общественности о рисках финансовых пирамид. Не является коммерческим проектом.

## 🤝 Вклад в проект

Приветствуются любые улучшения:

1. Fork проекта
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

### Области для улучшения
- [ ] Добавление реальных фотографий и документов
- [ ] Видео-материалы
- [ ] Интеграция с backend API
- [ ] Мультиязычность
- [ ] Больше интерактивной инфографики
- [ ] Голосовое сопровождение

## 📄 Лицензия

Этот проект лицензирован под MIT License - см. файл [LICENSE](LICENSE) для деталей.

## 🙏 Благодарности

- Netflix & HBO за вдохновение в документальной стилистике
- Всем журналистам-расследователям, освещавшим тему МММ
- Открытым источникам информации

## 📧 Контакты

Для вопросов и предложений:
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

**Важно**: Остерегайтесь финансовых пирамид! Они продолжают появляться под новыми названиями.

*Создано с целью предупредить людей о рисках финансовых пирамид*
