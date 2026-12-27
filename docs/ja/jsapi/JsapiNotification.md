---
layout: doc
---

# ayiyoyoyo.api.notification <Badge type="tip" text="Since 26.12.12.1" />

デスクトップ通知。

インターフェースは全機能をカバー（緊急度 / アイコン / 音声 / アクション / タイムアウト），
現在のプラットフォームではサポートされていない機能は getCapabilities() で報告され、notify は下位互換処理を行う。

設計ポイント：
- インターフェースは契約であり、バックエンドは交換可能。将来的に desktop-notifier / win11toast を変更する場合は、バックエンドのみを変更すればよい。
- 通知は「最大限の努力」を行う能力である。ok=True はシステム通知サービスに送信済みであることを示し、
ユーザーが必ず表示されるわけではない（システムの通知ブロック、権限拒否などは感知できない）。
- actions は現在すべてのバックエンドでサポートされておらず、notify はこのパラメータを無視し、getCapabilities は false を報告する。
- バックエンドは各プラットフォームのネイティブ実装：Windows は Win10/11 ネイティブ Toast（WinRT）、macOS は通知センター（NSUserNotificationCenter）、Linux は libnotify（ライブラリ不足時は notify-send にフォールバック）。

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

現在のバックエンドの通知能力を取得する。

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| backend | string | 'linux' / 'macos' / 'windows' / '' |
| urgency | boolean | low/normal/critical のサポート有無 |
| icon | boolean | カスタムアイコンのサポートの有無 |
| sound | boolean | 通知音声のサポート有無 |
| actions | boolean | アクションボタンに対するサポートの有無 |
| timeout | boolean | カスタム表示時間のサポート有無 |

```javascript
const caps = await __A.notification.getCapabilities();
if (caps.sound) { /* 可以播放声音 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

現在の環境でデスクトップ通知がサポートされているかどうか。

| 戻り値 | 説明 |
|:---|:---|
| boolean | 現在の環境でデスクトップ通知がサポートされているか（常に true / false を返し、例外を投げない）。 |

```javascript
const ok = await __A.notification.isAvailable();
```

## 通知(title, body, urgency, icon, sound, actions, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#notify}

デスクトップ通知を1件送信し、即座に戻り、ユーザーの操作待ちをブロックしません。

::: info 注意
- ok=Trueはシステム通知サービスに送信済みを示すが、ユーザーが必ず確認できるわけではない。
- 現在のサーバーとクライアントではサポートされていない機能はダウングレードされ無視されるため、全体の失敗には至りません。
例えば、actionsは現在のすべてのバックエンドでサポートされておらず、渡されたものも無視されます。
- 緊急度の値は low / normal / critical で、無効な値は normal として処理される。
- icon はアイコンのパスで、Linux と Windows でサポートされる（Windows は現在のミニアプリのアイコンも自動使用）；macOS では無視される。
- sound はLinuxの現在のバックエンドではサポートされておらず、無視される；macOS/Windowsでは再生時にデフォルトの通知音が鳴る。
- timeout は推奨表示秒数であり、Linuxバックエンドのみサポートされる。
- Windows バックエンドは PowerShell を起動せずにシステムの WinRT Toast を直接呼び出し、通知を送信して即座に戻る。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| title | string | 通知タイトル、必須。 |
| body | string | （オプション）通知本文。 |
| urgency | string | （オプション）優先度 low / normal / critical。デフォルトはnormal。 |
| icon | string | （オプション）アイコンのパスであり、Linuxのみサポートされる。 |
| sound | boolean | （オプション）通知音を再生するかどうか。デフォルトはfalse。 |
| actions | array | （オプション）アクションボタンのリスト。現在のバックエンドではすべてサポートされておらず、無視される。 |
| timeout | number | （オプション）推奨表示秒数であり、Linuxのみサポートされる。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | システム通知サービスに提出済みか |
| backend | string | 実際に使用されているバックエンド |
| error | string | エラーメッセージ、成功時は空文字列 |

```javascript
await __A.notification.notify('下载完成', '文件已保存到 Downloads');
await __A.notification.notify('警告', '磁盘空间不足',
    'critical', '', true);
```

