# Ladesession-Explorer

Interaktive Karte von rund 253.000 öffentlichen Ladepunkten in Deutschland mit
Ladeplatz-Prognose, Versorgungslücken, Betreiber-Vergleich und Regel-Labor.

**Live:** https://jodo1208.github.io/afir-ladesessions-explorer/

> **Hinweis:** Standorte und Statusdaten sind echt. Status und Ad-hoc-Preise kommen aus der offenen
> Datenbank OCPDB von MobiData BW, aber nicht jeder Ladepunkt meldet seinen Status. Ladevorgänge und
> Auslastung werden aus den Statuswechseln abgeleitet, die Prognose ist eine Schätzung. Wie alt die
> Daten sind, steht auf der Seite. Es bleibt ein Prototyp.

Diese Seite wird automatisch aus einem separaten Projekt erzeugt (`python -m afir_sessions explore`)
und enthält nur die fertige Webseite. Die Live-Daten lädt sie beim Öffnen nach.

## Quellen und Lizenzen

* Standorte: Ladesäulenregister der Bundesnetzagentur, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  Namensnennung „Bundesnetzagentur.de“
* Live-Status und Preise: [MobiData BW](https://www.mobidata-bw.de/) (OCPDB), CC BY 4.0 / CC0
* Kartenkacheln: © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende
  (Nutzung gemäß [Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/))
* Übersichtskarte: [Natural Earth](https://www.naturalearthdata.com) (gemeinfrei)
