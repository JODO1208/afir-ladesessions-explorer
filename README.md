<div align="center">

<a href="https://jodo1208.github.io/afir-ladesessions-explorer/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/laden-still.svg"><img src="docs/laden.svg" width="100%" alt="Map of Germany on which 214,453 public charging points from the official register light up year by year from 2010 to 2026"></picture></a>

# Charging Session Explorer

**Which charging point is available, what does it cost with my card, and where are more needed?**

### [▶ Open the map](https://jodo1208.github.io/afir-ladesessions-explorer/)

<sub>The map itself is in German and titled "Ladesession-Explorer".</sub>

[Features](#features) · [Data](#where-the-data-comes-from) · [Technology](#how-the-page-is-built) · [Sources](#sources-and-licenses)

</div>

Germany has more than 200,000 public charging points, and prices depend on the operator and the charging card. This map brings everything together: around 253,000 charging points from two sources, reported status, prices and a forecast of whether a charging point will still be available when you arrive.

## Plan a cost-efficient route across Germany

<img src="docs/route.webp" width="100%" alt="Recording from the map: two routes from Munich to Hamburg with charging stops, travel time and estimated charging costs">

Enter a start and destination, choose your car, and you are ready to go. The planner finds fast chargers close to the route and takes the charging curve, weather, gradients and your charging cards into account. You decide whether to prioritize speed, cost or fewer stops.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/umkreis.webp" width="100%" alt="Recording from the map: area around Stuttgart with charging sites ranked by the likelihood of finding an available charging point">
      <h3>Will a charging point be available?</h3>
      Choose a location, day and time. The ranking shows where you are most likely to find an available charging point and what charging costs there.
    </td>
    <td width="50%" valign="top">
      <img src="docs/luecken.webp" width="100%" alt="Recording from the map: hexagonal grid across Germany, switching between utilization, charging points and distance to the nearest fast charger">
      <h3>Where are fast chargers missing?</h3>
      A hexagonal grid shows utilization, density and the distance to the nearest fast charger, with cell sizes from 5 to 20 km.
    </td>
  </tr>
</table>

## Features

| Section | What it shows |
|---|---|
| **Overview** (Überblick) | Key figures and the busiest sites in the visible map area |
| **Route** | Charging stops with charging time, cost and alternatives, plus weather, traffic and gradients |
| **Forecast** (Prognose) | Likelihood of finding an available charging point by location, day and time |
| **Gaps** (Lücken) | Utilization, density and distance to the nearest fast charger on a grid |
| **Operators** (Betreiber) | Comparison by size, utilization, power and reliability |
| **Analysis** (Analyse) | Weekly profile, duration of charging sessions and the rule lab, where you can adjust the detection rules yourself |

Works on desktop and mobile, in light and dark mode, and can be installed as an app.

## Where the data comes from

> **Note:** Locations and status data are real. Status and ad hoc prices come from OCPDB, the open
> database of MobiData BW, but not every charging point reports its status. Charging sessions and
> utilization are derived from the status changes, and the forecast is an estimate. The page shows
> how old the data is. It remains a prototype.

A charging session is defined here as a change from **available** to **occupied** and back at a charging point. No personal data is involved: the data contains only the status of the charging point.

## How the page is built

```mermaid
flowchart LR
  A["Charging station register<br>Federal Network Agency"] --> C["Database"]
  B["Status and prices<br>MobiData BW"] --> C
  C --> D["Detect charging sessions<br>Python"]
  D --> E["Build the map"]
  E --> F["GitHub Pages"]
```

The page does not need a server of its own: a lightweight `index.html` loads the compressed data when it is opened and calculates the rest in the browser. It is generated automatically by a separate project, and this repository contains only the finished web page.

## Sources and licenses

* Locations: charging station register (Ladesäulenregister) of the German Federal Network Agency,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), attribution "Bundesnetzagentur.de"
* Live status and prices: [MobiData BW](https://www.mobidata-bw.de/) (OCPDB), CC BY 4.0 / CC0
* Map tiles: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
  (used in accordance with the [Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/))
* Overview map: [Natural Earth](https://www.naturalearthdata.com) (public domain)
* Route planning: OSRM, [Photon](https://photon.komoot.io) and [FOSSGIS](https://www.fossgis.de), based on OpenStreetMap;
  weather from [Open-Meteo](https://open-meteo.com); traffic from [Autobahn GmbH](https://verkehr.autobahn.de)
