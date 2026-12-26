---
layout: doc
---

# 명령줄 매개변수 {#cli-args}

ayiyoyoyo는 명령줄 매개변수를 통해 매개변수를 전달하고, 동작을 제어할 수 있습니다.

## 매개변수 목록

| 매개변수                 | 설명                                                    |
|:---------------------|:--------------------------------------------------------|
| `--appchip <id>`     | 실행할 미니 앱을 지정합니다. 기본값은 `__default__`(미니 앱 관리자)입니다.  |
| `--http-port <port>` | 로컬 HTTP 서비스가 감시하는 포트(1-65535), 지정하지 않으면 무작위로 할당됩니다.   |
| `--params <text>`   | 이번 실행에 추가할 매개변수(공백 구분, 그대로 전달)     |
| `--debug`            | 디버그 모드: 로그 표시, DevTools 자동 열기, 기본 컨텍스트 메뉴 활성화 |
| `--help`             | 도움말 정보 표시                                            |

매개변수는 모두 `--名字 值` 형식으로 작성합니다(`=`가 아닌 공백으로 구분).

## 매개변수 상세 설명

### --appchip

실행 시 작동할 소용량 애플리케이션을 지정합니다.

```shell
ayiyoyoyo --appchip my_appchip
```

### --params

이번 실행에 추가하는 매개변수(공백 구분)로, 베이스에 그대로 전달됩니다. `appchip.run` / `appchip.runWait`로 다른 미니 앱을 실행할 때도 `params`를 그대로 전달합니다.

```shell
ayiyoyoyo --appchip my_appchip --params "foo bar"
```

### --debug

디버그 모드로 실행합니다: 터미널/콘솔에 실행 로그를 출력하고, DevTools를 자동으로 열며, 기본 컨텍스트 메뉴와 디버그 단축키를 활성화합니다. 이 매개변수가 없으면 기본 컨텍스트 메뉴는 비활성화되고 로그도 기본적으로 꺼집니다. 자세한 내용은 [디버깅 방법](debugging)을 참고하십시오.

```shell
ayiyoyoyo --appchip my_appchip --debug
```

### --http-port

로컬 HTTP 서비스가 감시할 포트를 지정합니다. **로컬 서버 모드에서만 유용함** (`url`는 `http(s)://`도 아니고 `file://`도 아님);
원격 사이트 모드와 파일 모드는 로컬 서비스를 시작하지 않으며, 이 매개변수는 그들에게 영향을 미치지 않습니다.

```shell
ayiyoyoyo --appchip my_appchip --http-port 18099
```

우선순위:

```
appchip.json 的 port 字段  >  --http-port  >  随机端口
```

즉, 소응용이 `port`를 직접 지정할 경우, 명령줄의 이 매개변수는 무시됩니다.

::: tip 고정 포트만이 고정된 origin을 가집니다.
로컬 서버 모드에서 포트는 페이지 출처(origin)를 결정합니다. 소앱에서 `localStorage` 같은 브라우저 저장소를 사용하고 싶다면,
포트를 고정해야 합니다(`appchip.json`의 `port` 또는 `--http-port`), 그렇지 않으면 매번 실행할 때 데이터가 무효화됩니다.
자세한 내용은 [실행 모드](run-modes)를 참조하십시오.
:::

### --help

도움말 정보를 표시합니다.

```shell
ayiyoyoyo --help
```

