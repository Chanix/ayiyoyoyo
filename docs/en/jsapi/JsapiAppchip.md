---
layout: doc
---

# ayiyoyoyo.api.appchip <Badge type="tip" text="Since 26.11.11.1" />

Manage mini-applications, including running, installing, uninstalling, packaging, etc.

::: warning Warning
This module is intended exclusively for ayiyoyoyo; do not use it unless necessary.
:::

## checkUpdate(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#checkUpdate}

Check whether a specified mini-app has a new version (only check, no download or installation).

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Checks whether the process has completed (false if there are network or format errors). |
| appchip_id | string \| null | Mini-app identifier. |
| current | string \| null | Local version. |
| latest | string \| null | Version on the update source. |
| has_update | boolean | Can it be upgraded? |
| source | string \| null | Update the source domain name for display on the interface. |
| msg | string | Description text. |

```javascript
const r = await __A.appchip.checkUpdate('calc');
if (r.has_update) {
    // r.current -> r.latest，来源 r.source
}
```

## createBlank(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createBlank}

Create a new mini-app (starting from a blank skeleton).

| Parameters | Type | Description |
|:---|:---|:---|
| config | object | Mini-app configuration; must include id and name. |

| Return value | Description |
|:---|:---|
| object | Creation result, containing ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createBlank({
    id: 'my-app',
    name: '我的应用',
    win_width: 1024,
    win_height: 768,
});
```

## createLocalhost(config, src_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#createLocalhost}

Create a new mini-app (wrap a local website).

Copy the specified local website directory as a whole into the webroot/ of the new mini-app, with the entry point fixed to index.html.

| Parameters | Type | Description |
|:---|:---|:---|
| config | object | Mini-app configuration; see the fields below @example. |
| src_dir | string | The full path to the local website directory. |

| Return value | Description |
|:---|:---|
| object | Creation result, containing ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createLocalhost({ name: '我的应用' }, 'path');
```

## createRemote(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createRemote}

Create a new mini-app (wrap a remote website).

| Parameters | Type | Description |
|:---|:---|:---|
| config | object | Mini-app configuration; see the fields below @example. |

| Return value | Description |
|:---|:---|
| object | Creation result, containing ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createRemote({
    name: '我的应用',
    url: 'https://example.com',
    win_width: 1280,
    win_height: 800,
});
```

## exist(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#exist}

Determine whether the specified mini-app is already installed.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | Mini-app identifier |

| Return value | Description |
|:---|:---|
| boolean | Whether the mini-app exists. |

```javascript
await __A.appchip.exist('default');
```

## getDirAppchip(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirAppchip}

Obtain the program directory of the specified mini-app.

::: info Note
Only concatenate paths according to specifications; do not check whether the specified mini-app actually exists.
Built-in mini-apps have no disk directory; return None.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| string \| null | Absolute path to the mini-app directory; built-in mini-apps return null. |

```javascript
const dir = await __A.appchip.getDirAppchip('default');
const currentDir = await __A.appchip.getDirAppchip(); // 默认为当前小应用
```

## getDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirData}

Obtain the data directory for a specified mini-app.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| string | Absolute path to the mini-app data directory. |

```javascript
await __A.appchip.getDirData();
await __A.appchip.getDirData('default');
```

## getDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirWebview}

Obtain the browser control data directory for a specified mini-app.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| string | Absolute path to the browser control data directory for a mini-app. |

```javascript
await __A.appchip.getDirWebview();
await __A.appchip.getDirWebview('default');
```

## inspectWebsite(url) <Badge type="tip" text="Since 26.12.26.1" /> {#inspectWebsite}

Detect candidate titles, descriptions, and icons for a remote website (read-only, no file writes).

Only scrape static HTML/icons; do not execute page JS; requests and redirects will pass public address validation,
limit timeout and response size. Detection failure does not throw an exception; the return value has ok set to false; the caller
can still use suggested_name and suggested_id to continue creation.

| Parameters | Type | Description |
|:---|:---|:---|
| url | string | The website address to be scanned must start with http:// or https://. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
|  |  | site_name, icons, suggested_name, suggested_id, warnings, msg; |
|  |  | Each icon entry contains url, source, sizes, preview_png (data URL of a 64px PNG). |

```javascript
const info = await __A.appchip.inspectWebsite('https://example.com');
if (info.ok) {
    console.log(info.suggested_name, info.icons[0]?.url);
}
```

## installFromUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromUrl}

Install the mini-app from the specified URL (overwrite installation). The link can be a direct zip link or an update manifest update.json.

::: info Note
- Automatically recognize link content: when the downloaded content is a valid update manifest (containing version / url / sha256),
Process according to the manifest workflow—download the zip pointed to by the url in the manifest, verify sha256 (and size, if provided in the manifest),
and check that the version in appchip.json inside the package matches that in the manifest; otherwise install using the direct zip link.
- The update manifest address is \`update\_url\` in appchip.json: the same link can be used for initial installation,
or for "checking updates".
- This is an explicit installation action: when already installed, overwrite reinstall or reload to an old version is allowed (checkUpdate only upgrades, never downgrades).
- Only the program directory is replaced; the mini-app's data directory and webview data directory are preserved; if any step fails, the existing program directory is not modified.
- If a direct link to the GitHub address fails, it will automatically attempt an accelerated node retry.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| url | string | The download URL for the zip file, or the address for update.json (update manifest). |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| version | string \| null | Actual installed version (from appchip.json inside the package). |
| previous | string \| null | Version already installed before installation; null for first installation. |

```javascript
// zip 直链
const r1 = await __A.appchip.installFromUrl('https://example.com/myapp-1.0.1.zip');
// 更新清单链接（与 appchip.json 的 update_url 相同）：首次安装 / 重装 / 降级
const r2 = await __A.appchip.installFromUrl('https://example.com/appchip/myapp/update.json');
```

## installFromZip(zip_file) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromZip}

Install mini-app from zip file (overwrite installation).

| Parameters | Type | Description |
|:---|:---|:---|
| zip_file | string | Path to the zip file. |

| Return value | Description |
|:---|:---|
| object | Installation result, including ok / id / msg. |

```javascript
const res = await __A.appchip.installFromZip('C:/downloads/myapp.zip');
```

## installUpdate(appchip_id, expect_version) <Badge type="tip" text="Since 26.12.12.1" /> {#installUpdate}

Download and install a new version of the specified mini-app (overwrite program directory, keep data directory).

::: info Note
The entire process is completed in a temporary directory; if any step fails, the existing program directory is not modified:
Take update.json → download zip → verify sha256 / size → verify id and version inside the package
→ Overwrite installation (move old directory, roll back on failure).
:::

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |
| expect_version | string | (Optional) The target version confirmed by the user. Passed in with the update source |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | to determine if installation was successful. |
| appchip_id | string \| null | Mini-app identifier. |
| previous | string \| null | The version prior to upgrade. |
| version | string \| null | The actual installed version. |
| msg | string | Description text. |

```javascript
const r = await __A.appchip.installUpdate('calc', '26.12.12.2');
```

## isKitAvailable() <Badge type="tip" text="Since 26.11.11.1" /> {#isKitAvailable}

To determine whether a DEBUG version (Kit) executable file exists in the same directory.

| Return value | Description |
|:---|:---|
| boolean | Whether the Kit version is available. |

```javascript
const ok = await __A.appchip.isKitAvailable();
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

To retrieve a list of all installed mini-apps (excluding mini-apps starting with '\_').

| Return value | Description |
|:---|:---|
| array | A list of objects sorted in ascending order by mini-app ID. |

```javascript
// 获取所有已安装的小应用列表（包括默认小应用）
const all_appchips = await __A.appchip.list();
```

## pack(appchip_id, out_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#pack}

To package the installed mini-apps into a distributable zip file.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | Mini-app identifier. |
| out_dir | string | Full path to the output directory. |

| Return value | Description |
|:---|:---|
| object | Packaging result, including ok / id / msg / path / size / overwritten. |

```javascript
const res = await __A.appchip.pack('myapp', 'C:/out');
```

## resetDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirData}

Clear the contents of the specified mini-app's data directory, preserving the directory itself.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| object | Result, including ok / id / msg. |

```javascript
const res = await __A.appchip.resetData('myapp');
```

## resetDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirWebview}

Clear the contents of the specified mini-app's browser data directory, preserving the directory itself.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| object | Result, including ok / id / msg. |

```javascript
const res = await __A.appchip.resetWebview('myapp');
```

## run(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#run}

Run the specified mini-app as a standalone process (without waiting for it to finish).

Select production or DEBUG version (Kit) executable based on in_debug_mode:
- in_debug_mode=True → Launch the xxxKit version from the same directory;
- in_debug_mode=False → Launch the current executable (production version);
- in_debug_mode=None → Use ayiyoyoyo.is_debug (default behavior).

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |
| params | string | (Optional) Additional command-line parameters, parsed according to shell rules. Default is "". |
| in_debug_mode | boolean | (Optional) Whether to run in DEBUG mode. |

| Return value | Description |
|:---|:---|
| number | PID of the new process running the mini-app. |

```javascript
const pid = await __A.appchip.run('myapp');
const pid2 = await __A.appchip.run('myapp', '--verbose', false);
const pid3 = await __A.appchip.run('myapp', '', true);
```

## runWait(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#runWait}

Run the specified mini-app and wait for it to complete execution, returning the execution result.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |
| params | string | (Optional) Additional command-line parameters, parsed according to shell rules. Default is "". |
| in_debug_mode | boolean | (Optional) Whether to run in DEBUG mode. |

| Return value | Description |
|:---|:---|
| object | Execution result, including retcode / stdout / stderr. |

```javascript
const result = await __A.appchip.runWait('default');
console.log(result.retcode, result.stdout, result.stderr);
```

## setTags(appchip_id, tags) <Badge type="tip" text="Since 26.12.27" /> {#setTags}

Set the tags of the mini-app and write back to appchip.json.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | Mini-app identifier |
| tags | array | List of tags; automatically stripped of spaces and duplicates; up to 16 items, each no more than 12 characters |

| Return value | Description |
|:---|:---|
| object | Result of the setting, including ok / id / tags / msg |

```javascript
await __A.appchip.setTags('myapp', ['AI', '阅读']);
```

## uninstall(appchip_id, purge) <Badge type="tip" text="Since 26.11.11.1" /> {#uninstall}

Uninstall the specified mini-app.

- When purge is True, delete the mini-app's package, data directory, and Webview data directory;
- When purge is False, only delete the package, keeping the data.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | Mini-app identifier. |
| purge | boolean | (Optional) Whether to completely delete all related data. Default is false. |

| Return value | Description |
|:---|:---|
| object | Uninstall result, including ok / id / msg. |

```javascript
await __A.appchip.uninstall('myapp');
await __A.appchip.uninstall('myapp', true);
```

