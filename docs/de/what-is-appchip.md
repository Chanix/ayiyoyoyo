---
layout: doc
---

# Was ist eine Mini-App {#what-is-appchip}

Mini-Apps (Appchip) sind Betriebseinheiten auf ayiyoyoyo; jede Mini-App ist eine eigenständige Anwendung.

## Zusammensetzung der Mini-App

Eine Mini-App ist ein Verzeichnis, das die folgenden Dateien enthält:

```
<appchip-id>/
    ├─ appchip.json     小应用配置
    ├─ appchip.ico      Window 图标（可选）
    ├─ appchip.png      Linux  图标（可选）
    ├─ appchip.icns     MacOS  图标（可选）
    ├─ js/              事件处理脚本（可选）
    └─ webroot/         网站根目录（可选）
```

### appchip.json {#appchip-json}

Konfigurationsdatei der Mini-App, die die Metadaten und Konfigurationsparameter der Mini-App definiert. Format wie folgt:

```
{
  "id": "a3f17f3a9c2e8b1d4f6a9c2e5a8b7f3a9c2e",
  "name": "我的应用",
  ... ...
}
```

Beschreibung der Felder:

| Felder                                | Typ   | Standardwerte           | Beschreibung                                                    | Version       |
|-------------------------------------|--------|------------------|---------------------------------------------------------|------------|
| `id`                                | string |                  | Eindeutige Identifikation der Mini-App                                          | 26.11.11.1 |
| `name`                              | string | $id              | Name der Mini-App                                              | 26.11.11.1 |
| `version`                           | string | "0.0.0.1"        | Versionnummer                                                  | 26.11.11.1 |
| `description`                       | string | ""               | Beschreibung der Mini-App                                              | 26.11.11.1 |
| `tags`                              | array  | []               | Tagliste (maximal 8, jeweils bis zu 12 Zeichen); Manager filtern nach Tags; auch über `__A.appchip.setTags` zurückschreibbar | 26.12.27   |
| `author`                            | string | ""               | Autor                                                    | 26.11.11.1 |
| `update_url`                        | string | null             | Quelladresse für Updates (update.json), Rechtsklick-Menü zeigt „Updates prüfen“     | 26.12.12.2 |
| `url`                               | string | "/"              | Eingangsdirektive                                                | 26.11.11.1 |
| `html`                              | string | null             | HTML-Code, vor `url` priorisiert                                 | 26.11.11.1 |
| `win_title`                         | string | "$name $version" | Titel des Fensters                                                | 26.11.11.1 |
| `win_width`                         | number | 800              | Breite des Fensters                                                | 26.11.11.1 |
| `win_height`                        | number | 600              | Höhe des Fensters                                                | 26.11.11.1 |
| `win_x`                             | number | null             | X-Koordinate im oberen linken Eck des Fensters, null bedeutet zentriert                        | 26.11.11.1 |
| `win_y`                             | number | null             | Y-Koordinate im oberen linken Eck des Fensters, null bedeutet zentriert                        | 26.11.11.1 |
| `win_min_width`                     | number | 0                | Mindestfenstergröße, 0 bedeutet keine Beschränkung                              | 26.11.11.1 |
| `win_min_height`                    | number | 0                | Mindestfenstenhöhe, 0 bedeutet keine Beschränkung                              | 26.11.11.1 |
| `win_hidden`                        | bool   | false            | Fenster beim Start verstecken                                          | 26.11.11.1 |
| `win_confirm_close`                 | bool   | false            | Beim Schließen ein Bestätigungsfenster anzeigen                                          | 26.11.11.1 |
| `win_on_top`                        | bool   | false            | Fenster oben anordnen                                                | 26.11.11.1 |
| `win_resizable`                     | bool   | true             | Fenster können angepasst werden                                          | 26.11.11.1 |
| `win_fullscreen`                    | bool   | false            | Vollbildstart                                                | 26.11.11.1 |
| `win_close_to_tray`                 | bool   | false            | Beim Schließen des Fensters in den Tray verstecken (Standard-Tray wird automatisch erstellt) | 26.12.12.1 |
| `win_transparent`                   | bool   | false            | Transparentes Fenster (Hintergrund transparent, muss vom Seitenlayout selbst eingestellt werden)            | 26.12.12.1 |
| `win_frameless`                     | bool   | false            | Fenster ohne Rahmen (keine Titelleiste und Rahmen, Ziehen/Schließen muss vom Seitenlayout selbst verarbeitet werden) | 26.12.12.1 |
| `win_easy_drag`                     | bool   | false            | Fenster auf ganzer Seite ziehen (verwendet zusammen mit `win_frameless`)             | 26.12.12.1 |
| `win_url_timeout`                   | number | 30               | Zeit in Sekunden, bis die Remote-Seite auf Wartestellung wartet; 0: Direkter Navigationsschritt deaktivieren                  | 26.12.12.1 |
| `wv_open_external_links_in_browser` | bool   | true             | Öffnen Sie den externen Link mit dem Browser                                    | 26.11.11.1 |
| `wv_allow_downloads`                | bool   | true             | Download erlauben                                                | 26.11.11.1 |
| `wv_allow_file_urls`                | bool   | true             | Dateilinks erlauben                                            | 26.11.11.1 |
| `wv_open_devtools_in_debug`         | bool   | true             | Debug-Fenster automatisch im Debug-Modus öffnen                              | 26.11.11.1 |
| `wv_remote_debugging_port`          | int    | null             | Remote-Debugging-Port                                            | 26.11.11.1 |
| `wv_drag_region_direct_target_only` | bool   | false            | Ziehen und Platzieren für Bereichsabgleich                                        | 26.11.11.1 |
| `wv_webview2_runtime_path`          | string | null             | Webview2-Komponentenpfad                                       | 26.11.11.1 |
| `port`                              | int    | 0                | Portnummer, die von lokalen Diensten verwendet wird                                    | 26.11.11.1 |
| `ssl`                               | bool   | false            | lokale Dienste nutzen SSL                                        | 26.11.11.1 |
| `user_agent`                        | string | Systemstandard         | Benennen Sie UserAgent                                          | 26.11.11.1 |
| `private_mode`                      | bool   | false            | Tour-Modus: Browserdaten wie lokale Speicherung werden nicht gespeichert                    | 26.11.11.1 |
| `proxy_server`                      | string | null             | Proxy-Server-Adresse, nur für Windows gültig                         | 26.11.11.1 |
| `text_select`                       | bool   | true             | Zulassen der ausgewählten Sechzeichen                                        | 26.11.11.1 |
| `dataless`                          | bool   | false            | Keine Datendatei wird erstellt; Eigenschaften wie Fensterposition werden nicht auf dem Festplatten gespeichert                    | 26.12.12.2 |

::: danger Hinweis
Die Identifikation der Mini-App sollte mit einem Tool generiert werden, um Doppelungen zu vermeiden. Segments, die mit `ayiyoyoyo` oder `_` beginnen, sind für den beibehaltenen Zweck reserviert; verwenden Sie sie nicht.
:::

### js/ {#js}

Speichert Event-Handlings-Skripte.

Namensregel: `mainwin_on_<事件名>.js`

Wenn der entsprechende Event ausgelöst wird, liest dieses Datei und injiziert es in die Seite zur Ausführung.

Unterstützte Events:

| Event      | Dateiname                    | Auslösungszeitpunkt                    | Version       |
|-----------|---------------------------|-----------------------------|------------|
| loaded    | `mainwin_on_loaded.js`    | Nach Abschluss des Laden des Hauptfensters            | 26.11.11.1 |
| angezeigt     | `mainwin_on_shown.js`     | Nachdem das Hauptfenster angezeigt wurde                | 26.11.11.1 |
| maximiert | `mainwin_on_maximized.js` | Nachdem das Hauptfenster maximiert wurde              | 26.11.11.1 |
| minimiert | `mainwin_on_minimized.js` | Nachdem das Hauptfenster minimiert wurde              | 26.11.11.1 |
| wiederhergestellt  | `mainwin_on_restored.js`  | Nachdem das Hauptfenster von der Maximierung/Minimierung wiederhergestellt wurde | 26.11.11.1 |
| versetzt     | `mainwin_on_moved.js`     | Nachdem das Hauptfenster verschoben wurde                | 26.11.11.1 |
| größenverändert   | `mainwin_on_resized.js`   | Nachdem das Hauptfenster skaliert wurde                | 26.11.11.1 |

Der Event-Skript kann auf `window` der Seite zugreifen, sodass er direkt DOM-Manipulationen durchführen und Erweiterungen aufrufen kann.

::: tip Hinweis
Die Ereignisse „moved“ und „ resized“ wurden mit Debouncing behandelt.

Wenn es darum geht, Webseiten, deren Quellcode nicht kontrollierbar ist, zu injizieren, kann dies in mainwin_on_loaded.js geschrieben werden.
:::

### webroot/

Wurzelverzeichnis der Website, auf dem Frontend-Ressourcen (HTML / CSS / JS / Bilder usw.) gespeichert werden.

- **Beim Verpacken lokaler Websites**: In `webroot/` befinden sich die Website-Dateien, `url` ist normalerweise `index.html`
- **Beim Verpacken remoteer Websites**: Es gibt keinen `webroot/`, `url` ist direkt der Remote-URL

### appchip.ico

Mini-App-Ikonen, optional. Sie können im selben Verzeichnis wie `appchip.json` platziert werden, ohne dass dies in der Konfiguration deklariert werden muss.

