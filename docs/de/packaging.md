---
layout: doc
---

# Paketierung und Verteilung {#packaging}

Nach Abschluss der Entwicklung einer Mini-App wird sie als zip-Datei gepackt und an die Nutzer verteilt.

## Paketieren

Das Paketieren einer Mini-App erfolgt mithilfe der Funktion „Mini-App paketen“ in DevKit.

### Paketierungsschritte

1. Öffnen Sie DevKit und wählen Sie „Mini-App paketen“.
2. Wählen Sie aus der Dropdown-Liste die zu pakierende Mini-App.
3. Wählen Sie den Ausgabedirectory.
4. Klicken Sie auf „Paketieren“.

### Ergebnis des Paketierens

Das Ergebnis ist eine zip-Datei, deren Dateiname fest `<appchip-id>.zip` lautet.

Innere Struktur der zip-Datei:

```
<appchip-id>.zip
└─ <appchip-id>/
   ├─ appchip.json
   ├─ appchip.ico
   ├─ js/
   └─ webroot/
```

Beim Packen werden alle Dateien im Verzeichnis der Mini-App komprimiert, ohne Ausnahmen. Bitte stellen Sie sicher, dass das Verzeichnis sauber ist und Sie keine nicht verteilbaren Inhalte wie `.git`, `node_modules` oder temporäre Dateien hineinlegen.

### Ausgabepfad

Der Ausgabedatei-Ordner wird vom Benutzer gewählt; die endgültige Datei ist `<输出目录>/<appchip-id>.zip`. Falls eine Datei mit demselben Namen bereits existiert, wird sie überschrieben.

## Verteilung

Es gibt zwei Verteilungsmethoden.

### Verteilung über Dateien

Senden Sie `<appchip-id>.zip` direkt an den Benutzer. Der Benutzer wählt in der „Mini-App-Manager“ die lokale ZIP-Installation.

Geeignet für:

- Inhouse-Teilung
- Übertragung per E-Mail oder IM
- Auf Cloud-Speicher oder geteilte Ordner ablegen

### Verteilung über Link

Legen Sie `<appchip-id>.zip` auf einen Server oder in eine statische Hosting-Dienstleistung (GitHub Release, Cloud Object Storage usw.) – der Benutzer fügt den Link ein; die Basis lädt automatisch herunter und installiert ihn.

Wenn Sie `update.json` zusammen mit einer Updateliste vorbereiten, können Sie dem Benutzer direkt seine Adresse (`update_url`) senden – derselbe Link kann sowohl für die erste Installation als auch für spätere „Update-Checks“ und Upgrades verwendet werden. Das Format der Liste, die Hosting-Anforderungen und der vollständige Ablauf finden Sie in [Veröffentlichung und Upgrade](/de/appchip-update).

Geeignet für:

- Veröffentlichung
- Wir hoffen, dass die Nutzer die neueste Version erhalten.

Die Installation über einen Link prüft `sha256` / `size` gemäß der Liste (falls vorhanden), **ohne Signaturprüfung** (keine Überprüfung der Herausgeberidentität).

## Installationsprozess

Die Nutzer installieren die Mini-App im „Mini-App-Manager“ (obere Leiste „＋ Hinzufügen“ → „Mini-App installieren…“):

**Von Datei**:

1. Klicken Sie auf die Schaltfläche „Auswählen“, wählen Sie die lokale zip-Datei aus.
2. Klicken Sie auf „Installieren“.

**Von Link**:

1. Geben Sie im Feld „Installieren über Link“ die Adresse von `update.json` ein (oder direkte URL zur zip-Datei).
2. Klicken Sie auf „Installieren“.

Nach Abschluss der Installation erscheint die Mini-App in der Liste „Installiert“.

## Überdeckende Installation

Wenn das Ziel-Appchip-ID bereits existiert, überschreibt die Installation den Verzeichnisordner der alten Version.

Die Datenverzeichnisse (`appdata/data/<id>/`) und das Webview-Datenverzeichnis (`appdata/wvdata/<id>/`) **bleiben unverändert**, sodass die Daten der Nutzer nicht verloren gehen.

Installationsüberdeckung ist auch die Methode, um Mini-App zu aktualisieren – das Neupacken der neuen Version erfordert lediglich eine erneute Installation durch den Benutzer. Die mit `update_url` konfigurierten Mini-App unterstützen außerdem die Option im Reiter des Mini-App-Manager „Überprüfung auf Updates“ zur Versionabgleiche und Aktualisierung; siehe [Veröffentlichung und Aktualisierung](/de/appchip-update).

## Deinstallieren

Lösche die Mini-App im „Mini-App-Manager“. Es gibt zwei Modi:

- **Nur Programm löschen**: Datenverzeichnis bleibt erhalten, damit es nach der erneuten Installation weiter verwendet werden kann
- **Vollständige Löschung**: Lösche zusammen mit dem Datenverzeichnis und dem webview-Datenverzeichnis
