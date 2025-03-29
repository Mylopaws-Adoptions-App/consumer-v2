import {
  FieldArrayWithId,
  FieldPathByValue,
  UseFormReturn,
} from 'react-hook-form';
import { IntracityStep2FormType } from '@/lib/zod/intracity-travel.validations';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ChevronDown, Clock, Plus, Trash } from 'lucide-react-native';
import { theme } from '@/styles/theme';
import DateTimePicker from 'react-native-modal-datetime-picker';
import { PlacesSelectorField } from '@/modules/places/place-selector.field';
import { PlaceDetails } from '@/modules/places/types';

function formatDate(date: Date, onlyTime: boolean = true) {
  // Get day of week (e.g., "Sat")
  const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });

  // Get day of month (e.g., 7)
  const day = date.getDate();

  // Add ordinal suffix (st, nd, rd, th)
  const ordinalSuffix = getOrdinalSuffix(day);

  // Get month (e.g., "Jul")
  const month = date.toLocaleDateString('en-US', { month: 'short' });

  // Get time in 12-hour format with AM/PM
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  if (onlyTime) {
    return time;
  }
  return `${dayOfWeek}, ${day}${ordinalSuffix} ${month} | ${time}`;
}

// Helper function to get the correct ordinal suffix
function getOrdinalSuffix(day: number) {
  if (day > 3 && day < 21) return 'th';
  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

export const StopSelector = ({
  form,
  field,
  index,
  insertStop,
  removeStop,
  isLast = false,
}: {
  index: number;
  form: UseFormReturn<IntracityStep2FormType>;
  field: FieldArrayWithId<IntracityStep2FormType, 'stops', 'id'>;
  insertStop: () => void;
  removeStop: () => void;
  isLast: boolean;
}) => {
  const rootError = form.formState.errors.stops?.[index]?.root?.message;
  const dateError = form.formState.errors.stops?.[index]?.pickupTime?.message;
  const placeError = form.formState.errors.stops?.[index]?.place?.message;

  const errorText = [rootError, dateError, placeError]
    .filter(Boolean)
    .join(', ');

  const [showDatePicker, setShowDatePicker] = React.useState(false);

  const handleSelectDate = (date: Date) => {
    form.setValue(`stops.${index}.pickupTime`, date);
    setShowDatePicker(false);
  };

  const placeholder = () => {
    if (isLast) {
      return 'Select Destination';
    }
    if (index === 0) {
      return 'Select Pickup';
    }
    return 'Select Stop';
  };

  return (
    <View key={field.id} className={'flex-col'}>
      {!isLast ? (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 5,
            padding: 10,
            backgroundColor: '#E2D1DA',
            borderRadius: 999,
            alignSelf: 'flex-start',
          }}
          onPress={() => setShowDatePicker(true)}
        >
          <Clock
            color={theme.colors.primary.DEFAULT}
            size={20}
            style={{ marginRight: 5 }}
          />
          <Text className="text-primary">
            {formatDate(field.pickupTime, index !== 0)}
          </Text>
          <ChevronDown
            color={theme.colors.primary.DEFAULT}
            size={20}
            style={{ marginLeft: 5 }}
          />
        </TouchableOpacity>
      ) : (
        <View style={{ height: 30 }}></View>
      )}
      <DateTimePicker
        isVisible={showDatePicker}
        mode={'time'}
        date={field.pickupTime}
        onConfirm={handleSelectDate}
        onCancel={() => setShowDatePicker(false)}
      />
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          alignContent: 'center',
          marginBottom: 10,
        }}
      >
        <View style={{ flex: 1 }}>
          <PlacesSelectorField
            inputStyles={{
              borderColor:
                placeError || rootError
                  ? theme.colors.error.DEFAULT
                  : theme.colors.primary.DEFAULT,
              borderWidth: 1,
              borderRadius: 10,
              marginRight: 10,
            }}
            placeholder={placeholder()}
            name={
              `stops.${index}.place` as FieldPathByValue<
                IntracityStep2FormType,
                PlaceDetails | null
              >
            }
            form={form}
          />
        </View>
        {isLast && (
          <TouchableOpacity
            onPress={insertStop}
            className="self-center bg-[#E1D1DA] rounded-full size-8 text-center items-center justify-center"
          >
            <Plus color={theme.colors.primary.DEFAULT} size={20} />
          </TouchableOpacity>
        )}
        {!isLast && index !== 0 && (
          <TouchableOpacity
            onPress={removeStop}
            className="self-center bg-[#E1D1DA] rounded-full size-8 text-center items-center justify-center"
          >
            <Trash color={theme.colors.primary.DEFAULT} size={16} />
          </TouchableOpacity>
        )}
      </View>
      {errorText && <Text className="text-error">{errorText}</Text>}
    </View>
  );
};
