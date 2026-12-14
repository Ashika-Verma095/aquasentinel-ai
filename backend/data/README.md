# Bengaluru flood inventory and weather sources

## BBMP flood-vulnerability inventory

Selected source: BBMP Flooding Locations in Bengaluru Urban, distributed through OpenCity. The catalogue identifies BBMP as publisher/organization and KSRSAC as source. It lists three KML resources and labels the licence Public Domain.

Catalogue: https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban

### Selected resources
- Map of Locations Vulnerable to Flooding in Bengaluru — point locations identified as vulnerable by BBMP.
- Flood Prone Locations Map — resource ID d90fe768-caba-4c6e-b6b5-a75acd5e88a9.
- BBMP Low Lying Areas — resource ID 62ceac3b-f6e2-4dd1-ae9f-be80b1f2fda8.

Resource pages:
- https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban/resource/d90fe768-caba-4c6e-b6b5-a75acd5e88a9
- https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban/resource/62ceac3b-f6e2-4dd1-ae9f-be80b1f2fda8

### Import
1. Download each original KML from its resource page into data/raw/ without editing it.
2. Record download date, displayed publisher, source and licence.
3. Run from backend/: python scripts/import_bbmp_kml.py data/raw/bbmp-low-lying-areas.kml --layer bbmp_low_lying_areas --output data/processed/bbmp_low_lying_areas.geojson
4. Review feature counts, geometry types, coordinate ranges, duplicates and spatial extent before database import.

Keep point vulnerability markers, flood-prone polygons and low-lying polygons as distinct layers. These are reference vulnerability data, not live flood reports. Do not derive ML training labels from these layers alone or assign wards without a separately reviewed ward-boundary join.

## KSNDMC weather monitoring

Primary official source: Karnataka State Natural Disaster Monitoring Centre (KSNDMC).
- Official portal / rainfall dashboard: https://ksndmc.org/Rainfall_Info.aspx
- Weather monitoring description: https://ksndmc.org/Rainfall_Info.aspx/Activities/Weather
- Query interface (GP forecast, lightning alerts and reservoir-flow query views): https://ksndmc.org/QueryInterface
- Daily reports: https://ksndmc.org/Reports/Daily

KSNDMC states that telemetric rain gauges and weather stations transmit observations to its central server at 15-minute intervals. Published parameters include rainfall amount and intensity, temperature, relative humidity, wind speed and direction; its portal also exposes forecasts, maps, graphs, reports and advisories.

### Integration boundary and safeguards
The public portal is verified, but a stable documented public machine-readable API for these observations was not verified during implementation. The backend exposes a source-status endpoint and official dashboard/query links, but does not claim that KSNDMC observations are already being ingested. Do not scrape undocumented endpoints or show fabricated values as live readings.

API route: GET /api/v1/weather/sources/ksndmc

Current status: portal_available_api_not_integrated. reported_update_interval_minutes=15 describes KSNDMC's stated station reporting cadence; it is not a guarantee that AquaSentinel receives updates every 15 minutes.

When KSNDMC provides an authorised API, data agreement, or stable export, add scheduled ingestion storing raw payload, station/location identifier, observation timestamp, retrieval timestamp, units, source URL and quality flags. Keep observed weather, forecasts, advisories and verified flood incidents separate. Use a clearly labelled secondary forecast provider only if KSNDMC feed is unavailable and never merge the two sources without provenance.
