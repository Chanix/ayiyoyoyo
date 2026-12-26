---
layout: doc
---

# ayiyoyoyo.api.autostart <Badge type="tip" text="Since 26.12.12.1" />

起動自動起動管理。

指定ミニアプリに対して、起動自動起動の設定・解除・照会を行う。

サポート：
- Windows：起動ディレクトリ内の .lnk ショートカット
- Linux：\~/.config/autostart/ 下の .desktop ファイル
- macOS：\~/Library/LaunchAgents/ 下の plist

## disable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#disable}

指定小应用の起動自動起動を無効化。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | 無効化成功かどうか。 |

```javascript
await __A.autostart.disable();
await __A.autostart.disable('myapp');
```

## enable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#enable}

指定小应用の起動自動起動を有効化。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | 有効化成功かどうか。 |

```javascript
await __A.autostart.enable();
await __A.autostart.enable('myapp');
```

## isEnabled(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#isEnabled}

指定小应用が起動自動起動を設定済みかどうかを確認。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | 既に設定済みかどうか。 |

```javascript
const on = await __A.autostart.isEnabled();
```

