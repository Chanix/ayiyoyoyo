---
layout: doc
---

# ayiyoyoyo.api.mainwin <Badge type="tip" text="Since 26.11.11.1" />

Операции над главным окном, включая отображение, скрытие, перемещение, масштабирование, заголовок, выделение в верхней части и т. д.

## getHeight() <Badge type="tip" text="Since 26.11.11.1" /> {#getHeight}

Получить высоту окна.

| Возвращаемое значение | Описание |
|:---|:---|
| number | Высота (пиксели). |

```javascript
const h = await __A.mainwin.getHeight();
```

## getOnTop() <Badge type="tip" text="Since 26.11.11.1" /> {#getOnTop}

Получить информацию о том, является ли окно в верхней части экрана.

| Возвращаемое значение | Описание |
|:---|:---|
| boolean | Настройка в верхней части. |

```javascript
const onTop = await __A.mainwin.getOnTop();
```

## getState() <Badge type="tip" text="Since 26.11.11.1" /> {#getState}

Получить текущее состояние окна.

| Возвращаемое значение | Описание |
|:---|:---|
| number | Состояние окна: -1 Неизвестно, 0 Минимизировано, 1 Обычное, 2 Максимизировано |

```javascript
const state = await __A.mainwin.getState();
if (state === 2) console.log('窗口已最大化');
```

## getStatus() <Badge type="tip" text="Since 26.11.11.1" /> {#getStatus}

Получить общий статус окна.

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| x | number | Координата X в левом верхнем углу окна |
| y | number | Координата Y в левом верхнем углу окна |
| width | number | ширина окна |
| height | number | Высота окна |
| title | string | Заголовок окна |
| ontop | boolean | Установить в верхнюю панель |
| state | number | Состояние окна: -1 Неизвестно, 0 Минимизировано, 1 Обычное, 2 Максимизировано |

```javascript
const s = await __A.mainwin.getStatus();
console.log(s.x, s.y, s.width, s.height, s.state);
```

## getTitle() <Badge type="tip" text="Since 26.11.11.1" /> {#getTitle}

Получить заголовок окна.

| Возвращаемое значение | Описание |
|:---|:---|
| string | Заголовок текущего окна. |

```javascript
const title = await __A.mainwin.getTitle();
```

## getWidth() <Badge type="tip" text="Since 26.11.11.1" /> {#getWidth}

Получение ширины окна.

| Возвращаемое значение | Описание |
|:---|:---|
| number | Ширина (пиксели). |

```javascript
const w = await __A.mainwin.getWidth();
```

## getX() <Badge type="tip" text="Since 26.11.11.1" /> {#getX}

Получение X-координаты в левом верхнем углу окна.

| Возвращаемое значение | Описание |
|:---|:---|
| number | X-координата. |

```javascript
const x = await __A.mainwin.getX();
```

## getY() <Badge type="tip" text="Since 26.11.11.1" /> {#getY}

Получение Y-координаты в левом верхнем углу окна.

| Возвращаемое значение | Описание |
|:---|:---|
| number | Y-координата. |

```javascript
const y = await __A.mainwin.getY();
```

## hide() <Badge type="tip" text="Since 26.11.11.1" /> {#hide}

Скрытие главного окна.

```javascript
await __A.mainwin.hide();
```

## loadCss(css) <Badge type="tip" text="Since 26.11.11.1" /> {#loadCss}

Внедрение CSS.

| Параметр | Тип | Описание |
|:---|:---|:---|
| css | string | Код CSS. |

```javascript
await __A.mainwin.loadCss('body { background: #000; }');
```

## loadHtml(htmlcode) <Badge type="tip" text="Since 26.11.11.1" /> {#loadHtml}

Загрузка исходного кода HTML.

| Параметр | Тип | Описание |
|:---|:---|:---|
| htmlcode | string | HTML-код. |

```javascript
await __A.mainwin.loadHtml('<h1>Hello</h1>');
```

## loadUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#loadUrl}

Загрузить указанный URL.

| Параметр | Тип | Описание |
|:---|:---|:---|
| url | string | Целевой URL. |

```javascript
await __A.mainwin.loadUrl('https://example.com');
```

## maximize() <Badge type="tip" text="Since 26.11.11.1" /> {#maximize}

Максимальное расширение окна.

```javascript
await __A.mainwin.maximize();
```

## минимизировать() <Badge type="tip" text="Since 26.11.11.1" /> {#minimize}

Минимизировать окно.

```javascript
await __A.mainwin.minimize();
```

## переместить(x, y) <Badge type="tip" text="Since 26.11.11.1" /> {#move}

Переместить окно в указанные координаты.

| Параметр | Тип | Описание |
|:---|:---|:---|
| x | number | X-координата. |
| y | number | Y-координата. |

```javascript
await __A.mainwin.move(100, 100);
```

## reload() <Badge type="tip" text="Since 26.11.11.1" /> {#reload}

Обновить текущую страницу.

```javascript
await __A.mainwin.reload();
```

## resize(width, height) <Badge type="tip" text="Since 26.11.11.1" /> {#resize}

Изменить размер окна.

| Параметр | Тип | Описание |
|:---|:---|:---|
| width | number | Новая ширина. |
| height | number | Новая высота. |

```javascript
await __A.mainwin.resize(800, 600);
```

## restore() <Badge type="tip" text="Since 26.11.11.1" /> {#restore}

Вернуться из режима максимального / минимального масштабирования в обычный режим.

```javascript
await __A.mainwin.restore();
```

## setOnTop(on_top) <Badge type="tip" text="Since 26.11.11.1" /> {#setOnTop}

Установить, отображается ли окно на верхней панели.

::: info Внимание
Синхронизировать действие и вернуть результат (уровень платформы обеспечил безопасность потоков: в WinForms при переключении между потоками Invoke выполняется на UI-потоке, в GTK — через idle\_add),
Больше не используется файер-энд-форгет с фоновым потоком; порядок последовательных вызовов и значения возвращаемых значений являются надежными.
:::

| Параметр | Тип | Описание |
|:---|:---|:---|
| on_top | boolean | Настройка в верхней части, по умолчанию true. |

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешно? |
| msg | string | Причина неудачи; при успехе — пустая строка |

```javascript
const r = await __A.mainwin.setOnTop(true);
if (!r.ok) console.warn(r.msg);
```

## setTitle(title) <Badge type="tip" text="Since 26.11.11.1" /> {#setTitle}

Настройка заголовка окна.

| Параметр | Тип | Описание |
|:---|:---|:---|
| title | string | Новый заголовок. |

```javascript
await __A.mainwin.setTitle('我的应用');
```

## show() <Badge type="tip" text="Since 26.11.11.1" /> {#show}

Отображение главного окна.

```javascript
await __A.mainwin.show();
```

## toggleFullscreen() <Badge type="tip" text="Since 26.11.11.1" /> {#toggleFullscreen}

Переключение состояния полноэкранного режима.

```javascript
await __A.mainwin.toggleFullscreen();
```

