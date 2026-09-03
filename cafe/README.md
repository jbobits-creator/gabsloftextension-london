# cafe — asiatisches Café im Anime-Stil

Bildgenerierung mit **Nano Banana 2** (Gemini 3 Pro Image), 2K.

Das Bild wurde nicht in der Claude-Code-Session erzeugt: dort gibt es kein
Bildgenerierungs-Tool, und der Egress-Proxy blockiert `generativelanguage.googleapis.com`.
Dieses Verzeichnis enthält alles, um es lokal in einem Schritt zu erzeugen.

## Ausführen

```bash
export GEMINI_API_KEY=...          # aus Google AI Studio
cd cafe
./generate.sh                      # 16:9, 2K -> cafe-<timestamp>.png
./generate.sh 4:3 cafe-43.png      # anderes Seitenverhältnis / Dateiname
```

Seitenverhältnisse: `1:1 4:5 5:4 3:4 4:3 9:16 16:9 21:9`.
Modell überschreiben: `MODEL=gemini-3-pro-image-preview ./generate.sh`.

## Der API-Key

Für den Aufruf im Terminal reicht `export GEMINI_API_KEY=...` in der Shell.

Damit **Claude Code** das Skript selbst ausführen kann, liegt der Key in
`.claude/settings.local.json` im Projekt-Root:

```json
{ "env": { "GEMINI_API_KEY": "PASTE_YOUR_KEY_HERE" } }
```

Diese Datei ist per `.gitignore` ausgeschlossen und wird nie committet — sie ist der
vorgesehene Ort für persönliche Werte, im Gegensatz zum eingecheckten
`.claude/settings.json`. Den Platzhalter durch den echten Key ersetzen; er gehört
in keine Datei, die im Repo landet.

Ohne Skript geht es auch direkt im [Gemini-Web-UI](https://gemini.google.com) oder in
[Google AI Studio](https://aistudio.google.com) — dort `prompt.txt` einfügen und in den
Bildeinstellungen 2K plus Seitenverhältnis wählen.

## Der Prompt

`prompt.txt`, englisch — die Bildmodelle folgen englischen Prompts präziser. Umgesetzt sind:

| Vorgabe | Im Prompt |
| --- | --- |
| gemütliches asiatisches Café | Tresen, Sitznische, Bambushocker, Teekannen, Regal mit Teedosen |
| 2D-Anime-Stil | Cel-Shading, klare Linien, flache Farbflächen mit malerischen Verläufen |
| warmes Nachmittagslicht | tiefstehende Sonne von links, Lichtschächte, Staubpartikel, Bloom |
| Holztresen mit Gebäck | dunkles Holz, Vitrine mit Baozi, Mochi, Eierkuchen, Matcha-Roulade |
| Papierlaternen | rot-cremefarbene Laternengruppe an dunklen Deckenbalken |
| Pflanzen | Monstera, Efeutute, Bonsai, Sukkulenten |
| kein Text im Bild | explizites Verbot für Schrift, Zahlen, Logos, Wasserzeichen — plus leere Menütafeln |

Das doppelte Vorgehen bei „kein Text" ist Absicht: ein reines Verbot reicht bei diesen
Modellen oft nicht, die leeren Tafeln geben dem Modell stattdessen etwas zu zeichnen.
Falls trotzdem Kritzelschrift auftaucht, lohnt ein zweiter Lauf — oder den Satz über die
`blank, unmarked wooden boards` entfernen, damit gar keine Tafel entsteht.
