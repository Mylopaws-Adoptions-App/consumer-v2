import React from 'react';
import MapView, { Marker } from 'react-native-maps';
import { StyleSheet, View } from 'react-native';
import { IntracityStop } from '@/lib/zod/intracity-travel.validations';
import { calculateRegion } from '@/utils/calculate-region';
import MapViewDirections from 'react-native-maps-directions';

export default function CarSelectionMap({
  routeData,
}: {
  routeData: IntracityStop[];
}) {
  const region = calculateRegion({
    stops:
      routeData.map((stop) => ({
        latitude: stop.place?.geometry?.location.lat,
        longitude: stop.place?.geometry?.location.lng,
      })) ?? [],
  });
  console.log(region);
  return (
    <View style={styles.container}>
      <MapView region={region} mapType={'standard'} style={styles.map}>
        {routeData.map((stop, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: stop.place?.geometry?.location.lat ?? 37.78825,
              longitude: stop.place?.geometry?.location.lng ?? -122.4324,
            }}
          />
        ))}
        {routeData.map((stop, index) => (
          <MapViewDirections
            key={index}
            origin={{
              latitude:
                routeData[index].place?.geometry?.location.lat ?? 37.78825,
              longitude:
                routeData[index].place?.geometry?.location.lng ?? -122.4324,
            }}
            destination={{
              latitude:
                routeData[index + 1]?.place?.geometry?.location.lat ?? 37.78825,
              longitude:
                routeData[index + 1]?.place?.geometry?.location.lng ??
                -122.4324,
            }}
            apikey={process.env.EXPO_PUBLIC_PLACES_API_KEY ?? ''}
            strokeColor="#0286FF"
            strokeWidth={2}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 250,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
