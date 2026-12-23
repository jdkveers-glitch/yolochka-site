# Ёлочка - интернет-магазин ёлочных игрушек (React)

Реализация дизайна из Figma: главная страница и каталог в версиях для компьютера (1440 px) и телефона (390 px).
Проект собран на учебном шаблоне: React 18, TypeScript, SCSS-модули, Webpack, структура FSD, классы по БЭМ.

## Запуск

```bash
npm install
npm start          # http://localhost:8080
npm run build      # готовый сайт в папке dist
npm run lint && npm run stylelint
```

## Страницы (HashRouter, адреса вида `/#/catalog`)

| Адрес          | Что открывается                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------ |
| `/`            | Главная                                                                                          |
| `/catalog`     | Каталог; фильтры хранятся в адресе: `?category=balls`, `?new=1`, `?q=шар`, `?price=…`, `?sort=…` |
| `/product/:id` | Заглушка товара с данными карточки                                                               |
| `/info/:slug`  | Заглушки разделов без дизайна (корзина, контакты, ссылки подвала и т.д.)                         |

Пункты меню «Где купить», «Для компаний», «О фабрике» прокручивают к блокам главной.
Корзина и избранное сохраняются в localStorage. Цены и товары демонстрационные.

## Структура `src`

- `app` - роутер и каркас страницы
- `pages` - main, catalog, product, info, not-found
- `widgets` - header, footer, hero, categories, featured-products, order-steps, about-factory, store-and-corporate, catalog-grid
- `features` - add-to-cart, toggle-favorite, search-products, catalog-filters
- `entities/product` - данные товаров и категорий, карточка товара, плитка категории
- `shared` - кнопка, чипы, поля, иконки, иллюстрации игрушек, конфигурация, хранилище корзины
- `styles` - переменные цветов и размеров, миксины типографики и брейкпоинтов

## Изменения в конфигурации шаблона

- `webpack/webpack.common.js`: для production-CSS задан `publicPath: '../../'`, чтобы шрифты находились в `dist`;
  для SVG оставлен `viewBox`, чтобы иконки масштабировались.
