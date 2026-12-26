---
layout: doc
---

# 命令行参数 {#cli-args}

ayiyoyoyo 支持通过命令行参数传递参数，控制行为。

## 参数一览

| 参数                 | 说明                                                    |
|:---------------------|:--------------------------------------------------------|
| `--appchip <id>`     | 指定运行的小应用，默认为 `__default__`（小应用管理器）  |
| `--http-port <port>` | 本地 HTTP 服务监听的端口（1-65535），不指定则随机分配   |
| `--params <text>`   | 本次启动的附加参数，原样传给基座（空格分隔）             |
| `--debug`            | 调试模式：显示日志、自动打开 DevTools、启用默认右键菜单  |
| `--help`             | 显示帮助信息                                            |

参数统一写成 `--名字 值` 的形式（空格分隔，不是 `=`）。

## 参数详解

### --appchip

指定启动时运行的小应用。

```shell
ayiyoyoyo --appchip my_appchip
```

### --params

附加给本次启动的参数（空格分隔），基座原样接收；`appchip.run` / `appchip.runWait` 启动其他小应用时也会把 `params` 原样传过来。

```shell
ayiyoyoyo --appchip my_appchip --params "foo bar"
```

### --debug

以调试模式启动：在终端/控制台输出运行日志、自动打开 DevTools、启用默认右键菜单与调试快捷键。不加该参数时默认右键菜单禁用、日志默认关闭。详见 [调试方法](debugging)。

```shell
ayiyoyoyo --appchip my_appchip --debug
```

### --http-port

指定本地 HTTP 服务监听的端口。**只对本地服务器模式有用**（`url` 既不是 `http(s)://` 也不是 `file://`）；
远程站点模式和文件模式不启动本地服务，这个参数对它们没有影响。

```shell
ayiyoyoyo --appchip my_appchip --http-port 18099
```

优先级：

```
appchip.json 的 port 字段  >  --http-port  >  随机端口
```

也就是说小应用自己指定了 `port` 时，命令行这个参数会被忽略。

::: tip 固定端口才有固定的 origin
本地服务器模式下端口决定页面来源（origin）。想在小应用里用 `localStorage` 这类浏览器存储，
必须让端口固定（`appchip.json` 的 `port` 或 `--http-port`），否则每次启动数据都失效。
详见 [运行模式](run-modes)。
:::

### --help

显示帮助信息。

```shell
ayiyoyoyo --help
```
