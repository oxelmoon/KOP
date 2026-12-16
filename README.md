# Tic Tac Toe

Гра «Хрестики-нулики» на React та Vite: режими для двох гравців і проти комп'ютера, налаштування поля та складності, профілі гравців і таблиця результатів.

## Запуск

```bash
npm install
npm run dev
```

Збірка: `npm run build`.

## Cookie та GDPR

Сторінка `/gdpr` показує cookie-попап, спроєктований для сайту [ztu.edu.ua](https://ztu.edu.ua/): необов'язкові cookie вимкнено до згоди, відмовитися так само легко, як погодитися, а вибір можна змінити будь-коли. Перелік cookie описано в [src/config/cookies.js](src/config/cookies.js).

## Сторінка про сертифікацію

`/certification.html` – напрямок розвитку та сертифікація ISTQB CTFL. Сторінка використовує експериментальний [pipeline operator](https://github.com/tc39/proposal-pipeline-operator) (`|>`, Stage 2), який перетворює плагін Babel `@babel/plugin-proposal-pipeline-operator`, підключений у [vite.config.js](vite.config.js).

## Ліцензія

Проєкт поширюється за ліцензією [MIT](LICENSE).

### Сумісність із ліцензіями залежностей

Ліцензії 78 встановлених пакетів перевірено за допомогою [license-checker](https://www.npmjs.com/package/license-checker): [повний звіт](reports/licenses.csv), [підсумок](reports/licenses-summary.txt), [підсумок лише для production-залежностей](reports/licenses-production-summary.txt).

| Ліцензія | Пакетів | Де використовується | Сумісність із MIT |
| --- | --- | --- | --- |
| MIT | 69 | production і збірка | Так, та сама ліцензія |
| ISC | 5 | лише збірка | Так, умови практично ті самі, що в MIT |
| Apache-2.0 | 1 (`baseline-browser-mapping`) | лише збірка | Так, дозвільна ліцензія |
| BSD-3-Clause | 1 (`source-map-js`) | лише збірка | Так, дозвільна ліцензія |
| CC-BY-4.0 | 1 (`caniuse-lite`) | лише збірка | Так, це дані, які потребують лише зазначення авторства |
| MIT OR CC0-1.0 | 1 (`type-fest`) | production | Так, обрано MIT |

**Висновок:** проєкт може поширюватися за ліцензією MIT. Серед залежностей немає копілефт-ліцензій (GPL, AGPL, LGPL), які вимагали б іншої ліцензії. Самі залежності зберігають власні ліцензії, тому під час їх поширення (зокрема у складі збірки) потрібно зберігати тексти їхніх ліцензій та авторські права.

Повторити перевірку (команда завершиться з помилкою, якщо з'явиться ліцензія поза списком):

```bash
npx license-checker --excludePrivatePackages --onlyAllow "MIT;ISC;BSD-3-Clause;Apache-2.0;CC-BY-4.0;CC0-1.0"
```
