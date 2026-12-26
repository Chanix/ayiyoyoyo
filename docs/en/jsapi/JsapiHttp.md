---
layout: doc
---

# ayiyoyoyo.api.http <Badge type="tip" text="Since 26.12.12.1" />

Generic HTTP request, returning a structured response.

Design considerations:
- request synchronously blocks until the response is obtained, returning {ok, status, headers, text, json, error}.
- ok=True indicates the request is completed and a response has been obtained (this does not mean that status is 2xx).
- ok=False indicates connection failure, timeout, DNS/SSL errors, or other "no response obtained" scenarios.
- Making requests on the Python side, bypassing CORS/Origin restrictions of the frontend fetch in inline HTML mode.
- Zero new dependencies, based on urllib.
- Does not support progress and cancellation; for large file transfers, use JsapiDownload.

## request(method, url, headers, body, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#request}

Initiating an HTTP request, blocking until the response is obtained.

::: info Note
- method supports GET/POST/PUT/DELETE/PATCH/HEAD, etc., case-insensitive.
- When the body is a string, it is sent in UTF-8 encoding; if Content-Type is not specified, text/plain is used by default.
- Redirection is followed, but only http/https is allowed; https downgrading to http is prohibited; the redirect target also performs the address validation below.
- Access to public network addresses is only permitted: URL resolution to loopback/internetwork/local link addresses (non-public network) will be rejected (to prevent SSRF).
- TUN proxies like Clash/mihomo in fake-ip mode will resolve domain names to 198.18.0.0/15 (default 198.18.0.1/16);
This segment is only allowed when resolving by domain name, to prevent requests from being misintercepted after proxy activation; writing the IP directly will still be rejected.
- The response body limit is 8 MiB; exceeding this returns ok=false and aborts reading.
- timeout is the total upper limit for the entire request (connection + wait + read).
- Response header keys are uniformly converted to lowercase.
- When the response Content-Type contains application/json, attempt to parse into a json field.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| method | string | HTTP method, such as 'GET', 'POST'. |
| url | string | Request address, only supports http/https. |
| headers | object | (Optional) Request headers. Key-value pairs are converted to strings. |
| body | string | (Optional) Request body text. Not sent when null. |
| timeout | number | (Optional) Total timeout for the entire request (seconds), default 30. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether the request completed and obtained a response |
| status | number \| null | HTTP status code; null when failed |
| headers | object | Response headers, lowercase key names |
| text | string \| null | Response body text; null when failed |
| json | any \| null | Result when the response body is JSON and parsing succeeded |
| error | string | Error message; empty string when successful |

```javascript
const res = await __A.http.request('GET', 'https://api.example.com/users');
if (res.ok && res.status === 200) console.log(res.json);

const res2 = await __A.http.request('POST', 'https://api.example.com/users',
    { 'Content-Type': 'application/json' },
    JSON.stringify({ name: 'Alice' }));
```

