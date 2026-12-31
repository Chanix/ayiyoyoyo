---
layout: doc
---

# ayiyoyoyo.api.appchip <Badge type="tip" text="Since 26.11.11.1" />

管理小应用，包括运行、安装、卸载、打包等。

::: warning 警告
本模块仅供 ayiyoyoyo 专用，如非必要请不要使用。
:::

## checkUpdate(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#checkUpdate}

检查指定小应用是否有新版本（只检查，不下载、不安装）。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 检查流程是否走完（网络或格式错误时为 false）。 |
| appchip_id | string \| null | 小应用标识。 |
| current | string \| null | 本地版本。 |
| latest | string \| null | 更新源上的版本。 |
| has_update | boolean | 是否可以升级。 |
| source | string \| null | 更新源域名，供界面显示。 |
| msg | string | 说明文字。 |

```javascript
const r = await __A.appchip.checkUpdate('calc');
if (r.has_update) {
    // r.current -> r.latest，来源 r.source
}
```

## createBlank(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createBlank}

创建新的小应用（从空白骨架开始）。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| config | object | 小应用配置，必须包含 id 和 name。 |

| 返回值 | 说明 |
|:---|:---|
| object | 创建结果，包含 ok / id / msg / path / icon。 |

```javascript
const res = await __A.appchip.createBlank({
    id: 'my-app',
    name: '我的应用',
    win_width: 1024,
    win_height: 768,
});
```

## createLocalhost(config, src_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#createLocalhost}

创建新的小应用（包装本地网站）。

将指定的本地网站目录整体复制到新小应用的 webroot/ 下，入口固定为 index.html。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| config | object | 小应用配置，字段见下方 @example。 |
| src_dir | string | 本地网站目录的完整路径。 |

| 返回值 | 说明 |
|:---|:---|
| object | 创建结果，包含 ok / id / msg / path / icon。 |

```javascript
const res = await __A.appchip.createLocalhost({ name: '我的应用' }, 'path');
```

## createRemote(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createRemote}

创建新的小应用（包装远程网站）。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| config | object | 小应用配置，字段见下方 @example。 |

| 返回值 | 说明 |
|:---|:---|
| object | 创建结果，包含 ok / id / msg / path / icon。 |

```javascript
const res = await __A.appchip.createRemote({
    name: '我的应用',
    url: 'https://example.com',
    win_width: 1280,
    win_height: 800,
});
```

## exist(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#exist}

判断指定小应用是否已安装。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | 小应用标识 |

| 返回值 | 说明 |
|:---|:---|
| boolean | 小应用是否存在。 |

```javascript
await __A.appchip.exist('default');
```

## getDirAppchip(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirAppchip}

获取指定小应用的程序目录。

::: info 注意
仅按规范拼接路径，不检查指定小应用是否真实存在。
内置小应用无磁盘目录，返回 None。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |

| 返回值 | 说明 |
|:---|:---|
| string \| null | 小应用程序目录的绝对路径；内置小应用返回 null。 |

```javascript
const dir = await __A.appchip.getDirAppchip('default');
const currentDir = await __A.appchip.getDirAppchip(); // 默认为当前小应用
```

## getDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirData}

获取指定小应用的数据目录。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |

| 返回值 | 说明 |
|:---|:---|
| string | 小应用数据目录的绝对路径。 |

```javascript
await __A.appchip.getDirData();
await __A.appchip.getDirData('default');
```

## getDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirWebview}

获取指定小应用的浏览器控件数据目录。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |

| 返回值 | 说明 |
|:---|:---|
| string | 小应用浏览器控件数据目录的绝对路径。 |

```javascript
await __A.appchip.getDirWebview();
await __A.appchip.getDirWebview('default');
```

## inspectWebsite(url) <Badge type="tip" text="Since 26.12.26.1" /> {#inspectWebsite}

探测远程网站的标题、描述与图标候选（只读，不写文件）。

只抓取静态 HTML/图标，不执行页面 JS；请求与重定向会经过公网地址校验，
限制超时与响应大小。探测失败不会抛异常，返回值里 ok 为 false；调用方
仍可用 suggested\_name 与 suggested\_id 继续创建。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| url | string | 要探测的网站地址，必须以 http:// 或 https:// 开头。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
|  |  | site_name、icons、suggested_name、suggested_id、warnings、msg； |
|  |  | icons 每项包含 url、source、sizes、preview_png（64px PNG 的 data URL）。 |

```javascript
const info = await __A.appchip.inspectWebsite('https://example.com');
if (info.ok) {
    console.log(info.suggested_name, info.icons[0]?.url);
}
```

## installFromUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromUrl}

从指定网址安装小应用（覆盖安装）。链接可以是 zip 直链，也可以是更新清单 update.json。

::: info 注意
- 自动识别链接内容：下载到的内容是合法更新清单（含 version / url / sha256）时，
  按清单流程处理——下载清单里 url 指向的 zip，校验 sha256（以及 size，若清单提供），
  并核对包内 appchip.json 的 version 与清单一致；否则按 zip 直链安装。
- 更新清单地址就是 appchip.json 的 \`update\_url\`：同一个链接既可用于首次安装，
  也可用于「检查更新」。
- 这是显式的安装动作：已安装时允许覆盖重装或装回旧版本（checkUpdate 才只升不降）。
- 只替换程序目录，小应用的数据目录与 webview 数据目录保留；任何一步失败都不动现有程序目录。
- GitHub 地址直连失败时会自动尝试加速节点重试。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| url | string | zip 文件的下载地址，或 update.json（更新清单）的地址。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| version | string \| null | 实际安装的版本（包内 appchip.json 的 version）。 |
| previous | string \| null | 安装前已安装的版本；首次安装为 null。 |

```javascript
// zip 直链
const r1 = await __A.appchip.installFromUrl('https://example.com/myapp-1.0.1.zip');
// 更新清单链接（与 appchip.json 的 update_url 相同）：首次安装 / 重装 / 降级
const r2 = await __A.appchip.installFromUrl('https://example.com/appchip/myapp/update.json');
```

## installFromZip(zip_file) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromZip}

从 zip 文件安装小应用（覆盖安装）。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| zip_file | string | zip 文件路径。 |

| 返回值 | 说明 |
|:---|:---|
| object | 安装结果，包含 ok / id / msg。 |

```javascript
const res = await __A.appchip.installFromZip('C:/downloads/myapp.zip');
```

## installUpdate(appchip_id, expect_version) <Badge type="tip" text="Since 26.12.12.1" /> {#installUpdate}

下载并安装指定小应用的新版本（覆盖程序目录，保留数据目录）。

::: info 注意
全过程在临时目录完成，任何一步失败都不动现有程序目录：
取 update.json → 下载 zip → 校验 sha256 / 大小 → 校验包内 id 与版本
→ 覆盖安装（旧目录挪开、失败回滚）。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |
| expect_version | string | (可选) 用户确认过的目标版本。传入时会与更新源 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否安装成功。 |
| appchip_id | string \| null | 小应用标识。 |
| previous | string \| null | 升级前的版本。 |
| version | string \| null | 实际安装的版本。 |
| msg | string | 说明文字。 |

```javascript
const r = await __A.appchip.installUpdate('calc', '26.12.12.2');
```

## isKitAvailable() <Badge type="tip" text="Since 26.11.11.1" /> {#isKitAvailable}

判断同目录下是否存在 DEBUG 版（Kit）执行文件。

| 返回值 | 说明 |
|:---|:---|
| boolean | Kit 版是否可用。 |

```javascript
const ok = await __A.appchip.isKitAvailable();
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

获取所有已安装的小应用列表（不包含以 '\_' 开头的小应用）。

| 返回值 | 说明 |
|:---|:---|
| array | 按小应用 ID 升序排列的对象列表。 |

```javascript
// 获取所有已安装的小应用列表（包括默认小应用）
const all_appchips = await __A.appchip.list();
```

## pack(appchip_id, out_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#pack}

将已安装的小应用打包为可分发的 zip。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | 小应用标识。 |
| out_dir | string | 输出目录的完整路径。 |

| 返回值 | 说明 |
|:---|:---|
| object | 打包结果，包含 ok / id / msg / path / size / overwritten。 |

```javascript
const res = await __A.appchip.pack('myapp', 'C:/out');
```

## resetDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirData}

清空指定小应用的数据目录内容，保留目录本身。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |

| 返回值 | 说明 |
|:---|:---|
| object | 结果，包含 ok / id / msg。 |

```javascript
const res = await __A.appchip.resetData('myapp');
```

## resetDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirWebview}

清空指定小应用的浏览器数据目录内容，保留目录本身。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |

| 返回值 | 说明 |
|:---|:---|
| object | 结果，包含 ok / id / msg。 |

```javascript
const res = await __A.appchip.resetWebview('myapp');
```

## run(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#run}

以独立进程运行指定小应用（不等待其结束）。

根据 in\_debug\_mode 选择生产版或 DEBUG 版（Kit）执行文件：
- in\_debug\_mode=True  → 启动同目录的 xxxKit 版本；
- in\_debug\_mode=False → 启动当前执行文件（生产版）；
- in\_debug\_mode=None  → 取 ayiyoyoyo.is\_debug（默认行为）。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |
| params | string | (可选) 附加命令行参数，按 shell 规则解析。默认为 ""。 |
| in_debug_mode | boolean | (可选) 是否以 DEBUG 模式运行。 |

| 返回值 | 说明 |
|:---|:---|
| number | 新运行小应用的进程号（PID）。 |

```javascript
const pid = await __A.appchip.run('myapp');
const pid2 = await __A.appchip.run('myapp', '--verbose', false);
const pid3 = await __A.appchip.run('myapp', '', true);
```

## runWait(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#runWait}

运行指定小应用并等待其执行完毕，返回运行结果。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | (可选) 小应用标识。默认为 null（即当前小应用）。 |
| params | string | (可选) 附加命令行参数，按 shell 规则解析。默认为 ""。 |
| in_debug_mode | boolean | (可选) 是否以 DEBUG 模式运行。 |

| 返回值 | 说明 |
|:---|:---|
| object | 执行结果，包含 retcode / stdout / stderr。 |

```javascript
const result = await __A.appchip.runWait('default');
console.log(result.retcode, result.stdout, result.stderr);
```

## setTags(appchip_id, tags) <Badge type="tip" text="Since 26.12.27" /> {#setTags}

设置小应用的标签并写回 appchip.json。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | 小应用标识 |
| tags | array | 标签列表；自动去空格、去重；最多 16 个，每个不超过 12 个字 |

| 返回值 | 说明 |
|:---|:---|
| object | 设置结果，包含 ok / id / tags / msg |

```javascript
await __A.appchip.setTags('myapp', ['AI', '阅读']);
```

## uninstall(appchip_id, purge) <Badge type="tip" text="Since 26.11.11.1" /> {#uninstall}

卸载指定小应用。

- 当 purge 为 True 时，删除小应用的程序包、数据目录与 Webview 数据目录；
- 当 purge 为 False 时，仅删除程序包，保留数据。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| appchip_id | string | 小应用标识。 |
| purge | boolean | (可选) 是否彻底删除所有相关数据。默认为 false。 |

| 返回值 | 说明 |
|:---|:---|
| object | 卸载结果，包含 ok / id / msg。 |

```javascript
await __A.appchip.uninstall('myapp');
await __A.appchip.uninstall('myapp', true);
```
