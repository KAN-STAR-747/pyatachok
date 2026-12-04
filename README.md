# Сайт-визитка «Пятачок»

Сайт-визитка для персонажа Пятачка из советских мультфильмов «Союзмультфильма» о Винни-Пухе (1969–1972). Учебный проект по учебной практике.

## 🔗 Живая демо

### **[kan-star-747.github.io/pyatachok](https://kan-star-747.github.io/pyatachok/)**

## Скриншоты

| Десктоп | Телефон |
|---|---|
| <img src="docs/desktop.png" alt="Главный экран на компьютере" width="620"> | <img src="docs/mobile.png" alt="Главный экран на телефоне" width="200"> |

## Технологии

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=github&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white)
![Formspree](https://img.shields.io/badge/Formspree-E5122E)

- HTML5: семантическая разметка
- CSS3: переменные, Flexbox, Grid, медиазапросы, анимации, классы по BEM
- JavaScript (ES6+) без библиотек
- Formspree: отправка формы без своего сервера

## Что умеет сайт

- Адаптивная раскладка для компьютера, планшета и телефона
- Бургер-меню на телефоне и плавная прокрутка по разделам
- Галерея в модальном окне: стрелки, точки, клавиши Esc, ← и →
- Форма обратной связи с проверкой полей и сообщением о результате
- Появление блоков при прокрутке и кнопка «Наверх»
- Отключение анимаций, если это выбрано в настройках системы

## Результаты Lighthouse

| Версия | Производительность | Доступность | Рекомендации | SEO |
|---|---|---|---|---|
| Телефон | 95 | 100 | 100 | 100 |
| Компьютер | 100 | 100 | 100 | 100 |

## Установка и запуск

```bash
git clone https://github.com/KAN-STAR-747/pyatachok.git
cd pyatachok
```

Откройте папку в VS Codium (или VS Code), нажмите правой кнопкой по `index.html` и выберите **Open with Live Server**.

## Структура проекта

```
index.html            — разметка страницы
styles/style.css      — основные стили (десктоп)
styles/responsive.css — адаптивность (планшет и телефон)
scripts/script.js     — интерактивность
assets/images/        — изображения
docs/                 — техническое задание и скриншоты
FUTURE.md             — планы по развитию
```

## Форма обратной связи

Сообщения отправляются через Formspree: адрес формы указан в атрибуте `action` тега `<form>` в `index.html`.

## Ссылки

- [Техническое задание](docs/TZ.docx)
- [Макеты и прототип в Figma](https://www.figma.com/design/HPulZt2bYAsHQezrWwZDRt/)
- [Планы по развитию](FUTURE.md)

## Об изображениях

Марки СССР и России, открытка Министерства связи СССР и рисунки Э. Х. Шепарда — общественное достояние; фото скульптуры — Андрей Субботин, CC BY 3.0; кадры мультфильмов приведены в учебных целях. Проект не является официальным сайтом студии «Союзмультфильм».
