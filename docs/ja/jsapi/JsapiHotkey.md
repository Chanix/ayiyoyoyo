---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

システムレベルのグローバルホットキー。

3つのプラットフォームすべてで一般ユーザー権限を使用、管理者 / root は不要。WindowsとLinux(X11)では実装済み；
Linux(Wayland)とmacOSは現時点ではサポートしておらず、\`isAvailable()\`は理由を提示する。

配布はトレイと一致し、3層の優先順位：

1. \`action\`：内蔵アクション（show / hide / toggle / quit / reload）、Python側で実行、0遅延；
2. \`onClick\`：関数コールバック、ベースからページをプッシュ返す（ページ内の関数は自動的にidに変換され、ベースに渡される）；
3. どちらも提供しない：イベントはキューに入れられ、フロントエンドは\`pollEvents()\`で取得する。

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

現在の環境がグローバルホットキーの登録を可能かどうかを照会する。

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 呼び出しが成功したかどうかは、固定で true とする。 |
| supported | boolean | 現在の環境でグローバルキーを登録できるかどうか。 |
| backend | string | バックエンド識別子、win32 / x11 / unsupported。 |
| reason | string | 使用できない場合の理由（Wayland、DISPLAY なし、macOS 未実装など）；使用可能時は空文字列。 |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

現在登録されているキーを一覧表示する。

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 呼び出しが成功したかどうかは、固定で true とする。 |
| items | array | 各項目には id、combo、action、hasCallback の4つのフィールドが含まれる。 |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

未配送のトリガーイベントを取得する（action/onClick は提供されない場合のみ使用）。

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 呼び出しが成功したかどうかは、固定で true とする。 |
| events | array | 各項目には type（固定 hotkey）、id、combo、action、timestamp（ミリ秒）が含まれる。 |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

グローバルホットキーを登録する。

::: info 注意
options フィールド：
- \`id\` (str)：ホットキー識別子、同じ id を重複登録すると古いものは先にキャンセルされる。
- \`combo\` (str)：コンボキー、例：\`Ctrl+Alt+K\`、修飾キー + 1つの主キー。
- \`action\` (str, optional)：組み込みアクション、show / hide / toggle / quit / reload、Python側で実行される。
- \`onClick\` (function, optional)：トリガー時に呼び出されるページ関数；action と同時に指定された場合は action が優先される。
- \`callback\` (str, optional)：内部使用、ページ関数のブリッジ後に生成されるコールバック id。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| options | object | 設定項目、フィールドは下記説明参照。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 登録成功かどうか。 |
| id | string | ホットキー識別子、そのまま返却される。 |
| combo | string | 成功時は標準化後のコンビネーションキー形式（例: Ctrl+Alt+K）。 |
| reason | string | 失敗原因: conflict / unsupported / invalid_combo / unknown action。 |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

ホットキーを登録解除する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| rid | string | 登録時に使用した id; 存在しない場合は成功とみなす。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 呼び出しが成功したかどうかは、固定で true とする。 |
| removed | boolean | 既に存在するホットキーを本当に登録解除したかどうか; 存在しない場合は false。 |

```javascript
await __A.hotkey.unregister('toggle');
```

