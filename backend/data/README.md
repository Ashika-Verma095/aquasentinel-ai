# Bengaluru source data intake

No location data is bundled in this directory yet. Do not add manually invented points or treat historical vulnerability points as current incidents.

## Candidate public sources to review and import

1. **OpenCity / BBMP — Flooding Locations in Bengaluru Urban**: dataset listing describes common flooding points and exposes KML resources for BBMP vulnerable locations, flood-prone locations and low-lying areas. Listing metadata identifies BBMP as publisher and describes the license as Public Domain. Review the actual resource metadata and contents before import.
   - https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban
2. **OpenCity — GBA Wards Delimitation 2025**: candidate ward-boundary source. Confirm corporation coverage, official status, fields and license before using ward joins.
   - https://data.opencity.in/
3. **KSNDMC / Bengaluru Urban Flood Model**: official context describes a city flood model using rain gauges, weather stations and water-level sensors, plus Bengaluru Megha Sandesha and Varunamitra dissemination. This is a potential future forecast/observation integration, not a substitute for an accessible bulk incident feed.
   - https://sites.google.com/site/urbanfloodmodelbangalore/out-reach/flood-app-and-website

## Intake requirements

- Preserve original source file and source metadata.
- Record publisher, dataset title, source URL, license, publication/update date and retrieval timestamp.
- Keep vulnerability inventory, historical flood observations, forecast output and verified current incidents in separate tables/layers.
- Validate coordinate reference system, geometry validity, duplicate points and city boundary.
- Preserve original attributes; do not infer a ward unless a reviewed ward polygon join is available.
- Do not label any static inventory feature as an active flood event.
