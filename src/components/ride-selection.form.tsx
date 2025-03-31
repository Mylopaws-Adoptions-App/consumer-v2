import React, { useState } from 'react';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { RideOptions, RideType } from '@/utils/nav-utils';

import Hatchback from '@/assets/images/others/hatchback-car.png';
import Van from '@/assets/images/others/mini-van.png';
import SUV from '@/assets/images/others/suv-car.png';

const HATCHBACK_IMAGE = Hatchback;
const SUV_IMAGE = SUV;
const VAN_IMAGE = Van;

const ridesData: Record<
  RideType,
  {
    label: string;
    image: ImageSourcePropType;
  }
> = {
  HATCHBACK: {
    label: 'Hatchback',
    image: HATCHBACK_IMAGE,
  },
  SUV: {
    label: 'SUV',
    image: SUV_IMAGE,
  },
  VAN: {
    label: 'VAN',
    image: VAN_IMAGE,
  },
};

const RideSelectionScreen = ({
  options,
  selectOption,
}: {
  options: RideOptions[];
  selectOption: (option: RideType) => void;
}) => {
  const [selectedRide, setSelectedRide] = useState<RideType | null>(null);

  const handleSelectRide = (rideId: RideType) => {
    setSelectedRide(rideId);
  };

  const handleConfirmSelection = () => {
    if (selectedRide) {
      selectOption(selectedRide);
    }
  };

  const optionList = options.map((option) => ({
    ...option,
    ...ridesData[option.optionValue],
  }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Choose a ride</Text>
      </View>

      <View style={styles.noteContainer}>
        <Text style={styles.noteText}>
          Pay booking fees and the remaining payment after drop.
        </Text>
      </View>

      <View style={styles.ridesContainer}>
        <FlatList
          data={optionList}
          renderItem={({ item }) => (
            <TouchableOpacity
              key={item.optionValue}
              style={[
                styles.rideCard,
                selectedRide === item.optionValue && styles.selectedRideCard,
              ]}
              onPress={() => handleSelectRide(item.optionValue)}
            >
              <View style={styles.rideImageContainer}>
                <Image
                  source={item.image}
                  style={styles.rideImage}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.rideDetails}>
                <Text style={styles.rideType}>{item.label}</Text>
              </View>

              <View style={styles.pricingContainer}>
                <Text style={styles.currentPrice}>
                  Pay ₹{item.discountedPrice}
                </Text>
                <Text style={styles.originalPrice}>₹{item.actualPrice}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

      <MylopawsTextButton
        disabled={selectedRide === null}
        onPress={handleConfirmSelection}
        title={'Select'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    padding: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  noteContainer: {
    backgroundColor: '#FFF9D6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  noteText: {
    color: '#7D6E00',
    fontSize: 14,
  },
  ridesContainer: {
    flex: 1,
  },
  rideCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6EFF6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  selectedRideCard: {
    borderWidth: 2,
    borderColor: '#6C2167',
  },
  rideImageContainer: {
    width: 60,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rideImage: {
    height: '100%',
  },
  rideDetails: {
    flex: 1,
    marginLeft: 12,
  },
  rideType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  rideTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  pricingContainer: {
    alignItems: 'flex-end',
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0A9C00',
  },
  originalPrice: {
    fontSize: 14,
    color: '#666',
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  selectButton: {
    backgroundColor: '#6C2167',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 'auto',
    marginBottom: 24,
  },
  selectButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default RideSelectionScreen;
