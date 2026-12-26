---
layout: doc
---

# ayiyoyoyo.api.shell <Badge type="tip" text="Since 26.11.11.1" />

시스템 Shell 상호작용.

## open(target) <Badge type="tip" text="Since 26.11.11.1" /> {#open}

시스템 기본 방식으로 경로 또는 URL을 여닫습니다.

대상 유형에 따라 운영 체제의 기본 처리 방식에 맡깁니다:
- 디렉터리: 파일 관리자에서 여닫기
- 파일: 등록된 기본 프로그램으로 여닫기
- URL: 기본 브라우저로 여닫기

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| target | string | 로컬 경로 또는 URL. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 여닫기 작업을 성공적으로 시작하면 true를 반환하고, 그 외에는 false를 반환합니다 |

```javascript
await __A.shell.open('C:/myapp');              // 打开目录
await __A.shell.open('C:/doc.pdf');            // 打开文件
await __A.shell.open('https://example.com');   // 打开网页
```

