
const API_BASE_URL = "http://localhost:8000";

export interface FloodLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  area: string;
  ward_name: string | null;
  zone_name: string | null;
  vulnerability_type: string;
  description: string | null;
  provenance: {
    source_name: string;
    source_url: string;
    source_publisher: string;
    source_updated_at: string | null;
    retrieved_at: string;
    license_name: string;
    data_status: string;
  };
}

interface InventoryResponse {
  city: string;
  total: number;
  items: FloodLocation[];
  data_available: boolean;
  message: string;
}

export async function fetchAllFloodLocations(): Promise<FloodLocation[]> {
  const pageSize = 100;
  let offset = 0;
  let total = 0;

  const allLocations: FloodLocation[] = [];

  do {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/inventory/locations?limit=${pageSize}&offset=${offset}`
    );

    if (!response.ok) {
      throw new Error(
        `Inventory API error: ${response.status} ${response.statusText}`
      );
    }

    const data: InventoryResponse = await response.json();

    if (!data.data_available) {
      throw new Error(data.message || "Inventory data is unavailable.");
    }

    total = data.total;
    allLocations.push(...data.items);

    offset += data.items.length;

    if (data.items.length === 0) {
      break;
    }
  } while (offset < total);

  return allLocations;
}
