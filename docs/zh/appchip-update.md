---
layout: doc
---

# 发布与升级 {#appchip-update}

小应用开发、打包完成后，需要把它交给用户，并在以后发布新版本。本文说明 ayiyoyoyo 的小应用分发与升级协议：配置更新源、生成更新清单、托管文件，以及用户侧如何安装和升级。

> 一句话：**一个 `update.json` 链接，既是升级源，也是安装链接。**

## 整体流程

1. 在 `appchip.json` 里写明版本号 `version` 和更新地址 `update_url`；
2. 打包得到 zip；
3. 生成更新清单 `update.json`（版本、zip 地址、sha256、大小）；
4. 把 zip 和 `update.json` 上传到任意支持 http/https 访问的地方；
5. 把 `update_url` 发给用户——用户首次可以用它「从链接安装」；装好之后右键「检查更新」即可升级到后续版本。

## 1. 在 appchip.json 中声明版本与更新源

字段说明见[小应用简介 - appchip.json](/zh/what-is-appchip#appchip-json)。与发布、升级相关的是这两个字段：

```json
{
  "id": "myapp",
  "version": "1.0.1",
  "update_url": "https://example.com/appchip/myapp/update.json"
}
```

| 字段 | 说明 |
|---|---|
| `version` | 版本号，只能是**数字和点**（如 `1.0.1`、`26.12.12.2`），默认 `0.0.0.1`；预发布请用第四段数字（如 `1.0.0.1`），不要写 `-beta`、`v1.0` 这类后缀或前缀 |
| `update_url` | 更新清单 `update.json` 的地址，只支持 `http` / `https`；建议使用长期不变（固定）的地址 |

- 不写 `update_url` = 该小应用不提供更新，管理器右键菜单里不会出现「检查更新」；
- 升级只能升不能降：清单里的版本号必须高于本地版本，才算有更新；
- 每次发版，`appchip.json` 里的 `version` 必须与 `update.json` 里声明的 `version` 一致（协议会校验）；
- 修改 `update_url` 后需要重新打包发布，用户安装新版后才会改用新地址。

## 2. 打包

按[打包分发](/zh/packaging)里的方式打包（DevKit 的「打包小应用」或 `__A.appchip.pack`）。zip 文件名建议带上版本号（如 `myapp-1.0.1.zip`），并且**这份 zip 就是最终上传的那一个文件**。

::: warning
`update.json` 里的 `sha256` 是对最终上传的 zip 文件计算的。zip 内记录了文件时间戳，同一目录重新打包会得到不同字节、哈希就对不上。不要在算出哈希或上传之后再重新打包。
:::

## 3. 生成更新清单 update.json

```json
{
  "version": "1.0.1",
  "url": "myapp-1.0.1.zip",
  "sha256": "d1c4bb39cb369ba4103f2c6e2306700316d41495a9f0068556a02979e05638f6",
  "size": 324
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `version` | 是 | 新版本号，必须匹配 `^\d+(\.\d+)*$`（数字和点），否则整份清单作废 |
| `url` | 是 | zip 的下载地址，`http` / `https`；**支持相对地址**（相对 `update.json` 自身地址解析），也可以写其他主机上的绝对地址（如 CDN） |
| `sha256` | 是 | zip 文件的 SHA-256，64 位十六进制；缺失或格式不对直接拒绝更新 |
| `size` | 否 | zip 的字节数；有则校验，不匹配即中止 |

清单里其他不认识的字段会被客户端忽略。

生成方式二选一：

- **使用基座仓库提供的工具**（推荐）：在 ayiyoyoyo-core 仓库根目录执行

  ```
  python tools/make_update_json.py myapp-1.0.1.zip --version 1.0.1
  ```

  脚本会读取你手上这个 zip 计算 `sha256` / `size`，并在 `update.json` 里把 `url` 写成 zip 的文件名（相对地址，适合 zip 与 `update.json` 放在同一目录）。zip 在其他地址时加 `--url https://...`。它还会自检包内清单能否解析、包内 `version` 是否等于 `--version`、有没有 `id`。
- **自己生成**：按上表填写即可，`sha256` 用 `sha256sum myapp-1.0.1.zip`（Linux）或 `certutil -hashfile myapp-1.0.1.zip SHA256`（Windows）计算。

## 4. 托管

任何能通过 http/https 访问的静态托管都可以：自己的服务器、对象存储、GitHub Release 资产等。注意这几点：

- `update.json` 要**短缓存**（`Cache-Control: no-cache` 或 `max-age=60`），否则服务器或 CDN 缓存住旧清单，用户会一直检查不到新版本；
- zip 文件名带版本号（如 `myapp-1.0.1.zip`），同一个 URL 不要替换成不同内容——内容变了就换文件名；
- 清单里的 zip `url` 可以指向其他主机（例如把 zip 放 CDN 或对象存储），客户端会按 `update.json` 解析；
- 建议全站使用 HTTPS：`sha256` 只防传输损坏与混版本，防不了能同时篡改清单和 zip 的中间人。

## 5. 用户侧：安装与检查更新

### 首次安装（从链接安装）

1. 打开「小应用管理器」→「＋ 添加」→「安装小应用…」；
2. 在「从链接安装」输入框粘贴 `update_url`（`update.json` 的地址）或 zip 直链；
3. 点「安装」。基座会读取清单、按 `sha256` / `size` 校验下载的 zip 后安装；安装完成后小应用的清单里已带有 `update_url`，之后即可检查更新。

### 升级（检查更新）

1. 在「小应用管理器」里右键小应用 →「检查更新」；
2. 有新版本时，确认框会显示版本号和来源域名，确认后下载、校验并替换程序文件；
3. 重新打开小应用生效（开着的窗口保持旧内容）。

### 安装与升级的行为约定

- 两种方式都只替换程序目录，用户数据目录 `appdata/data/<id>/` 与浏览器数据目录 `appdata/wvdata/<id>/` 保留不动；
- 下载、哈希校验、解压、包内清单校验任何一步失败，现有程序目录一个字节都不改；
- 检查更新只升不降；「从链接安装」是显式安装动作，允许重装或装回旧版本；
- 失败时会给出错误提示，不影响已安装的小应用；
- 用户在管理器里编辑的标签写回 `appchip.json`；升级会替换清单文件，以新包里的 `tags` 为准。长期分发的标签请写进小应用源码的 `appchip.json`。

## 6. 协议硬规则

- 版本号只能是数字和点；`1.1.0-beta`、`v1.1`、`1.1.0+2` 一律非法；
- 检查更新时只升不降：清单版本 ≤ 本地版本视为「已是最新」；
- `sha256` 必填（64 位十六进制），`size` 若有必须匹配；
- zip 内必须有 `appchip.json`（在根目录或一层子目录里）：其 `id` 必须等于实际安装的小应用 id，其 `version` 必须等于 `update.json` 声明的 `version`；
- 只接受 zip 包，不接受目录；
- 以 `ayiyoyoyo` 或 `_` 开头的 id 为保留用途，不能使用。

## 7. 常见问题

**改了 update.json，用户检查更新还是旧版本？**
先检查托管侧缓存：`update.json` 需要短缓存；客户端每次都会重新请求清单，但服务器或 CDN 缓存住旧清单就会“静默失败”。

**可以先传 zip 再更新 update.json 吗？**
建议先上传 zip、再更新 `update.json`，避免用户拿到清单时 zip 还没就位（404）。

**可以直接给目录或网页地址吗？**
不行，协议只接受 zip 包。

**相关 API**

- [`__A.appchip`](/zh/jsapi/JsapiAppchip)：`pack`、`checkUpdate`、`installUpdate`、`installFromUrl`
