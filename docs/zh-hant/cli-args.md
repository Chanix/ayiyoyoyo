---
layout: doc
---

# 命令列參數 {#cli-args}

ayiyoyoyo 支援透過命令列參數傳遞參數，控制行為。

## 參數一覽

| 參數                 | 說明                                                    |
|:---------------------|:--------------------------------------------------------|
| `--appchip <id>`     | 指定要執行的小應用，預設為 `__default__`（小應用管理員）  |
| `--http-port <port>` | 本地 HTTP 服務監聽的端口（1-65535），若未指定則隨機分配   |
| `--params <text>`   | 本次啟動的附加參數，原樣傳給基座（空格分隔）             |
| `--debug`            | 除錯模式：顯示日誌、自動開啟 DevTools、啟用預設右鍵選單  |
| `--help`             | 顯示說明資訊                                            |

參數統一寫成 `--名字 值` 的形式（空格分隔，不是 `=`）。

## 參數詳解

### --appchip

指定啟動時運行的小應用。

```shell
ayiyoyoyo --appchip my_appchip
```

### --params

附加給本次啟動的參數（空格分隔），基座原樣接收；`appchip.run` / `appchip.runWait` 啟動其他小應用時也會把 `params` 原樣傳過來。

```shell
ayiyoyoyo --appchip my_appchip --params "foo bar"
```

### --debug

以除錯模式啟動：在終端/主控台輸出執行日誌、自動開啟 DevTools、啟用預設右鍵選單與除錯快捷鍵。不加此參數時預設右鍵選單停用、日誌預設關閉。詳見 [除錯方法](debugging)。

```shell
ayiyoyoyo --appchip my_appchip --debug
```

### --http-port

指定本地 HTTP 服務監聽的端口。**只對本地伺服器模式有用**（`url` 既不是 `http(s)://` 也不是 `file://`）；
遠端站點模式和檔案模式不啟動本地服務，這個參數對它們沒有影響。

```shell
ayiyoyoyo --appchip my_appchip --http-port 18099
```

優先順序：

```
appchip.json 的 port 字段  >  --http-port  >  随机端口
```

也就是說小應用自行指定了 `port` 時，命令列這個參數會被忽略。

::: tip 只有固定端口才有固定的 origin
在本地伺服器模式下，端口決定頁面來源（origin）。想在小應用裡使用 `localStorage` 這類瀏覽器儲存，
必須讓端口固定（`appchip.json` 的 `port` 或 `--http-port`），否則每次啟動數據都失效。
詳見 [運行模式](run-modes)。
:::

### --help

顯示協助資訊。

```shell
ayiyoyoyo --help
```

