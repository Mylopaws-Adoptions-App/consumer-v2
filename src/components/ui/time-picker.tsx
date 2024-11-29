import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { cn } from '@/lib/tw-utils';
import { format } from 'date-fns';

interface TimePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  className?: string;
  interval?: number; // Time interval in minutes
  startTime?: Date;
  endTime?: Date;
}

export function TimePicker({
  value,
  onChange,
  className,
  interval = 30, // Default 30-minute intervals
  startTime = (() => {
    const date = new Date();
    date.setHours(16, 0, 0, 0); // 4:00 PM
    return date;
  })(),
  endTime = (() => {
    const date = new Date();
    date.setHours(20, 0, 0, 0); // 8:00 PM
    return date;
  })(),
}: TimePickerProps) {
  // Generate time slots between start and end time
  const generateTimeSlots = React.useCallback(() => {
    const slots: Date[] = [];
    const current = new Date(startTime);
    const end = new Date(endTime);

    while (current <= end) {
      slots.push(new Date(current));
      current.setMinutes(current.getMinutes() + interval);
    }

    return slots;
  }, [startTime, endTime, interval]);

  // Memoize time slots to prevent unnecessary recalculations
  const timeSlots = React.useMemo(
    () => generateTimeSlots(),
    [generateTimeSlots]
  );

  // Function to check if a time slot is selected
  const isTimeSelected = (time: Date) => {
    if (!value) return false;
    return format(time, 'HH:mm') === format(value, 'HH:mm');
  };

  // Organize time slots into rows of 3
  const organizeIntoRows = (slots: Date[]) => {
    const rows: Date[][] = [];
    for (let i = 0; i < slots.length; i += 3) {
      rows.push(slots.slice(i, i + 3));
    }
    return rows;
  };

  const rows = organizeIntoRows(timeSlots);

  const handleTimeSelect = (time: Date) => {
    // Create a new date that combines the current selected date with the new time
    const newDate = value ? new Date(value) : new Date();
    newDate.setHours(time.getHours(), time.getMinutes(), 0, 0);
    onChange?.(newDate);
  };

  return (
    <View className={cn('flex flex-col max-h-[40%]', className)}>
      <FlatList
        data={rows}
        scrollEnabled={true} // Enable scrolling
        showsVerticalScrollIndicator={true} // Show scroll indicator
        renderItem={({ item: row }) => (
          <View className="flex flex-row justify-between mb-4">
            {row.map((time) => (
              <TouchableOpacity
                key={time.toISOString()}
                onPress={() => handleTimeSelect(time)}
                className="flex-1 mx-1"
              >
                <View
                  className={cn(
                    'rounded-3xl border  px-[26px] py-[18px]',
                    isTimeSelected(time)
                      ? 'bg-[#E1D1DA] border-primary'
                      : 'border-[#E7E7E7]'
                  )}
                >
                  <Text
                    className={cn(
                      'text-center text-base',
                      isTimeSelected(time)
                        ? 'text-primary font-bold'
                        : 'text-[#505050]'
                    )}
                  >
                    {format(time, 'h:mm aaa')}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
            {/* Add placeholder views to maintain grid layout if row is not complete */}
            {Array.from({ length: 3 - row.length }).map((_, index) => (
              <View key={`empty-${index}`} className="flex-1 mx-1" />
            ))}
          </View>
        )}
      />
    </View>
  );
}
