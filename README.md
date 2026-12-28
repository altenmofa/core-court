# Core Court

Meine Core-Trainings-App: 15-Minuten-Einheiten, Trainingsjahr, Tagebuch. Läuft über GitHub Pages, offline-fähig.

## 1. GitHub Pages

1. Neues Repository `core-court` anlegen (öffentlich, sonst braucht Pages einen bezahlten Plan).
2. Alle Dateien aus diesem Ordner in die oberste Ebene hochladen.
3. Settings > Pages > Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
4. Nach ein bis zwei Minuten läuft die App unter `https://altenmofa.github.io/core-court/`.
5. Am iPhone in Safari öffnen, Teilen > „Zum Home-Bildschirm“.

Ab hier funktioniert alles, gespeichert wird auf dem Gerät. Firebase ist nur nötig für mehrere Geräte und als Sicherung.

## 2. Firebase (optional)

1. Neues, eigenes Projekt anlegen, nicht das der KCR-App verwenden.
2. Authentication > Anmeldemethode: „E-Mail-Adresse/Passwort“ aktivieren.
3. Authentication > Nutzer: dich selbst hinzufügen. Danach die Nutzer-UID kopieren.
4. Authentication > Einstellungen > Autorisierte Domains: `altenmofa.github.io` ergänzen.
5. Firestore Database im Produktionsmodus anlegen, Region in Europa.
6. Firestore > Regeln: Inhalt von `firestore.rules` einfügen, `DEINE_UID` ersetzen, veröffentlichen.
7. Projekteinstellungen > Web-App hinzufügen, die Konfiguration in `firebase-config.js` eintragen und hochladen.
8. In der App: Reise > ganz unten „Geräte abgleichen“ > anmelden.

Die Werte in `firebase-config.js` dürfen öffentlich sein. Geschützt werden die Daten durch die Regeln.
Dein Passwort gehört nie in eine Datei.

## 3. Fortschritt übernehmen

Alte Version: Reise > „Stand kopieren“. Neue Version: Reise > „Stand einfügen“ > „Übernehmen“.

## Updates

Neue `index.html` hochladen. Die App holt sie beim nächsten Öffnen mit Internet.
