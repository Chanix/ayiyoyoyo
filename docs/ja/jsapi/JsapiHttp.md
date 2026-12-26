---
layout: doc
---

# ayiyoyoyo.api.http <Badge type="tip" text="Since 26.12.12.1" />

汎用 HTTP リクエスト、構造化応答を返す。

設計ポイント：
- request は応答取得まで同期でブロッキングし、{ok, status, headers, text, json, error} を返す。
- ok=True はリクエストが完了して応答を取得したことを示す（status が 2xx であることを意味するわけではない）。
- ok=False は接続失敗、タイムアウト、DNS/SSL エラーなどの「応答を取得できなかった」状況を示す。
- Python側からリクエストを送信し、インライン HTML モード下でのフロントエンド fetch の CORS/Origin 制限を回避する。
- ゼロ新依存、urllib に基づく。
- 進捗表示とキャンセルはサポートされない；大ファイル転送は JsapiDownload を使用すること。

## request(method, url, headers, body, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#request}

1回の HTTPリクエストを発行し、応答取得までブロッキングする。

::: info 注意
- method は GET/POST/PUT/DELETE/PATCH/HEAD などをサポートし、大文字小文字は区別されない。
- body が文字列の場合は UTF-8エンコーディングで送信；Content-Type が指定されていない場合はデフォルトで text/plain。
- リダイレクトは追従するが、http/httpsのみを許可し、httpsからの降格は http に禁止；リダイレクト先も以下のアドレスチェックを行う。
- 公開ネットワークアドレスのみアクセスを許可：URLが回環/内網/リンクローカルなどの非公開ネットワークアドレスに解析される場合は拒否される（SSRF防止）。
- Clash/mihomo などの TUN プロキシは fake-ip モードではドメイン名を 198.18.0.0/15（デフォルト 198.18.0.1/16）に解析する；
このセグメントはドメイン名解析時にのみ許可され、プロキシを有効化した後にリクエストが誤って遮断されるのを防ぐ；直接IPを記述しても拒否される。
- 応答ボディの上限は8MiBで、超過すると ok=false を返し読み取りを中止する。
- timeout は1回のリクエスト（接続 + 待機 + 読み取り）の総時間上限である。
- 応答ヘッダーのキー名はすべて小文字に変換される。
- 応答の Content-Type が application/json を含む場合、jsonフィールドとして解析を試みる。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| method | string | HTTPメソッド、例: 'GET'、'POST' |
| url | string | リクエストアドレス、http/httpsのみ対応 |
| headers | object | (任意) リクエストヘッダー。キー値は文字列に変換される |
| body | string | (任意) リクエストボディテキスト。nullの場合はボディを送信しない |
| timeout | number | (任意) 一回のリクエスト全体の総タイムアウト（秒）、デフォルト30 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | リクエストが完了し、応答を取得したかどうか |
| status | number \| null | HTTPステータスコード、失敗時はnull |
| headers | object | 応答ヘッダー、キー名は小文字 |
| text | string \| null | 応答ボディテキスト、失敗時はnull |
| json | any \| null | JSONのレスポンスボディが解析に成功した場合の結果 |
| error | string | エラーメッセージ、成功時は空文字列 |

```javascript
const res = await __A.http.request('GET', 'https://api.example.com/users');
if (res.ok && res.status === 200) console.log(res.json);

const res2 = await __A.http.request('POST', 'https://api.example.com/users',
    { 'Content-Type': 'application/json' },
    JSON.stringify({ name: 'Alice' }));
```

