# Nuredil Fashion

Практический одностраничный frontend-проект интернет-магазина одежды для практического экзамена.

## GitHub repository
https://github.com/murzalievazafira372-ux/Nuredil

## Live website
https://murzalievazafira372-ux.github.io/Nuredil/egzamen/

## Использованные технологии
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Git и GitHub
- GitHub Pages

## Основные разделы
- Header и адаптивная navbar
- Hero-блок
- Информация о магазине
- Каталог карточек товаров
- Избранное
- Корзина
- Форма обратной связи
- Footer

## Основные функции
- JavaScript-массив объектов для каталога товаров
- Рендер карточек через `map`
- Фильтрация по категориям
- Поиск товаров
- Модальное окно с подробностями товара
- Избранное в `localStorage`
- Корзина с количеством товаров, удалением и общей суммой
- Данные корзины сохраняются в `localStorage`
- Форма минимум с 3 полями и проверкой пустых данных
- Success/error-сообщения и скрытие через `setTimeout`
- Тёмная тема сохраняется в `localStorage`
- Flexbox и Grid
- Адаптивная верстка через media queries
- Bootstrap: container, row, navbar, card, button, form-control и spacing-классы

## Структура проекта

```text
egzamen/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── suit.jpg
    ├── sweater.jpg
    ├── sweatshirt.jpg
    ├── jacket.jpg
    ├── set.jpg
    ├── trousers.jpg
    ├── green-sweater.jpg
    ├── blue-jacket.jpg
    └── navy-sweatshirt.jpg
```

## Запуск локально
Откройте `egzamen/index.html` в браузере.

Для локального сервера:

```bash
cd egzamen
python -m http.server 4173
```

После запуска откройте `http://localhost:4173/`.
