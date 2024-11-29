import { MapPin, Plus, Target } from 'lucide-react-native';
import { View, TouchableOpacity } from 'react-native';
import 'react-native-get-random-values';
import { theme } from '@/styles/theme';
import LocationSelector from './location-selector';
import { TravelBooking } from '@/types';
import { Control, Controller } from 'react-hook-form';
import { cn } from '@/lib/tw-utils';

export function LocationInput({
  control,
  index,
  canAppend,
  onAppend,
}: {
  control: Control<TravelBooking>;
  index: number;
  canAppend: boolean;
  onAppend: () => void;
}) {
  return (
    <Controller
      control={control}
      name={`locations.${index}`}
      render={({ field: { value, onChange } }) => (
        <View className="flex flex-row items-center gap-2 mt-4">
          <View
            className={cn(
              'flex-1 flex flex-row border border-[#E7E7E7] py-2 pl-2 bg-transparent rounded-3xl items-center my-2',
              value?.drop && value?.pickup && 'border-primary border-2'
            )}
          >
            <View className="flex flex-col items-center">
              <Target
                width={30}
                color={value?.pickup ? theme.colors.primary.DEFAULT : '#BBB9B9'}
              />
              <View
                className={cn(
                  'w-[1px] h-[20px] bg-[#BBB9B9]',
                  value?.drop && value?.pickup && 'bg-primary'
                )}
              />
              <MapPin
                width={30}
                color={value?.drop ? theme.colors.primary.DEFAULT : '#BBB9B9'}
              />
            </View>
            <View className="flex-1 flex flex-col justify-center">
              <LocationSelector
                placeholder="Pickup"
                location={value.pickup}
                onLocationSelectConfirm={(loc) =>
                  onChange({
                    ...value,
                    pickup: loc,
                  })
                }
              />
              <View className={cn('h-[0.5px] w-full bg-[#E7E7E7]')} />
              <LocationSelector
                placeholder="Drop"
                location={value.drop}
                onLocationSelectConfirm={(loc) =>
                  onChange({
                    ...value,
                    drop: loc,
                  })
                }
              />
            </View>
          </View>
          {canAppend && (
            <TouchableOpacity
              disabled={!(value?.drop && value?.pickup)}
              onPress={onAppend}
            >
              <View
                className={cn(
                  'p-1 rounded-full bg-[#DEDEDE] w-[40px] h-[40px] flex justify-center items-center',
                  value?.drop && value?.pickup && 'bg-[#E1D1DA]'
                )}
              >
                <Plus
                  width={50}
                  color={
                    value?.drop && value?.pickup
                      ? theme.colors.primary.DEFAULT
                      : 'white'
                  }
                  strokeWidth={2}
                />
              </View>
            </TouchableOpacity>
          )}
        </View>
      )}
    />
  );
}
