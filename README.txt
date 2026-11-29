# MyLife – My Sims (Offline-Web-App)

## Inhalt
- Bedürfnisse: sechs manuell verstellbare Werte (0–10)
- Fähigkeiten: vorbefüllte Skill-Liste, Suche, Kategorien, Level 1–10
- Eigene Skills hinzufügen und löschen
- Übersicht mit Durchschnittswerten
- Speicherung im Browser auf dem Gerät
- Service Worker für Offline-Nutzung nach dem ersten Laden

## Wichtig zur Offline-Nutzung auf dem iPhone
Eine PWA muss zuerst über eine sichere HTTPS-Adresse geöffnet werden, damit iOS sie installieren und ihre Dateien für Offline-Nutzung speichern kann. Danach:
1. Safari öffnen und die veröffentlichte HTTPS-Adresse besuchen.
2. Warten, bis die Seite vollständig geladen ist (am besten einmal alle drei Tabs öffnen).
3. Teilen-Symbol antippen → „Zum Home-Bildschirm“ → „Hinzufügen“.
4. MyLife einmal über das neue Home-Bildschirm-Symbol starten.
5. Danach kann die App auch ohne Internet verwendet werden, solange Safari/iOS die Web-App-Daten nicht löscht.

## Veröffentlichung ohne Mac
Die Dateien können über einen statischen HTTPS-Host veröffentlicht werden, z. B. GitHub Pages. Dafür ist kein Mac nötig. Die App-Dateien selbst benötigen keine Server-Logik und speichern die persönlichen Werte lokal im Browser auf dem iPhone.

## Lokal testen
Für einen lokalen Test am PC kann im Projektordner ein einfacher HTTP-Server gestartet werden:
`python -m http.server 8000`
Dann im Browser `http://localhost:8000` öffnen. Offline-Service-Worker funktionieren lokal auf localhost.

## Hinweis
Die Skill-Liste ist eine breite, von Sims 4 inspirierte Startliste und keine garantierte vollständige oder offiziell lizenzierte Liste aller Fähigkeiten und Erweiterungen. Namen und Auswahl können später angepasst werden.
