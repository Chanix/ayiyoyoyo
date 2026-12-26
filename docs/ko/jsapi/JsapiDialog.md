---
layout: doc
---

# ayiyoyoyo.api.dialog <Badge type="tip" text="Since 25.5.1.1" />

네이티브 시스템 대화 상자 지원 제공

다음과 같은 형태를 지원합니다:
- 파일 열기
- 파일 저장
- 폴더 선택
- 확인 상자

매개변수 내 파일 확장자 정의:

유형 1 (\*.ext11;\*.ext12;\*.ext13...) \| 유형 2 (\*.ext21;\*.ext22;\*.ext23...) ...

예:
텍스트 파일 (\*.txt;\*.md) \| 프로그램 소스 코드 (\*.c;\*.py;\*.java;\*.cpp)

## confirm(message, title) <Badge type="tip" text="Since 25.5.1.1" /> {#confirm}

확인 대화상자

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| message | string | (선택 사항) 대화상자 내용, 기본값은 ''. |
| title | string | (선택 사항) 대화상자 제목, 기본값은 ''. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 선택 확인 돌아가기 true, 그 외는 false로 반환. |

```javascript
await __A.dialog.confirm('真的确认下一步操作吗？', '请确认');
```

## openDir(directory, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openDir}

폴더(디렉터리) 선택 대화상자

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| directory | string | (선택 사항) 열린 디렉터리 경로, 기본값은 null. |
| allow_multiple | boolean | (선택 사항) 다중 선택을 허용 여부, 기본값은 false. |

| 반환값 | 설명 |
|:---|:---|
| array \| null | 선택한 모든 파일 목록, 취소 또는 다른 종료 시 null로 반환. |

```javascript
await __A.dialog.openDir();

await __A.dialog.openDir(null, true);

await __A.dialog.openDir('', false);
```

## openFile(directory, file_types_in_str, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openFile}

파일 대화상자 열기

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| directory | string | (선택 사항) 열린 디렉터리 경로, 기본값은 null. |
| file_types_in_str | string | (선택 사항) 파일 확장자, 기본값은 " (\*.\*)"。이 모듈의 파일 확장자 정의 설명을 참조하십시오. |
| allow_multiple | boolean | (선택 사항) 다중 선택을 허용 여부, 기본값은 false. |

| 반환값 | 설명 |
|:---|:---|
| array \| null | 선택한 모든 파일 목록, 취소 또는 다른 종료 시 null로 반환. |

```javascript
await __A.dialog.openFile();

await __A.dialog.openFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)', true);
```

## saveFile(directory, file_types_in_str) <Badge type="tip" text="Since 25.5.1.1" /> {#saveFile}

다른 이름으로 저장 대화상자

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| directory | string | (선택 사항) 열린 디렉터리 경로, 기본값은 null. |
| file_types_in_str | string | (선택 사항) 파일 확장자, 기본값은 " (\*.\*)"。이 모듈의 파일 확장자 정의 설명을 참조하십시오. |

| 반환값 | 설명 |
|:---|:---|
| array \| null | 선택한 모든 파일 목록, 취소 또는 다른 종료 시 null로 반환. |

```javascript
await __A.dialog.saveFile();

await __A.dialog.saveFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)');
```

