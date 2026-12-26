---
layout: doc
---

# ayiyoyoyo.api.http <Badge type="tip" text="Since 26.12.12.1" />

通用 HTTP 請求，返回結構化回應。

設計要點：
- request 同步阻塞至取得回應，返回 {ok, status, headers, text, json, error}。
- ok=True 表示請求完成並取得回應（不代表 status 為 2xx）。
- ok=False 表示連線失敗、超時、DNS/SSL 錯誤等「未取得回應」的情況。
- 在 Python 側發請求，迴避內聯 HTML 模式下前端 fetch 的 CORS/Origin 限制。
- 零新依賴，基於 urllib。
- 不支持進度與取消；大檔案傳輸請使用 JsapiDownload。

## request(method, url, headers, body, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#request}

發起一次 HTTP 請求，阻塞至取得回應。

::: info 注意
- method 支援 GET/POST/PUT/DELETE/PATCH/HEAD 等，大小寫不敏感。
- body 為字串時按 UTF-8 編碼發送；未指定 Content-Type 時預設為 text/plain。
- 重新導向會跟隨，但僅允許 http/https，禁止 https 降級到 http；重新導向目標同樣做下面的地址校驗。
- 僅允許存取公網地址：URL 解析到迴環/內網/鏈路本地等非公網地址會被拒絕（防 SSRF）。
- Clash/mihomo 等 TUN 代理在 fake-ip 模式下會把域名解析到 198.18.0.0/15（預設 198.18.0.1/16）；
該段僅在按域名解析時放行，避免開啟代理後請求被誤攔截；直接寫 IP 仍會被拒絕。
- 回應體上限 8 MiB，超過則返回 ok=false 並中止讀取。
- timeout 是整次請求（連接 + 等待 + 讀取）的總時長上限。
- 回應頭鍵名統一轉小寫。
- 回應 Content-Type 含 application/json 時，嘗試解析到 json 欄位。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| method | string | HTTP 方法，如 'GET'、'POST'。 |
| url | string | 請求地址，僅支援 http/https。 |
| headers | object | (可選) 請求頭。鍵值會轉成字串。 |
| body | string | (可選) 請求體文本。若為 null 則不傳送 body。 |
| timeout | number | (可選) 整次請求的總超時（秒），預設 30。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 請求是否完成並取得回應 |
| status | number \| null | HTTP 狀態碼，失敗時為 null |
| headers | object | 回應頭，鍵名以小寫字元表示 |
| text | string \| null | 回應體文本，失敗時為 null |
| json | any \| null | 當回應體為 JSON 且解析成功時的結果 |
| error | string | 錯誤訊息，成功時為空字串 |

```javascript
const res = await __A.http.request('GET', 'https://api.example.com/users');
if (res.ok && res.status === 200) console.log(res.json);

const res2 = await __A.http.request('POST', 'https://api.example.com/users',
    { 'Content-Type': 'application/json' },
    JSON.stringify({ name: 'Alice' }));
```

