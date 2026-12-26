---
layout: doc
---

# ayiyoyoyo.api.python <Badge type="tip" text="Since 26.11.11.1" />

Python 지원

프론트엔드 JS에 Python 소스/파일을 실행할 수 있는 기능을 제공합니다.

제약 및 제한:
- 스크립트 간 환경은 서로 격리되며, 각 실행마다 새 이름공간이 생성됩니다;
- 기반은 호스트 객체를 주동적으로 주입하지 않습니다(이름공간에는 \_\_name\_\_ / \_\_file\_\_ / \_\_builtins\_\_만 존재함),
하지만 \_\_builtins\_\_는 완전하며, 스크립트는 여전히 호스트 모듈을 import할 수 있고, 출처는 스스로 신뢰해야 합니다;
- 스크립트는 설치된 임의의 PyPI 패키지를 자유롭게 import할 수 있습니다;
- 실행 시간 초과는 없습니다: 스크립트의 죽은 루프는 이번 호출이 계속 응답하지 않게 만들 것입니다(기반의 주 스레드를 차단하지 않음);
- 병렬 호출은 기반 측에서 순차적으로 실행됩니다——stdout 재지정은 프로세스 수준의 전역이며, 병렬화는 스레드 간 충돌을 일으킬 것입니다;
- 약속 \_\_result\_\_를 통해 JS로 결과를 반환합니다.

반환 구조(모든 메서드는 동일함):
\`\`\`
{'ok': True,  'result': <\_\_result\_\_>, 'error': '', 'traceback': '', 'stdout': '...'}
{'ok': False, 'result': None, 'error': '...', 'traceback': '...', 'stdout': '...'}
\`\`\`

::: info 주의
\_\_result\_\_은 Python → JavaScript 변환을 거치며, 일부 타입만 지원합니다:
|   Python   | JavaScript     |
|:------:|:-------|
| bool | boolean |
| int / float | number |
| str | string |
| list / tuple | Array |
| dict | Object |
:::
::: danger 위험
이 모듈을 통해 Python의 강력한 기능을 활용할 수 있으며, 사용 위험은 본인 부담입니다.
:::

## exec(pysrc) <Badge type="tip" text="Since 26.11.11.1" /> {#exec}

Python 소스 코드 한 구간을 실행하여 구조화된 결과를 반환합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pysrc | string | Python 소스 코드 |

| 반환값 | 설명 |
|:---|:---|
| dict[str, any] | 위의 \_\_반환 구조\_\_를 참조하십시오 |

```javascript
await __A.python.exec("__result__ = 12345");
```

## execFile(py_filepath) <Badge type="tip" text="Since 26.11.11.1" /> {#execFile}

지정된 Python 파일을 실행합니다.

::: info 주의
상대 경로는 프로세스의 현재 작업 디렉터리(appdata)에 따라 해석되며, 절대 경로를 전달하는 것이 권장됩니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| py_filepath | string | Python 파일 경로 |

| 반환값 | 설명 |
|:---|:---|
| dict[str, any] | 위의 \_\_반환 구조\_\_를 참조하십시오 |

```javascript
await __A.python.execFile("D:/appchips/hello/plugins/hello.py");
```

