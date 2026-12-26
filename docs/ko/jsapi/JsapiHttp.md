---
layout: doc
---

# ayiyoyoyo.api.http <Badge type="tip" text="Since 26.12.12.1" />

일반 HTTP 요청, 구조화된 응답 반환.

설계 요점:
- request은 응답을 받을 때까지 동기적으로 블로킹하며, {ok, status, headers, text, json, error}을 반환.
- ok=True는 요청이 완료되어 응답을 받았음을 의미하지만 (status가 2xx라는 것을 의미하지는 않음).
- ok=False는 연결 실패, 타임아웃, DNS/SSL 오류 등 "응답을 받지 못한" 상황을 의미함.
- Python 측에서 요청을 보내며, 인라인 HTML 모드에서 프론트엔드 fetch의 CORS/Origin 제한을 우회함.
- 새로운 의존성은 없음, urllib 기반.
- 진행률 및 취소 기능은 지원되지 않음; 대용량 파일 전송 시 JsapiDownload를 사용할 것.

## request(method, url, headers, body, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#request}

한 번의 HTTP 요청을 시작하여 응답을 받을 때까지 블로킹함.

::: info 주의
- method은 GET/POST/PUT/DELETE/PATCH/HEAD 등을 지원하며, 대소문자에 무관함.
- body가 문자열일 경우 UTF-8 인코딩으로 전송됨; Content-Type이 지정되지 않았을 때 기본적으로 text/plain임.
- 리디렉션은 따라오지만 http/https만 허용되며, https를 http로 강제 하향하는 것은 금지됩니다; 리디렉션 대상도 아래 주소 검증을 수행합니다.
- 공용 네트워크 주소만 접근이 허용됩니다: URL을 회전/내부 네트워크/링크 로컬 등 비공용 네트워크 주소로 해석하는 것은 거부됩니다 (SSRF 방지).
- Clash/mihomo 등 TUN 프록시는 fake-ip 모드에서 도메인을 198.18.0.0/15(기본값 198.18.0.1/16)로 해석합니다;
이 섹트는 도메인으로 해석할 때만 허용되어, 프록시를 활성화한 후 요청이 잘못 차단되는 것을 방지합니다; 직접 IP를 입력해도 여전히 거부됩니다.
- 응답 본 최대 크기는 8 MiB이며, 초과 시 ok=false를 반환하고 읽기를 중단합니다.
- timeout은 전체 요청(연결 + 대기 + 읽기)의 총 시간 상한입니다.
- 응답 헤더 키 이름은 모두 소문자로 변환됩니다.
- 응답 Content-Type에 application/json이 포함된 경우, json 필드로 해석을 시도합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| method | string | HTTP 메서드, 예: 'GET', 'POST'. |
| url | string | 요청 주소는 http/https만 지원됩니다. |
| headers | object | (선택) 요청 헤더. 키-값은 문자열로 변환됩니다. |
| body | string | (선택) 요청 본문 텍스트. null일 경우 body는 전송되지 않음. |
| timeout | number | (선택) 전체 요청의 총 시간 초과 (초), 기본값 30. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 요청이 완료되어 응답을 받았는지 여부 |
| status | number \| null | HTTP 상태 코드, 실패 시 null |
| headers | object | 응답 헤더, 키 이름은 소문자 |
| text | string \| null | 응답 본문 텍스트, 실패 시 null |
| json | any \| null | 응답 본문이 JSON이며 해석에 성공했을 때의 결과 |
| error | string | 오류 메시지, 성공 시 빈 문자열 |

```javascript
const res = await __A.http.request('GET', 'https://api.example.com/users');
if (res.ok && res.status === 200) console.log(res.json);

const res2 = await __A.http.request('POST', 'https://api.example.com/users',
    { 'Content-Type': 'application/json' },
    JSON.stringify({ name: 'Alice' }));
```

