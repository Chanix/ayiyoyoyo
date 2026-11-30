---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

系统级全局热键。

三平台都用普通用户权限，不需要管理员 / root。Windows 与 Linux(X11) 已实现；
Linux(Wayland) 与 macOS 当前不支持，\`isAvailable()\` 会给出原因。

触发分发与托盘一致，三层优先级：

1. \`action\`：内置动作（show / hide / toggle / quit / reload），Python 侧执行，0 延迟；
2. \`onClick\`：函数回调，基座推回页面（页面里的函数会自动换成 id 传给基座）；
3. 都不给：事件进队列，前端用 \`pollEvents()\` 取。

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

查询当前环境能否注册全局热键。

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 调用是否成功，固定为 true。 |
| supported | boolean | 当前环境能否注册全局热键。 |
| backend | string | 后端标识，win32 / x11 / unsupported。 |
| reason | string | 不可用时的原因（Wayland、无 DISPLAY、macOS 未实现等）；可用时为空串。 |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

列出当前已注册的热键。

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 调用是否成功，固定为 true。 |
| items | array | 每项含 id、combo、action、hasCallback 四个字段。 |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

取出尚未投递的触发事件（只给 id、没给 action/onClick 时用）。

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 调用是否成功，固定为 true。 |
| events | array | 每项含 type（固定 hotkey）、id、combo、action、timestamp（毫秒）。 |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

注册一个全局热键。

::: info 注意
options 字段：
- \`id\` (str)：热键标识，重复注册同一个 id 会先注销旧的。
- \`combo\` (str)：组合键，如 \`Ctrl+Alt+K\`，修饰键 + 一个主键。
- \`action\` (str, optional)：内置动作，show / hide / toggle / quit / reload，在 Python 侧执行。
- \`onClick\` (function, optional)：触发时调用的页面函数；与 action 同时给时 action 优先。
- \`callback\` (str, optional)：内部用，页面函数过桥后产生的回调 id。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| options | object | 配置项，字段见下方说明。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否注册成功。 |
| id | string | 热键标识，原样返回。 |
| combo | string | 成功时是规范化后的组合键写法（如 Ctrl+Alt+K）。 |
| reason | string | 失败原因：conflict / unsupported / invalid\_combo / unknown action。 |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

注销一个热键。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| rid | string | 注册时使用的 id；不存在视为成功。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 调用是否成功，固定为 true。 |
| removed | boolean | 是否真的注销了一个已存在的热键；不存在时为 false。 |

```javascript
await __A.hotkey.unregister('toggle');
```
