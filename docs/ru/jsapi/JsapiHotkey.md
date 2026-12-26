---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

Глобальные системные горячие клавиши.

Три платформы используют права обычных пользователей, не требуется администратор / root. Windows и Linux(X11) уже реализованы;
Linux(Wayland) и macOS в настоящее время не поддерживаются, \`isAvailable()\` сообщит причину.

Триггер распространения совпадает с тремялотом, три уровня приоритетов:

1. \`action\`: встроенные действия (show / hide / toggle / quit / reload), выполняются на базовой стороне, задержка 0;
2. \`onClick\`: функциональные обратные вызовы, основание отправляет обратно страницу (функции в странице автоматически заменяются на id и передаются основанию);
3. Не предоставляется ни одного из них: события попадают в очередь, фронтенд получает их через \`pollEvents()\`.

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Проверка возможности регистрации глобальных горячих клавиш в текущей среде.

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешность вызова — фиксированное значение true. |
| supported | boolean | Возможность регистрации глобальных горячих клавиш в текущей среде. |
| backend | string | Идентификатор бэкенда: win32 / x11 / unsupported. |
| reason | string | Причины недоступности (Wayland, отсутствие DISPLAY, macOS не реализован и т. д.); при доступности — пустая строка. |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

Список текущих зарегистрированных горячих клавиш.

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешность вызова — фиксированное значение true. |
| items | array | Каждый элемент содержит четыре поля: id, combo, action, hasCallback. |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

Возьмите еще не отправленные события триггера (используйте только id, без action/onClick).

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешность вызова — фиксированное значение true. |
| events | array | Каждый элемент содержит type (фиксированная горячая клавиша), id, combo, action, timestamp (миллисекунды). |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

Зарегистрируйте глобальную горячую клавишу.

::: info Внимание
Поле options:
- \`id\` (str): идентификатор горячей клавиши; повторная регистрация одного и того же id приведет к снятию старой.
- \`combo\` (str): комбинированная клавиша, например \`Ctrl+Alt+K\` — модификатор + основная клавиша.
- \`action\` (str, optional): встроенные действия show / hide / toggle / quit / reload, выполняются на базовой стороне.
- \`onClick\` (функция, необязательно): функция страницы, вызываемая при срабатывании; если она вызывается одновременно с action, приоритет имеет action.
- \`callback\` (строка, необязательно): внутреннее использование; идентификатор обратного вызова, возникающий после перехода через функцию страницы.
:::

| Параметр | Тип | Описание |
|:---|:---|:---|
| options | object | Параметры конфигурации; поля см. ниже. |

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешно ли регистрация? |
| id | string | Идентификатор горячей клавиши, возвращается без изменений. |
| combo | string | В случае успеха — форматированный вариант комбинированной клавиши (например, Ctrl+Alt+K). |
| reason | string | Причина неудачи: conflict / unsupported / invalid_combo / unknown_action. |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

Отписаться от горячей клавиши.

| Параметр | Тип | Описание |
|:---|:---|:---|
| rid | string | id, используемый при регистрации; отсутствие возвращает успешный результат. |

Возвращаемое значение: `object`

| Поле | Тип | Описание |
|:---|:---|:---|
| ok | boolean | Успешность вызова — фиксированное значение true. |
| removed | boolean | Было действительно удалено существующее горячий ключ; если его нет — значение false. |

```javascript
await __A.hotkey.unregister('toggle');
```

