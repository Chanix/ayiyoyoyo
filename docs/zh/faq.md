---
layout: doc
---

# 常见问题 {#faq}

开发和使用中最常撞到的几件事。每条都给出可直接照做的做法。

## localStorage IndexedDB Cookie
ayiyoyoyo 默认启动本地服务器时使用随机端口，浏览器内核（如 WebView2 或 WebKit）会认为这是一个全新的源（Origin）。

由于浏览器的安全策略，localStorage、IndexedDB 和 Cookie 基于「协议 + 域名 + 端口」进行隔离，这导致本地持久化数据在下一次启动时全部失效。

如何解决：
- 在 appchip.json 中通过 `port` 字段指定端口
- 放弃使用 localStorage、IndexedDB 和 Cookie
- 使用 ayiyoyoyo 内置的数据存储方案

## Vue
Vue Router 主要有 Hash, HTML5 / History , Memory / Abstract 三种路由模式

注意在 appchip.json 的 `url` 字段中输入正确的值。

例如：'/' 

## 窗口的位置、尺寸、标题写了不生效

大概率是**字段名写错了前缀**。基座只认 `win_` / `wv_` 开头的新字段名，老版本的 `main_win_*` 前缀**已经被忽略**，
而 `appchip.json` 里未知的键不会报错，只会静默按默认值运行。

典型症状：清单里写着 `"main_win_width": 1024`，实际窗口还是 800×600。

对照 [小应用简介 - appchip.json](/zh/what-is-appchip#appchip-json) 的字段表改过来即可。

## 远程网站打开很慢，一直白屏

基座已经在远程模式下内置了等待页和超时兜底（域名解析失败、连接超时都会给出原因和「重试」按钮），
不会无限白着。如果仍然觉得慢，那是站点自己的响应速度问题。

细节和 `win_url_timeout` 字段见 [运行模式 - 远程服务器模式](/zh/run-modes#remote-mode)。

## 页面里的 `__A` 是 undefined

`__A`（`window.ayiyoyoyo.api`）是在页面装载完成后才注入的。两种情况会撞上：

- 脚本在注入之前就执行了 —— 监听 `ayiyoyoyoReady` 事件，或轮询 `window.__A`；
- 页面在**子框架**里（例如 `iframe srcdoc`）—— `__A` 只注入主框架，子框架里天然没有。

```javascript
// 稳妥的等待方式：事件 + 轮询兜底
function whenReady(fn) {
  if (window.__A) return fn();
  window.addEventListener('ayiyoyoyoReady', fn, { once: true });
  const t = setInterval(() => {
    if (window.__A) { clearInterval(t); fn(); }
  }, 100);
}
```

## 小应用的版本号要和基座版本对齐吗？

**不需要，两者完全独立。** `appchip.json` 的 `version` 是小应用自己的版本，随便定（例如 `1.0.0`）；
基座版本（如 `26.12.12`）与之无关。内置的「小应用管理器」里显示的是基座版本，不是小应用版本。
