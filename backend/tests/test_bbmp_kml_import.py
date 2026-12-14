import xml.etree.ElementTree as ET
from scripts.import_bbmp_kml import geometry_for

def test_parses_point_lon_lat():
    pm = ET.fromstring("<Placemark xmlns=\"http://www.opengis.net/kml/2.2\"><Point><coordinates>77.5946,12.9716,0</coordinates></Point></Placemark>")
    assert geometry_for(pm) == {"type": "Point", "coordinates": [77.5946, 12.9716]}

def test_polygon_ring_is_closed():
    pm = ET.fromstring("<Placemark xmlns=\"http://www.opengis.net/kml/2.2\"><Polygon><outerBoundaryIs><LinearRing><coordinates>77,12 78,12 78,13 77,13</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>")
    geometry = geometry_for(pm)
    ring = geometry["coordinates"][0]
    assert ring[0] == ring[-1]
    assert len(ring) == 5
