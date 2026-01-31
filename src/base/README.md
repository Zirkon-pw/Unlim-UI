# Базовые компоненты

## 1. Foundation & Layout (Фундамент)
* **Box:** Базовый полиморфный контейнер (div, section и т.д.) с поддержкой отступов.
* **Flex (Stack):** Контейнер для выравнивания элементов по осям (Row/Column).
* **Grid:** Система сеток для сложных раскладок.
* **Container:** Ограничитель ширины контента по центру экрана.
* **Divider:** Разделительная линия (горизонтальная/вертикальная).

## 2. General / Typography (Общие и Типографика)
* **Text:** Универсальный компонент для параграфов и подписей.
* **Heading:** Заголовки разных уровней (H1–H6).
* **Icon:** Обертка для SVG-иконок с контролем размера и цвета.
* **BaseImage** Умная обертка над тегом `<img>`.

## 3. Data Entry (Ввод данных)
* **Input:** Текстовое поле ввода.
* **TextArea:** Многострочный ввод с автовысотой.
* **Checkbox:** Одиночный выбор «да/нет».
* **Radio / RadioGroup:** Выбор одного варианта из списка.
* **Select:** Выпадающий список (нативный или кастомный).
* **Switch (Toggle):** Переключатель состояний.
* **Slider:** Выбор числового значения на шкале.
* **DatePicker:** Календарь для выбора дат.
* **BaseButton:** Кнопка со всеми состояниями (Hover, Active, Loading, Disabled).
* **FormGroup:** Обертка, объединяющая Label, Input и ErrorMessage.

## 4. Data Display (Отображение данных)
* **Badge:** Метка (статус, категория, счетчик).
* **Avatar:** Фото пользователя или инициалы-заглушка.
* **Card:** Контейнер с тенью и скруглениями для группировки контента.
* **Table:** Набор компонентов для таблиц (Header, Body, Row, Cell).
* **List:** Список элементов (маркированный или нумерованный).
* **Tag / Chip:** Съемные метки (например, для фильтров).
* **Tooltip:** Подсказка при наведении.

## 5. Navigation (Навигация)
* **Tabs:** Переключение вкладок.
* **Breadcrumbs:** «Хлебные крошки» для пути пользователя.
* **Menu / Dropdown:** Выпадающее меню действий.
* **Pagination:** Постраничная навигация.
* **Stepper:** Индикатор шагов (например, в оформлении заказа).

## 6. Feedback (Обратная связь)
* **Spinner (Loader):** Индикатор ожидания.
* **Skeleton:** Заглушка, имитирующая контент во время загрузки.
* **Progress:** Полоса прогресса (0-100%).
* **Alert:** Статичное уведомление (Success, Error, Info).
* **Toast (Snackbar):** Всплывающее уведомление, которое исчезает само.

## 7. Overlays (Слои)
* **Modal (Dialog):** Модальное окно по центру экрана.
* **Drawer (SidePanel):** Панель, выезжающая сбоку.
* **Popover:** Контент, привязанный к элементу-триггеру.

---


## 1. Foundation & Layout

* **Box:** `Box.tsx`, `Box.styles.ts`, `Box.types.ts`
* **Flex:** `Flex.tsx`, `Flex.styles.ts`, `Flex.types.ts`
* **Grid:** `Grid.tsx`, `Grid.styles.ts`, `Grid.types.ts`
* **Container:** `Container.tsx`, `Container.styles.ts`
* **Divider:** `Divider.tsx`, `Divider.styles.ts`

## 2. General / Typography

* **Text:** `Text.tsx`, `Text.styles.ts`, `Text.types.ts`
* **Heading:** `Heading.tsx`, `Heading.styles.ts`, `Heading.types.ts`
* **Icon:** `Icon.tsx`, `Icon.styles.ts`, `Icon.types.ts`, `Icon.constants.ts`
* **BaseImage:** `BaseImage.tsx`, `BaseImage.styles.ts`, `useBaseImage.ts` (Logic)

## 3. Data Entry

* **Input:** `Input.tsx`, `Input.styles.ts`, `useInput.ts` (ViewModel)
* **TextArea:** `TextArea.tsx`, `TextArea.styles.ts`, `useTextArea.ts`
* **Checkbox:** `Checkbox.tsx`, `Checkbox.styles.ts`, `Checkbox.types.ts`
* **Radio:** `Radio.tsx`, `RadioGroup.tsx`, `Radio.styles.ts`, `useRadioGroup.ts`
* **Select:** `Select.tsx`, `Select.styles.ts`, `useSelect.ts`
* **Switch:** `Switch.tsx`, `Switch.styles.ts`
* **Slider:** `Slider.tsx`, `Slider.styles.ts`, `useSlider.ts`
* **DatePicker:** `DatePicker.tsx`, `DatePicker.styles.ts`, `useDatePicker.ts`
* **BaseButton:** `BaseButton.tsx`, `BaseButton.styles.ts`, `BaseButton.types.ts`
* **FormGroup:** `FormGroup.tsx`, `FormGroup.styles.ts`

## 4. Data Display

* **Badge:** `Badge.tsx`, `Badge.styles.ts`
* **Avatar:** `Avatar.tsx`, `Avatar.styles.ts`, `useAvatar.ts`
* **Card:** `Card.tsx`, `Card.styles.ts`, `Card.subcomponents.ts`
* **Table:** `Table.tsx`, `Table.styles.ts`, `useTable.ts`
* **List:** `List.tsx`, `ListItem.tsx`, `List.styles.ts`
* **Tag / Chip:** `Tag.tsx`, `Tag.styles.ts`
* **Tooltip:** `Tooltip.tsx`, `Tooltip.styles.ts`, `useTooltip.ts`

## 5. Navigation

* **Tabs:** `Tabs.tsx`, `TabPane.tsx`, `useTabs.ts`
* **Breadcrumbs:** `Breadcrumbs.tsx`, `Breadcrumbs.styles.ts`
* **Menu / Dropdown:** `Dropdown.tsx`, `Menu.tsx`, `useDropdown.ts`
* **Pagination:** `Pagination.tsx`, `Pagination.styles.ts`, `usePagination.ts`
* **Stepper:** `Stepper.tsx`, `Step.tsx`, `useStepper.ts`

## 6. Feedback

* **Spinner:** `Spinner.tsx`, `Spinner.styles.ts`
* **Skeleton:** `Skeleton.tsx`, `Skeleton.styles.ts`
* **Progress:** `Progress.tsx`, `Progress.styles.ts`
* **Alert:** `Alert.tsx`, `Alert.styles.ts`
* **Toast:** `Toast.tsx`, `ToastContainer.tsx`, `useToast.ts`

## 7. Overlays

* **Modal:** `Modal.tsx`, `Modal.styles.ts`, `useModal.ts`
* **Drawer:** `Drawer.tsx`, `Drawer.styles.ts`, `useDrawer.ts`
* **Popover:** `Popover.tsx`, `Popover.styles.ts`, `usePopover.ts`

---

### **1. Model (Данные и Логика Бизнеса)**

Это «что» ваше приложение отображает. Она не знает о React и UI.

* **Чем является:** * Интерфейсы и типы данных (`interfaces`, `types`).
* Классы-сервисы для API-запросов.
* Схемы валидации (например, `Zod` или `Yup`).
* Методы преобразования данных (парсинг ответов бэкенда).


* **Файлы:** `types.ts`, `api.ts`, `models.ts`.

### **2. View (Представление)**

Это «как» приложение выглядит. Сами компоненты библиотеки.

* **Чем является:** * JSX/TSX разметка.
* Стили (`CSS Modules`, `Styled Components`, `Tailwind`).
* Пропсы, отвечающие только за визуал (`color`, `size`, `variant`).
* **Главное правило:** View не знает, откуда берутся данные. Она только умеет их красиво рисовать и сообщать о кликах.


* **Файлы:** `BaseButton.tsx`, `Input.tsx`, `Table.styles.ts`.

### **3. ViewModel (Логика Состояния)**

Это «мозг» компонента, посредник между данными и картинкой.

* **Чем является:** * **Кастомные хуки** (например, `useInput`, `useTable`).
* Состояние интерфейса (`useState`, `useReducer`).
* Обработчики событий (например, `onToggle`, `handleSubmit`).
* Вычисляемые значения (например, фильтрация списка через `useMemo`).
* Валидация «на лету».


* **Файлы:** `useInput.ts`, `useModal.ts`, `usePagination.ts`.

### **Простой пример связки:**

1. **Model:** Объект `{ status: "active", price: 100 }`.
2. **ViewModel:** Хук принимает этот объект, проверяет `status` и возвращает `buttonColor: "green"` и функцию `handleClick`.
3. **View:** Получает от хука `buttonColor` и `handleClick`, отрисовывает `<button>` с нужным цветом.

---

Хотите, чтобы я показал код конкретного компонента (например, **Select**), разделенный строго на эти три части?
### Как это соотносится с MVVM?
1. **View:** Вы берете компоненты из библиотеки (`BaseButton`, `Input`) и просто верстаете ими форму.
2. **ViewModel:** Вы создаете хук (например, `useLoginForm`), который хранит данные для `Input` и обрабатывает нажатие на `BaseButton`.
3. **Model:** Хук вызывает методы API для отправки данных.

