---
layout: doc
---

# ayiyoyoyo.api.python <Badge type="tip" text="Since 26.11.11.1" />

Python support

Provide the frontend JS with the ability to execute Python source code/files.

Constraints and limitations:
- Environments between scripts are isolated from each other; a new namespace is created each time execution runs;
- The base does not actively inject host objects (the namespace contains only \_\_name\_\_ / \_\_file\_\_ / \_\_builtins\_\_),
However, \_\_builtins\_\_ is complete, and scripts can still import host modules; the source must be trusted by the script itself;
- Scripts can freely import any installed PyPI package;
- No execution timeout: a dead loop in a script will keep this call from returning (it does not block the base's main thread);
- Concurrent calls are executed serially on the base side—stdout redirection is process-level global; parallelism would cause serialization;
- Results are returned to JS via \_\_result\_\_ as a convention.

Return structure (all methods are consistent):
\`\`\`
{'ok': True,  'result': <\_\_result\_\_>, 'error': '', 'traceback': '', 'stdout': '...'}
{'ok': False, 'result': None, 'error': '...', 'traceback': '...', 'stdout': '...'}
\`\`\`

::: info Note
\_\_result\_\_ undergoes Python → JavaScript conversion and only supports certain types:
|   Python   | JavaScript     |
|:------:|:-------|
| bool | boolean |
| int / float | number |
| str | string |
| list / tuple | Array |
| dict | Object |
:::
::: danger Danger
By using this module, you can access Python's powerful capabilities; use at your own risk.
:::

## exec(pysrc) <Badge type="tip" text="Since 26.11.11.1" /> {#exec}

Execute a piece of Python source code and return structured results.

| Parameters | Type | Description |
|:---|:---|:---|
| pysrc | string | Python source code |

| Return value | Description |
|:---|:---|
| dict[str, any] | Refer to the above \_\_return structure\_\_ |

```javascript
await __A.python.exec("__result__ = 12345");
```

## execFile(py_filepath) <Badge type="tip" text="Since 26.11.11.1" /> {#execFile}

Execute the specified python file.

::: info Note
Relative paths are resolved based on the current working directory of the process (appdata); it is recommended to pass an absolute path.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| py_filepath | string | Path to the python file |

| Return value | Description |
|:---|:---|
| dict[str, any] | Refer to the above \_\_return structure\_\_ |

```javascript
await __A.python.execFile("D:/appchips/hello/plugins/hello.py");
```

