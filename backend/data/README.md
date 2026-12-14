# Bengaluru flood inventory — BBMP source

**Selected source:** BBMP Flooding Locations in Bengaluru Urban, distributed through OpenCity. The catalogue identifies BBMP as publisher/organization and KSRSAC as source. It lists three KML resources and labels the licence Public Domain.

Catalogue: https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban

## Selected resources
- Map of Locations Vulnerable to Flooding in Bengaluru — point locations identified as vulnerable by BBMP.
- Flood Prone Locations Map — resource ID d90fe768-caba-4c6e-b6b5-a75acd5e88a9.
- BBMP Low Lying Areas — resource ID 62ceac3b-f6e2-4dd1-ae9f-be80b1f2fda8.

Resource pages:
- https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban/resource/d90fe768-caba-4c6e-b6b5-a75acd5e88a9
- https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban/resource/62ceac3b-f6e2-4dd1-ae9f-be80b1f2fda8

## Import
1. Download each original KML from its resource page into data/raw/ without editing it.
2. Record download date, displayed publisher, source and licence.
3. Run from backend/:
   python scripts/import_bbmp_kml.py data/raw/bbmp-low-lying-areas.kml --layer bbmp_low_lying_areas --output data/processed/bbmp_low_lying_areas.geojson
   python scripts/import_bbmp_kml.py data/raw/bbmp-flood-prone.kml --layer bbmp_flood_prone --output data/processed/bbmp_flood_prone.geojson
4. Review feature counts, geometry types, coordinate ranges, duplicates and spatial extent before database import.

Keep point vulnerability markers, flood-prone polygons and low-lying polygons as distinct layers. These are reference vulnerability data, not live flood reports. Do not derive ML training labels from these layers alone or assign wards without a separately reviewed ward-boundary join.

No KML source files have been committed yet. The importer is ready; the API remains unavailable until source files are downloaded, inspected and imported.