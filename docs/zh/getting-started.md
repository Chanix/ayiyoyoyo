---
layout: doc
---

# 快速开始 {#getting-started}

## 下载与安装

ayiyoyoyo 是绿色软件，下载后解压到您希望存放的地方（例：`C:\ayiyoyoyo`， `/home/user/ayiyoyoyo`）即可使用。

:::tip 提示
目录名称建议使用 ANSI 字符（英文字母、数字、下划线"_"、连字符"-"）。
:::

### 运行依赖

ayiyoyoyo 已经考虑到了环境依赖。
如果出现问题，请参照下面检查是否满足系统需求。

#### Windows

需要 Windows 10 及以上操作系统，依赖系统自带的 WebView2。

正常版本系统内置，少数精简版可能需要额外安装，请参阅：[分发应用和 WebView2 运行时](https://learn.microsoft.com/zh-cn/microsoft-edge/webview2/concepts/distribution?tabs=dotnetcsharp)  和 [下载 Microsoft Edge WebView2](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/consumer/?cs=2775290602&form=MA13LH)。

#### Linux

需要系统内置 WebKit2 2.22 或以上版本的 GTK。您可能需要安装对应的软件包。

例如：

```
sudo apt install python3-gi python3-gi-cairo gir1.2-gtk-3.0 gir1.2-webkit2-4.1
```

*Linux 各发行版使用不同的包管理工具，具体请参阅相关文档。*

## 启动与运行

双击解压目录里的 `ayiyoyoyo.exe` 即可启动（它是启动器，会自动去 `bin/` 里拉主程序）。

:::tip 提示
`bin/` 目录下也有一个同名 `ayiyoyoyo.exe`，直接双击它同样能跑；
两者的区别只是启动器会把工作目录设成顶层目录（语言包按工作目录查找），所以**推荐用顶层的启动器**。
Linux 下主程序是 `bin/ayiyoyoyo.bin`；macOS 目前没有构建产物。
:::

运行后会打开“小应用管理器”，显示已安装的小应用。管理器顶栏提供「＋ 添加」（包含「新建小应用」→ 打开 DevKit，以及「安装小应用」→ 链接 / zip）；中间的分类条可在「全部」「固定」和各个标签之间切换，右键小应用打开属性可编辑标签。在 DevKit 的「包装远程网站」里粘贴网址，会自动读取站点名称、描述和图标候选，确认后创建并打开小应用，无需手写 `appchip.json`。

:::tip 提示
小应用管理器是预装的默认小应用，正在不断迭代和完善。预装的小应用未来也可能增删。因此实际运行界面可能会与此处截图不同。
:::

除了图形界面启动外，还可以通过命令行启动，参见 [命令行参数](cli-args) 。

## 迁移与备份

迁移只需简单的剪切、复制即可。

1. 关闭 ayiyoyoyo
2. 复制整个顶层目录到新位置
3. 在新位置运行可执行文件

**不需要安装，不需要注册表，不需要清理系统目录**。

备份直接备份 `ayiyoyoyo` 目录即可。

参见 [文件与目录](dirs-and-files) 。

## 卸载与清理

如果想清空数据，直接删除对应目录即可，参见 [文件与目录](dirs-and-files) 。

例如：想卸载标识为 `1234567890ABCDEF` 的小应用：

1. 关闭小应用 `1234567890ABCDEF`
2. 删除 `ayiyoyoyo/appdata/appchips/1234567890ABCDEF`（程序）
3. 删除 `ayiyoyoyo/appdata/data/1234567890ABCDEF`（数据）
4. 删除 `ayiyoyoyo/appdata/wvdata/1234567890ABCDEF`（webview 缓存、登录态）

如果想彻底卸载 ayiyoyoyo，删除整个顶层目录即可。 **不留任何垃圾**。

