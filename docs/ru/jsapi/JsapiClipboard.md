---
layout: doc
---

# ayiyoyoyo.api.clipboard <Badge type="tip" text="Since 26.11.11.1" />

Предоставление возможностей чтения и записи системной буфера обмена, поддержка текста и изображений.
Изображения передаются в формате PNG с кодировкой base64.

## clear() <Badge type="tip" text="Since 26.11.11.1" /> {#clear}

Очистка буфера обмена.

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешно? |
| msg | string | Причина неудачи; при успехе — пустая строка |

```javascript
const r = await __A.clipboard.clear();
```

## getImage() <Badge type="tip" text="Since 26.11.11.1" /> {#getImage}

Чтение из буфера обмена изображения и возврат PNG в base64-кодировке.

| Возвращаемое значение | Описание |
|:---|:---|
| string | Данные PNG в base64-кодировке; если в буфере обмена нет изображения или чтение не удалось, возвращается пустая строка |

```javascript
const b64 = await __A.clipboard.getImage();
if (b64) document.querySelector('#preview').src =
    `data:image/png;base64,${b64}`;
```

## getText() <Badge type="tip" text="Since 26.11.11.1" /> {#getText}

Получение текста из буфера обмена.

| Возвращаемое значение | Описание |
|:---|:---|
| string | Текст из буфера обмена; если буфер пуст или чтение не удалось, возвращается пустая строка |

```javascript
text = await __A.clipboard.getText();
```

## setImage(base64_data) <Badge type="tip" text="Since 26.11.11.1" /> {#setImage}

Запись изображения в base64-кодировке в буфер обмена.

::: info Внимание
Совместимо с префиксом \`data:image/png;base64,...\` (автоматически удаляется); проверка base64 в строгом режиме,
недопустимые данные возвращают ok=false. Пустая строка возвращает ok=false (msg='Empty image data.').
:::

| Параметр | Тип | Описание |
|:---|:---|:---|
| base64_data | string | Данные изображения в base64-кодировке (PNG/JPG поддерживаются, внутри они преобразуются в одинаковые RGBA пиксели) |

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешно? |
| msg | string | Причина неудачи; при успехе — пустая строка |

```javascript
const r = await __A.clipboard.setImage(base64String);
if (!r.ok) console.warn(r.msg);
```

## setText(text) <Badge type="tip" text="Since 26.11.11.1" /> {#setText}

Запись текста в буфер обмена.

| Параметр | Тип | Описание |
|:---|:---|:---|
| text | string | Текст для копирования — пустая строка по умолчанию |

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешно? |
| msg | string | Причина неудачи; при успехе — пустая строка |

```javascript
const r = await __A.clipboard.setText("this is a text");
if (!r.ok) console.warn(r.msg);
```

