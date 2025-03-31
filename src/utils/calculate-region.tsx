export const calculateRegion = ({
  stops = [],
}: {
  stops?: Array<{
    latitude?: number | null;
    longitude?: number | null;
  }>;
}) => {
  // Filter out any stops with missing coordinates
  const validStops = stops.filter(
    (stop) => stop.latitude != null && stop.longitude != null
  );

  // If there are no valid stops, return default region
  if (validStops.length === 0) {
    return {
      latitude: 37.78825,
      longitude: -122.4324,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    };
  }

  // Find min and max latitude and longitude across all points
  let minLat = validStops[0].latitude!;
  let maxLat = validStops[0].latitude!;
  let minLng = validStops[0].longitude!;
  let maxLng = validStops[0].longitude!;

  validStops.forEach((coord) => {
    if (coord.latitude != null && coord.longitude != null) {
      minLat = Math.min(minLat, coord.latitude);
      maxLat = Math.max(maxLat, coord.latitude);
      minLng = Math.min(minLng, coord.longitude);
      maxLng = Math.max(maxLng, coord.longitude);
    }
  });

  // Calculate deltas with padding
  const latitudeDelta = Math.max((maxLat - minLat) * 1.3, 0.01); // Ensuring minimum zoom
  const longitudeDelta = Math.max((maxLng - minLng) * 1.3, 0.01); // Ensuring minimum zoom

  // Calculate center point
  const latitude = (minLat + maxLat) / 2;
  const longitude = (minLng + maxLng) / 2;

  return {
    latitude,
    longitude,
    latitudeDelta,
    longitudeDelta,
  };
};
