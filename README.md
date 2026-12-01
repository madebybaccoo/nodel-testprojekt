# Kaffeebar – Testprojekt für Nodel

Ein kleines Beispielprojekt, um die GitHub-Funktion von [Nodel](https://nodel-xi.vercel.app) auszuprobieren:
Dateien ansehen, Notizen an Zeilen hängen, Anweisungen ans Team geben und Aufgaben mit Dateien verknüpfen.

Die "App" ist eine Bestellseite für eine fiktive Kaffeebar.

## Aufbau

```
src/
  main.ts              Einstieg, startet die App
  components/
    menu.ts            Getränkekarte
    cart.ts            Warenkorb
    order-button.ts    Bestellen-Button
  lib/
    price.ts           Preise berechnen
    storage.ts         Warenkorb im Browser speichern
  styles/
    main.css           Aussehen
docs/
  roadmap.md           Was als Nächstes kommt
  style-guide.md       Wie wir Code schreiben
tests/
  price.test.ts        Tests für die Preisberechnung
public/
  logo.svg             Logo
```

## Starten

```bash
npm install
npm run dev
```

## Zum Ausprobieren in Nodel

- In `src/lib/price.ts` gibt es einen absichtlichen Fehler beim Rabatt (Zeile 18).
- In `src/components/cart.ts` stehen zwei `TODO`-Kommentare.
- `docs/roadmap.md` enthält offene Punkte, aus denen man Aufgaben machen kann.

Alles hier ist erfunden und nur zum Testen gedacht.
