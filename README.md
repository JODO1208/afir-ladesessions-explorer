<div align="center">

<a href="https://jodo1208.github.io/afir-ladesessions-explorer/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/laden-still.svg"><img src="docs/laden.svg" width="100%" alt="Deutschlandkarte, auf der von 2010 bis 2026 nach und nach 214.453 öffentliche Ladepunkte aus dem Register aufleuchten"></picture></a>

# Ladesession-Explorer

**Welche Säule ist frei, was kostet sie mit meiner Karte, und wo fehlen noch welche?**

### [▶ Karte öffnen](https://jodo1208.github.io/afir-ladesessions-explorer/)

[Funktionen](#das-steckt-drin) · [Daten](#woher-die-daten-kommen) · [Technik](#wie-die-seite-entsteht) · [Quellen](#quellen-und-lizenzen)

</div>

Deutschland hat mehr als 200.000 öffentliche Ladepunkte, und die Preise hängen von Betreiber und Ladekarte ab. Diese Karte legt alles übereinander: rund 253.000 Ladepunkte aus zwei Quellen, dazu gemeldeter Status, Preise und eine Prognose, ob bei deiner Ankunft noch ein Platz frei ist.

## Einmal quer durchs Land, möglichst günstig

<img src="docs/route.webp" width="100%" alt="Aufnahme aus der Karte: Für München nach Hamburg erscheinen zwei Routen mit Ladestopps, Fahrzeit und geschätzten Ladekosten">

Start und Ziel eingeben, Auto wählen, fertig. Der Planer sucht Schnelllader direkt an der Strecke und rechnet Ladekurve, Wetter, Steigungen und deine Ladekarten mit ein. Du entscheidest, ob es schnell, günstig oder mit wenigen Stopps gehen soll.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/umkreis.webp" width="100%" alt="Aufnahme aus der Karte: Umkreis um Stuttgart mit einer Rangliste der Ladeeinrichtungen nach Chance auf einen freien Platz">
      <h3>Finde ich dort einen Platz?</h3>
      Ort, Wochentag und Uhrzeit wählen. Die Rangliste zeigt, wo die Chance auf einen freien Platz am größten ist und was das Laden kostet.
    </td>
    <td width="50%" valign="top">
      <img src="docs/luecken.webp" width="100%" alt="Aufnahme aus der Karte: Sechseck-Raster über Deutschland, umgeschaltet zwischen Auslastung, Ladepunkten und Weg zum nächsten Schnelllader">
      <h3>Wo fehlen Schnelllader?</h3>
      Ein Sechseck-Raster zeigt Auslastung, Dichte und den Weg zum nächsten Schnelllader, umschaltbar von 5 bis 20 km.
    </td>
  </tr>
</table>

## Das steckt drin

| Bereich | Was er zeigt |
|---|---|
| **Überblick** | Kennzahlen und die am stärksten ausgelasteten Standorte im Kartenausschnitt |
| **Route** | Ladestopps mit Ladezeit, Kosten und Alternativen, dazu Wetter, Verkehr und Steigungen |
| **Prognose** | Chance auf einen freien Platz nach Ort, Wochentag und Uhrzeit |
| **Lücken** | Auslastung, Dichte und Weg zum nächsten Schnelllader im Raster |
| **Betreiber** | Vergleich nach Größe, Auslastung, Leistung und Zuverlässigkeit |
| **Analyse** | Wochenprofil, Dauer der Ladevorgänge und das Regel-Labor, in dem du die Erkennungsregeln selbst verstellst |

Läuft am Rechner und am Handy, hell und dunkel, und lässt sich als App installieren.

## Woher die Daten kommen

> **Hinweis:** Standorte und Statusdaten sind echt. Status und Ad-hoc-Preise kommen aus der offenen
> Datenbank OCPDB von MobiData BW, aber nicht jeder Ladepunkt meldet seinen Status. Ladevorgänge und
> Auslastung werden aus den Statuswechseln abgeleitet, die Prognose ist eine Schätzung. Wie alt die
> Daten sind, steht auf der Seite. Es bleibt ein Prototyp.

Ein Ladevorgang ist hier ein Wechsel von **frei** zu **belegt** und zurück an einem Ladepunkt. Personenbezug gibt es dabei keinen, die Daten enthalten nur den Status der Säule.

## Wie die Seite entsteht

```mermaid
flowchart LR
  A["Ladesäulenregister<br>Bundesnetzagentur"] --> C["Datenbank"]
  B["Status und Preise<br>MobiData BW"] --> C
  C --> D["Ladevorgänge erkennen<br>Python"]
  D --> E["Karte bauen"]
  E --> F["GitHub Pages"]
```

Die Seite kommt ohne eigenen Server aus: Eine schlanke `index.html` lädt die gepackten Daten beim Öffnen nach und rechnet den Rest im Browser. Erzeugt wird sie automatisch aus einem separaten Projekt, dieses Repository enthält nur die fertige Webseite.

## Quellen und Lizenzen

* Standorte: Ladesäulenregister der Bundesnetzagentur, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  Namensnennung „Bundesnetzagentur.de“
* Live-Status und Preise: [MobiData BW](https://www.mobidata-bw.de/) (OCPDB), CC BY 4.0 / CC0
* Kartenkacheln: © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende
  (Nutzung gemäß [Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/))
* Übersichtskarte: [Natural Earth](https://www.naturalearthdata.com) (gemeinfrei)
* Routenplanung: OSRM, [Photon](https://photon.komoot.io) und [FOSSGIS](https://www.fossgis.de) auf Basis von OpenStreetMap,
  Wetter von [Open-Meteo](https://open-meteo.com), Verkehr von der [Autobahn GmbH](https://verkehr.autobahn.de)
