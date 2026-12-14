"""Convert BBMP/KSRSAC KML resources into provenance-preserving GeoJSON."""
from __future__ import annotations

import argparse
import json
import math
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

NS = {"kml": "http://www.opengis.net/kml/2.2"}
SOURCE = "https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban"


def parse_coords(value: str) -> list[list[float]]:
    result = []
    for token in value.strip().split():
        parts = token.split(",")
        if len(parts) < 2:
            continue
        lon, lat = float(parts[0]), float(parts[1])
        if not (math.isfinite(lon) and math.isfinite(lat) and -180 <= lon <= 180 and -90 <= lat <= 90):
            raise ValueError(f"Invalid lon/lat coordinate: {token}")
        result.append([lon, lat])
    return result


def geometry_for(pm: ET.Element) -> dict[str, Any] | None:
    point = pm.find(".//kml:Point/kml:coordinates", NS)
    if point is not None and point.text:
        coords = parse_coords(point.text)
        return {"type": "Point", "coordinates": coords[0]} if coords else None
    line = pm.find(".//kml:LineString/kml:coordinates", NS)
    if line is not None and line.text:
        coords = parse_coords(line.text)
        return {"type": "LineString", "coordinates": coords} if len(coords) >= 2 else None
    polygon = pm.find(".//kml:Polygon", NS)
    if polygon is not None:
        rings = []
        for node in polygon.findall(".//kml:LinearRing/kml:coordinates", NS):
            if node.text:
                ring = parse_coords(node.text)
                if len(ring) >= 3:
                    if ring[0] != ring[-1]:
                        ring.append(ring[0])
                    if len(ring) >= 4:
                        rings.append(ring)
        if rings:
            return {"type": "Polygon", "coordinates": rings}
    return None


def convert(source: Path, output: Path, layer: str) -> int:
    root = ET.parse(source).getroot()
    features, skipped = [], []
    retrieved = datetime.now(timezone.utc).isoformat()
    for index, pm in enumerate(root.findall(".//kml:Placemark", NS), 1):
        name = pm.findtext("kml:name", default="", namespaces=NS).strip()
        try:
            geometry = geometry_for(pm)
        except (ValueError, IndexError) as exc:
            skipped.append({"placemark_index": index, "name": name, "reason": str(exc)})
            continue
        if geometry is None:
            skipped.append({"placemark_index": index, "name": name, "reason": "unsupported or missing geometry"})
            continue
        props: dict[str, Any] = {
            "source_layer": layer,
            "source_name": "BBMP / KSRSAC Flooding Locations in Bengaluru Urban",
            "source_dataset_url": SOURCE,
            "source_file": source.name,
            "source_feature_index": index,
            "data_status": "public_dataset",
            "record_type": "vulnerability_inventory",
            "retrieved_at": retrieved,
        }
        description = pm.findtext("kml:description", default=None, namespaces=NS)
        if name:
            props["name"] = name
        if description:
            props["source_description"] = description.strip()
        for node in pm.findall(".//kml:ExtendedData/kml:Data", NS):
            key = node.attrib.get("name")
            value = node.findtext("kml:value", default=None, namespaces=NS)
            if key and value:
                props["source_" + key] = value.strip()
        features.append({"type": "Feature", "geometry": geometry, "properties": props})

    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(
        json.dumps({"type": "FeatureCollection", "name": layer, "source": SOURCE, "features": features}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    skipped_path = output.with_suffix(".skipped.json")
    skipped_path.write_text(json.dumps(skipped, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Converted {len(features)} features; skipped {len(skipped)} invalid/unsupported placemarks.")
    print(f"Output: {output}; skipped-record report: {skipped_path}")
    return len(features)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--output", type=Path, default=Path("data/processed/bbmp_inventory.geojson"))
    parser.add_argument("--layer", default="bbmp_flood_vulnerability")
    args = parser.parse_args()
    if not args.input.is_file():
        raise SystemExit(f"Input KML not found: {args.input}")
    convert(args.input, args.output, args.layer)
