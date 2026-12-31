---
layout: doc
title: "Файлы и каталоги"
description: "Описание верхнего каталога ayiyoyoyo, bin-файлов для выполнения и каталогов данных мини-приложения."
---

# Файлы и каталоги {#dirs-and-files}

ayiyoyoyo — это зеленое программное обеспечение; все файлы находятся в одном каталоге, примерная структура следующая:

```text
ayiyoyoyo/                top-level directory (name can be anything)
    ├─ ayiyoyoyo.exe      Windows launcher (double-click this)
    ├─ ayiyoyoyo.desktop  Linux launcher entry
    ├─ ayiyoyoyo.icns     macOS icon
    ├─ ayiyoyoyo.png      fallback icon (Linux/other)
    ├─ bin/               runtime binaries and metadata
    │   ├─ ayiyoyoyo.exe  Windows runtime (single Rust exe, includes debug mode)
    │   ├─ ayiyoyoyo      Linux/macOS launcher script
    │   ├─ ayiyoyoyo.bin  Linux/macOS runtime (single Rust exe, includes debug mode)
    │   ├─ version.json   version and platform info
    │   └─ LICENSE / THIRD_PARTY_NOTICES.txt  license and third-party notices
    └─ appdata/           runtime data
        ├─ appchips/      installed mini-apps
        ├─ data/          mini-app data
        └─ wvdata/        per-app WebView data
```

Верхний каталог может находиться в любом месте, например, `C:\ayiyoyoyo`. В документации этот верхний каталог обозначается как `ayiyoyoyo/`.

::: tip Начиная с 26.12.31 мини-приложения по умолчанию не предустанавливаются; `appchips/` изначально пуст и содержит только установленные или созданные пользователем мини-приложения.
:::

::: tip Инициатор
Верхний каталог Windows `ayiyoyoyo.exe` — это очень маленький инициатор, который задает рабочий каталог в качестве верхнего каталога и затем запускает основную программу из `bin/`.

В Linux/macOS `bin/ayiyoyoyo` — это скрипт запуска, а сам рантайм — `bin/ayiyoyoyo.bin`; запускайте из верхнего каталога или через скрипт, чтобы файлы в `bin/` находились правильно.
:::

## ayiyoyoyo/bin/

Содержит исполняемые файлы рантайма и метаданные. При обновлении базы заменяется `bin/` (апдейтер сначала скачивает и проверяет, при ошибке откатывает).

У ayiyoyoyo одна точка входа (единый исполняемый файл Rust):

- Обычный режим: запускайте `ayiyoyoyo` / `ayiyoyoyo.exe` напрямую
- Режим отладки: добавьте `--debug`, чтобы включить журналы отладки, DevTools, стандартное контекстное меню и отладочные горячие клавиши
- В Windows исполняемый файл — `bin/ayiyoyoyo.exe`; в Linux/macOS `bin/ayiyoyoyo` — скрипт запуска + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

Текущая версия базы, платформа и отпечаток сборки runtime_id, читаются при запуске и обновлении. В `bin/` также лежат `LICENSE`, `THIRD_PARTY_NOTICES.txt` и другие уведомления о лицензиях.

## ayiyoyoyo/appdata/

Хранит все данные во время работы.

### ayiyoyoyo/appdata/appchips/

Хранит все установленные мини-приложения, по одному подкаталогу на каждое мини-приложение; имя каталога — это идентификатор мини-приложения (appchip id).

```text
appchips/
    ├─ <appchip-id-1>/      自己安装或新建的小应用
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip По умолчанию мини-приложения не находятся в этом каталоге
«Менеджер мини-приложений» (`__default__`) — это встроенные мини-приложения, компилируемые в программу; **не** создаётся каталог под `appchips/`. Вы увидите только `data/__default__/` и `wvdata/__default__/` — это их данные и кэш.
:::

### ayiyoyoyo/appdata/data/

Хранит данные каждого мини-приложения, по одному подкаталогу на каждое мини-приложение.

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

Данные web-окна для каждого мини-приложения (кэш, Cookie, localStorage и т. д.), подкаталог для каждого мини-приложения.

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## Миграция, резервное копирование и очистка

- Резервное копирование/миграция: после закрытия ayiyoyoyo перенесите весь верхний каталог;
- Удаление мини-приложения: удалите соответствующие `appchips/<id>`, `data/<id>`, `wvdata/<id>`;
- Полное удаление: удалите весь верхний каталог, не записывая реестр и не оставляя системного мусора.

