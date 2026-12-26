---
layout: doc
---

# ayiyoyoyo.api.autostart <Badge type="tip" text="Since 26.12.12.1" />

Управление автозапуском при загрузке.

Настройка, отмена и запрос автозапуска для указанного мини-приложения.

Поддерживается:
- Windows: ссылки .lnk в каталоге запуска
- Linux: файлы .desktop в \~/.config/autostart/
- macOS: plist в \~/Library/LaunchAgents/

## disable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#disable}

Отмена автозапуска указанного мини-приложения при загрузке.

| Параметр | Тип | Описание |
|:---|:---|:---|
| appchip_id | string | (опционально) Идентификатор мини-приложения. По умолчанию null (то есть текущее мини-приложение). |

| Возвращаемое значение | Описание |
|:---|:---|
| boolean | Удаление успешно. |

```javascript
await __A.autostart.disable();
await __A.autostart.disable('myapp');
```

## enable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#enable}

Настройка автозапуска указанного мини-приложения при загрузке системы.

| Параметр | Тип | Описание |
|:---|:---|:---|
| appchip_id | string | (опционально) Идентификатор мини-приложения. По умолчанию null (то есть текущее мини-приложение). |

| Возвращаемое значение | Описание |
|:---|:---|
| boolean | Успешно ли настройка? |

```javascript
await __A.autostart.enable();
await __A.autostart.enable('myapp');
```

## isEnabled(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#isEnabled}

Проверка, установлен ли автозапуск указанного мини-приложения при загрузке системы.

| Параметр | Тип | Описание |
|:---|:---|:---|
| appchip_id | string | (опционально) Идентификатор мини-приложения. По умолчанию null (то есть текущее мини-приложение). |

| Возвращаемое значение | Описание |
|:---|:---|
| boolean | Установлено ли автозапуск? |

```javascript
const on = await __A.autostart.isEnabled();
```

