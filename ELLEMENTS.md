# 🧩 UI Kit: Структура элементов

## 1. Foundations (Основа)
*Базовые токены и стили, без компонентов*

**Родитель:** Нет (базовый уровень)

**Элементы:**
- **Tokens**
  - Colors (Цвета)
  - Typography (Типографика)
  - Spacing (Отступы)
  - Radii (Скругления)
  - Shadows (Тени)
  - Z-index (Уровни)
  - Breakpoints (Брейкпоинты)

**Состояния:**
- light / dark theme (светлая/тёмная тема)
- reduced motion (уменьшенная анимация)
- high contrast (высокая контрастность)

---

## 2. Layout (Макет)

### Container (Контейнер)
**Дочерние элементы:**
- Section (Секция)
- Grid (Сетка)
- Stack (VStack / HStack)

**Состояния:**
- responsive (адаптивный)
- fluid / fixed (резиновый/фиксированный)

### Grid (Сетка)
**Дочерние элементы:**
- GridItem (Элемент сетки)

**Состояния:**
- columns (1–12 колонок)
- gap (расстояние между элементами)
- responsive (адаптивный)

---

## 3. Typography (Типографика)

### Text (Текст)
**Дочерние элементы:**
- Span (Спан)
- Label (Метка)
- Caption (Подпись)

**Состояния:**
- size (xs → xl)
- weight (толщина)
- color (цвет)
- truncate (обрезка)
- muted (приглушённый)

### Heading (Заголовок)
**Дочерние элементы:**
- H1 – H6 (Уровни заголовков)

**Состояния:**
- align (выравнивание)
- responsive (адаптивный)
- underline (подчёркивание)

---

## 4. Buttons (Кнопки)

### Button (Родитель)
**Дочерние элементы:**
- IconButton (Кнопка с иконкой)
- ButtonGroup (Группа кнопок)

**Состояния (обязательные):**
- default (по умолчанию)
- hover (наведение)
- active (активная)
- focus (в фокусе)
- disabled (отключена)
- loading (загрузка)

**Варианты:**
- primary (основная)
- secondary (вторичная)
- ghost (призрачная)
- danger (опасная)

---

## 5. Form Elements (Элементы форм)

### Input (Родитель)
**Дочерние элементы:**
- TextInput (Текстовый ввод)
- PasswordInput (Пароль)
- NumberInput (Числовой ввод)

**Состояния:**
- default
- hover
- focus
- filled (заполненный)
- error (ошибка)
- disabled
- readonly (только чтение)

### Select (Выбор)
**Дочерние элементы:**
- Option (Опция)
- OptionGroup (Группа опций)

**Состояния:**
- open (открыт)
- selected (выбран)
- disabled
- error

### Checkbox (Чекбокс)
**Дочерние элементы:**
- CheckboxGroup (Группа чекбоксов)

**Состояния:**
- unchecked (не выбран)
- checked (выбран)
- indeterminate (неопределённый)
- disabled
- error

### Radio (Радиокнопка)
**Дочерние элементы:**
- RadioGroup (Группа радиокнопок)

**Состояния:**
- unchecked
- checked
- disabled
- error

### Switch (Переключатель)
**Состояния:**
- on (включён)
- off (выключен)
- disabled
- loading

---

## 6. Feedback (Обратная связь)

### Alert (Предупреждение)
**Дочерние элементы:**
- AlertTitle (Заголовок)
- AlertDescription (Описание)
- AlertIcon (Иконка)

**Варианты / состояния:**
- info (информация)
- success (успех)
- warning (предупреждение)
- error (ошибка)
- dismissible (закрываемый)

### Tooltip (Подсказка)
**Состояния:**
- hover (при наведении)
- focus (при фокусе)
- placement (позиция: top, right, …)

### Toast (Всплывающее уведомление)
**Состояния:**
- appearing (появление)
- visible (видимый)
- closing (закрытие)

---

## 7. Overlays (Наложения)

### Modal (Модальное окно)
**Дочерние элементы:**
- ModalHeader (Заголовок)
- ModalBody (Тело)
- ModalFooter (Футер)
- ModalOverlay (Фон)

**Состояния:**
- open (открыто)
- closing (закрывается)
- fullscreen (на весь экран)
- scrollable (прокручиваемое)

### Dropdown (Выпадающий список)
**Дочерние элементы:**
- DropdownTrigger (Триггер)
- DropdownMenu (Меню)
- DropdownItem (Пункт)

**Состояния:**
- open
- selected
- disabled

---

## 8. Navigation (Навигация)

### Tabs (Вкладки)
**Дочерние элементы:**
- TabList (Список вкладок)
- Tab (Вкладка)
- TabPanel (Панель вкладки)

**Состояния:**
- active (активная)
- disabled
- overflow (переполнение)

### Breadcrumbs (Хлебные крошки)
**Дочерние элементы:**
- BreadcrumbItem (Элемент)

**Состояния:**
- active
- disabled

### Pagination (Пагинация)
**Состояния:**
- first (первая)
- last (последняя)
- active
- disabled

---

## 9. Data Display (Отображение данных)

### Card (Карточка)
**Дочерние элементы:**
- CardHeader (Заголовок)
- CardBody (Тело)
- CardFooter (Футер)

**Состояния:**
- hoverable (интерактивная)
- selected (выбранная)
- loading (загрузка)

### Table (Таблица)
**Дочерние элементы:**
- TableHead (Шапка)
- TableRow (Строка)
- TableCell (Ячейка)

**Состояния:**
- sortable (сортировка)
- selected
- loading
- empty (пустая)

### Badge (Бейдж)
**Состояния:**
- info
- success
- warning
- error

---

## 10. Loaders (Загрузчики)

### Spinner (Спиннер)
**Состояния:**
- small / medium / large
- inline / centered (встроенный/по центру)

### Skeleton (Скелетон)
**Состояния:**
- text (текст)
- avatar (аватар)
- card (карточка)

---

## 11. Empty / Error States (Пустые/Ошибочные состояния)

### EmptyState (Пустое состояние)
**Дочерние элементы:**
- Icon (Иконка)
- Title (Заголовок)
- Description (Описание)
- Action (Действие)

**Состояния:**
- no data (нет данных)
- error (ошибка)
- search empty (пустой поиск)
