# Liegestütz-Challenge

Jeden Tag eine Liegestütze mehr. Die Web-App zählt per Handykamera mit und vergleicht deinen Stand mit dem deines Kumpels.

**App öffnen:** https://burned4aim.github.io/Liegest-tz-Challange/

Die App ist privat und fragt beim ersten Öffnen nach einem Code. Der Code steht nicht in diesem Repo.

## Auf dem Handy installieren

- **iPhone:** Link in Safari öffnen, Teilen, „Zum Home-Bildschirm“.
- **Android:** Link in Chrome öffnen, Menü, „App installieren“ oder „Zum Startbildschirm hinzufügen“.

Danach nur noch den Namen eintragen. Startdatum, Startzahl, Abgleich und Korrekturen stecken hinter dem Einstellungsknopf oben rechts. Wer per Einladung dazukommt, sieht diesen Knopf nicht. Auf dem iPhone erst installieren, dann eintragen.

## So klappt die Erkennung

1. Handy hochkant etwa eine Armlänge vor die Hände stellen, leicht nach hinten gelehnt.
2. Kopf und Schultern müssen oben und unten im Bild sein.
3. Gezählt wird erst, wenn das Handy ruhig steht. Dafür den Zugriff auf „Bewegung und Ausrichtung“ erlauben.
4. Oben kurz stillhalten, bis „Los!“ kommt.

Das Kamerabild wird nur auf dem Handy ausgewertet und weder gespeichert noch verschickt.

## Speichern und abgleichen

Mit „Fertig und speichern“ landet jeder Satz auf dem Handy und, wenn der Abgleich eingeschaltet ist, im privaten Repo `Liegestuetz-Stand` (eine Datei pro Person unter `stand/`). Beide Handys zeigen dann automatisch denselben Vergleich.

Einmalig einrichten: privates Repo `Liegestuetz-Stand` anlegen, einen „Fine-grained token“ nur für dieses Repo mit „Contents: Read and write“ erstellen und in der App einfügen. Danach „Einladung für Kumpel kopieren“. Der Schlüssel gehört nie in dieses Repo.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Oberfläche und Ablauf |
| `counter.js` | Zähl-Logik (Tiefe, Strenge, Fehlversuche) |
| `model.js` | Modell zur Körpererkennung: MoveNet Lightning (Google, Apache 2.0) |
| `tf.min.js` | TensorFlow.js 4.22.0 (Apache 2.0) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Installation und Offline-Nutzung |

Wer `tf.min.js` oder `model.js` austauscht, muss in `sw.js` die Versionsnummer `liegestuetz-1` erhöhen.
