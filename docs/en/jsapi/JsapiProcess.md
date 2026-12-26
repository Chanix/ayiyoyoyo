---
layout: doc
---

# ayiyoyoyo.api.process <Badge type="tip" text="Since 26.11.11.1" />

Process management and operations.

Provides the ability to run external programs, query, and control system processes.

::: info Note
Interfaces involving process termination (kill / terminate / suspend) are destructive.
The caller must verify the target process themselves. All methods return a unified structure; on failure,
they return ok=False instead of throwing an exception.
:::
::: danger Danger
Through this module, any process can be terminated (within user permissions); use at your own risk.
:::

## execute(bin_name, params) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

Run the specified executable (without waiting), returning the process ID.

::: info Note
When bin\_name is the command name (not an absolute path), it must be in PATH;
Built-in commands like cmd (e.g., dir, echo) must be called via \`cmd /c\` yourself.
params are parsed according to POSIX shell rules; Windows paths containing spaces must be quoted yourself.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| bin_name | string | Path to the executable file or command name. |
| params | string \| array | (Optional) Additional command-line parameters. Strings are parsed according to shell rules |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| pid | number \| null | Process ID |
| msg | string | Result description |

```javascript
const res = await __A.process.execute('notepad.exe');
if (res.ok) console.log('pid:', res.pid);
```

## executeWait(bin_name, params, timeout) <Badge type="tip" text="Since 26.11.11.1" /> {#executeWait}

Run the specified executable and wait for it to finish, then return the execution result.

::: info Note
When bin\_name is the command name (not an absolute path), it must be in PATH;
Built-in commands like cmd (e.g., dir, echo) must be called via \`cmd /c\` yourself.
params String parsed according to shell rules (backslash on Windows is preserved as a literal path; spaces require quotation marks),
You can also pass a string array directly (no splitting; recommended).
Output is automatically decoded using the local encoding/UTF-8 (utf-8 is no longer hardcoded).
If the timeout is exceeded, the child process is killed and ok=false is returned (msg starts with 'Timeout').
:::

| Parameters | Type | Description |
|:---|:---|:---|
| bin_name | string | Path to the executable file or command name. |
| params | string \| array | (Optional) Additional command-line arguments. Default is "". |
| timeout | number | (Optional) Wait timeout (seconds). null by default means wait indefinitely. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether execution was successful (does not imply exit code 0) |
| retcode | number \| null | Process return code |
| stdout | string | Standard output |
| stderr | string | Standard error |
| msg | string | Result description |

```javascript
const res = await __A.process.executeWait('python', '--version');
console.log(res.retcode, res.stdout, res.stderr);
const res2 = await __A.process.executeWait('git', ['status', '-s'], 10);
```

## exists(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

Check whether the specified process exists.

| Parameters | Type | Description |
|:---|:---|:---|
| pid | number | Process ID. |

| Return value | Description |
|:---|:---|
| boolean | Whether the process exists. |

```javascript
const alive = await __A.process.exists(1234);
```

## getInformation(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#getInformation}

Obtain detailed information about the specified process.

::: info Note
info is the result of psutil.Process.as\_dict(), field names are as per the psutil documentation, which may vary across versions.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| pid | number | Process ID. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| info | object \| null | Process information dictionary (psutil's as\_dict result) |
| msg | string | Result description |

```javascript
const res = await __A.process.getInformation(1234);
if (res.ok) console.log(res.info.name, res.info.cpu_percent);
```

## kill(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#kill}

Force termination of the specified process.

::: info Note
In UNIX, send SIGKILL; in Windows, use TerminateProcess.
:::
::: danger Danger
The process is terminated immediately without a chance to save data.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| pid | number | Process ID. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
const res = await __A.process.kill(1234);
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

Obtain a list of all current process PIDs.

| Return value | Description |
|:---|:---|
| array | List of process IDs. |

```javascript
const pids = await __A.process.list();
```

## resume(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#resume}

Resume the specified process.

::: info Note
Send SIGCONT on UNIX; resume all threads on Windows.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| pid | number | Process ID. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
const res = await __A.process.resume(1234);
```

## sendSignal(pid, signal) <Badge type="tip" text="Since 26.11.11.1" /> {#sendSignal}

Send a signal to the specified process.

::: info Note
Equivalent to os.kill(pid, sig) on UNIX;
On Windows, only SIGTERM, CTRL\_C\_EVENT, and CTRL\_BREAK\_EVENT are supported,
where SIGTERM is treated as an alias for kill().
:::

| Parameters | Type | Description |
|:---|:---|:---|
| pid | number | Process ID. |
| signal | number | Signal value (see signal module constants). |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
const res = await __A.process.sendSignal(1234, 15);  // SIGTERM
```

## suspend(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#suspend}

Suspend the specified process.

::: info Note
Send SIGSTOP on UNIX; suspend all threads on Windows.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| pid | number | Process ID. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
const res = await __A.process.suspend(1234);
```

## terminate(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#terminate}

Terminate the specified process.

::: info Note
Send SIGTERM on UNIX; equivalent to kill() on Windows.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| pid | number | Process ID. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
const res = await __A.process.terminate(1234);
```

