# Liegestütz-Challenge

Jeden Tag eine Liegestütze mehr. Die Web-App zählt per Handykamera mit und vergleicht deinen Stand mit dem deines Kumpels.

**App öffnen:** https://burned4aim.github.io/Liegest-tz-Challange/

Die App ist privat und fragt beim ersten Öffnen nach einem Code. Der Code steht nicht in diesem Repo.

## Auf dem Handy installieren

- **iPhone:** Link in Safari öffnen, Teilen, „Zum Home-Bildschirm“.
- **Android:** Link in Chrome öffnen, Menü, „App installieren“ oder „Zum Startbildschirm hinzufügen“.

Danach Name, Startdatum und Startzahl unter „Deine Challenge“ eintragen. Die Einträge liegen nur im jeweiligen Browser. Auf dem iPhone deshalb erst installieren, dann eintragen.

## So klappt die Erkennung

1. Handy hochkant etwa eine Armlänge vor die Hände stellen, leicht nach hinten gelehnt.
2. Kopf und Schultern müssen oben und unten im Bild sein.
3. Oben kurz stillhalten, bis „Los!“ kommt.

Das Kamerabild wird nur auf dem Handy ausgewertet und weder gespeichert noch verschickt.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Oberfläche und Ablauf |
| `counter.js` | Zähl-Logik (Tiefe, Strenge, Fehlversuche) |
| `model.js` | Modell zur Körpererkennung: MoveNet Lightning (Google, Apache 2.0) |
| `tf.min.js` | TensorFlow.js 4.22.0 (Apache 2.0) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Installation und Offline-Nutzung |

Wer `tf.min.js` oder `model.js` austauscht, muss in `sw.js` die Versionsnummer `liegestuetz-1` erhöhen.
