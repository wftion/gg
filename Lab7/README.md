# Лабораторная работа №7 — ToDo List

Приложение на React, написанное по этапам учебного руководства MDN:
https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_todo_list_beginning

## Запуск без установки
Распакуйте архив целиком. Откройте Lab7/index.html обычным браузером. Готовая сборка React находится в assets/app.js, интернет и Node.js для просмотра не требуются.

## Изменение исходного кода
Установите Node.js, откройте терминал в папке Lab7:
```sh
npm install
npm run build
```
После сборки обновите index.html в браузере. Для разработки можно использовать npm run dev.

## GitHub Pages
Добавьте всю папку Lab7 в репозиторий (без node_modules). В Settings → Pages выберите публикацию из нужной ветки и корневой папки. После публикации откройте адрес своего сайта с добавлением /Lab7/ в конце.

## Этапы работы
1. index.html, style.css и src/main.jsx — начальная структура приложения.
2. App.jsx, Form.jsx, Todo.jsx, FilterButton.jsx — компоненты, props, списки и ключи.
3. useState и обработчики событий — добавление, выполнение и удаление задач.
4. Редактирование, отмена, фильтры, условное отображение.
5. Доступность — подписи полей, aria-pressed, статус списка, видимый фокус, useRef/useEffect для перемещения фокуса, клавиатура и Escape.
6. Ресурсы: https://react.dev/ и https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries

Данные хранятся в состоянии React; после перезагрузки возвращаются исходные три примера.
