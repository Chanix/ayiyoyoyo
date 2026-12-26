---
layout: doc
---

# ayiyoyoyo.api.shell <Badge type="tip" text="Since 26.11.11.1" />

システム Shell インタラクション。

## open(target) <Badge type="tip" text="Since 26.11.11.1" /> {#open}

システムのデフォルト方式でパスまたは URL を開く。

対象の種類に応じて、オペレーティングシステムのデフォルト処理方式に委ねる：
- 目次：ファイルマネージャーで開く
- ファイル：登録済みのデフォルトプログラムで開く
- URL：デフォルトブラウザで開く

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| target | string | ローカルパスまたは URL。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | 開く操作を成功裏に開始すると true を返し、それ以外の場合は false を返す |

```javascript
await __A.shell.open('C:/myapp');              // 打开目录
await __A.shell.open('C:/doc.pdf');            // 打开文件
await __A.shell.open('https://example.com');   // 打开网页
```

