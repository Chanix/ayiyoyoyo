---
layout: doc
---

# Command-line parameters {#cli-args}

ayiyoyoyo supports passing parameters via command-line arguments to control behavior.

## Parameter list

| Parameters                 | Description                                                    |
|:---------------------|:--------------------------------------------------------|
| `--appchip <id>`     | Specifies the mini-app to run; default is `__default__` (Mini-app Manager)  |
| `--http-port <port>` | Local HTTP service listening port (1-65535); if not specified, a random port is assigned   |
| `--help`             | Display help information                                            |

Parameters are uniformly written in the form of `--名字 值` (space-separated, not `=`).

## Detailed parameter explanation

### --appchip

Specifies the mini-app to run at startup.

```shell
ayiyoyoyo --appchip my_appchip
```

### --http-port

Specify the port on which the local HTTP service listens. **Only useful in local server mode** (`url` is neither `http(s)://` nor `file://`);
The remote site mode and file mode do not start the local service; this parameter has no effect on them.

```shell
ayiyoyoyo --appchip my_appchip --http-port 18099
```

Priority:

```
appchip.json 的 port 字段  >  --http-port  >  随机端口
```

In other words, when the mini-app specifies `port` itself, this command-line parameter will be ignored.

::: tip Only a fixed port provides a fixed origin.
In local server mode, the port determines the page origin. If you want to use `localStorage` and similar browsers for storage within a mini-app,
The port must be fixed (`port` or `--http-port` of `appchip.json`), otherwise the data is invalid every time it starts up.
See [Running Mode](run-modes) for details.
:::

### --help

Display help information.

```shell
ayiyoyoyo --help
```

