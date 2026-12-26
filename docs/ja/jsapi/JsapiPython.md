---
layout: doc
---

# ayiyoyoyo.api.python <Badge type="tip" text="Since 26.11.11.1" />

Pythonサポート

フロントエンドのJSにPythonソース/ファイルを実行する機能を提供する。

制約と制限：
- スクリプト間では環境が相互に隔離され、各実行時には新たな名前空間が作成される；
- ベースはホストオブジェクトを自発的に注入しない（名前空間には_\_name\_ / \_\_file\_ / \_\_builtins\_ のみがある），
ただし_\_builtins\_は完全であり、スクリプトは依然としてホストモジュールをimportでき、その出所については自己で信頼する必要がある；
- スクリプトは任意にインストールされたPyPIパッケージを自由にimportできる；
- 実行タイムアウトなし：スクリプトのループはこの呼び出しを永遠に返さないままにする（ベース主スレッドをブロックしない）；
- 並行呼び出しはベース側でシリアル実行される——stdout リダイレクトはプロセスレベルのグローバルであり、並列化するとシリアル化する；
- \_\_result\_\_ という名前で JS に結果を返すように定義する。

戻り構造（すべてのメソッド共通）：
\`\`\`
{'ok': True,  'result': <\_\_result\_\_>, 'error': '', 'traceback': '', 'stdout': '...'}
{'ok': False, 'result': None, 'error': '...', 'traceback': '...', 'stdout': '...'}
\`\`\`

::: info 注意
\_\_result\_\_ は Python → JavaScript 変換を経るが、一部の型のみサポートされる：
|   Python   | JavaScript     |
|:------:|:-------|
| bool | boolean |
| int / float | number |
| str | string |
| list / tuple | 配列 |
| dict | オブジェクト |
:::
::: danger 危険
このモジュールを通じて、Pythonの強力な機能を利用できます。リスクはご自身に負担していただきます。
:::

## exec(pysrc) <Badge type="tip" text="Since 26.11.11.1" /> {#exec}

Pythonソースコードを実行し、構造化された結果を返します。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pysrc | string | Pythonソースコード |

| 戻り値 | 説明 |
|:---|:---|
| dict[str, any] | 上記の_\_返還構造_\_を参照してください |

```javascript
await __A.python.exec("__result__ = 12345");
```

## execFile(py_filepath) <Badge type="tip" text="Since 26.11.11.1" /> {#execFile}

指定されたPythonファイルを実行します。

::: info 注意
相対パスはプロセスの現在の作業ディレクトリ（appdata）で解析されます。絶対パスを渡すことを推奨します。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| py_filepath | string | Pythonファイルパス |

| 戻り値 | 説明 |
|:---|:---|
| dict[str, any] | 上記の_\_返還構造_\_を参照してください |

```javascript
await __A.python.execFile("D:/appchips/hello/plugins/hello.py");
```

