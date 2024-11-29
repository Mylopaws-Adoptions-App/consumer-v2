import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { days } from '@/constants/labels';
import { cn } from '@/lib/tw-utils';
import { useDatePickerStore } from '@/store/use-date-picker-store';

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  className?: string;
  mode?: 'date' | 'time' | 'datetime';
  minDate?: Date;
  maxDate?: Date;
}

export function DatePicker({
  value,
  onChange,
  className,
  mode = 'date',
  minDate,
  maxDate,
}: DatePickerProps) {
  const {
    setIsOpen,
    setDate,
    setMode,
    highlightedDays,
    setMinDate,
    setMaxDate,
  } = useDatePickerStore();

  // Initialize the store with props
  React.useEffect(() => {
    setDate(value);
    setMinDate(minDate);
    setMaxDate(maxDate);
  }, [value, minDate, maxDate]);

  const handleDateSelect = (date: Date) => {
    setDate(date);
    onChange?.(date);
    if (mode === 'datetime') {
      setMode('time');
    } else {
      setIsOpen(false);
    }
  };

  return (
    <View className={cn('flex flex-col', className)}>
      {/* Quick Date Selection */}
      <View className="mt-2">
        <FlatList
          horizontal
          data={highlightedDays}
          renderItem={({ item: date }) => {
            const isSelected = value?.getDate() === date.getDate();
            return (
              <TouchableOpacity onPress={() => handleDateSelect(date)}>
                <View
                  className={cn(
                    'flex flex-col w-[70px] h-[80px] justify-center items-center border rounded-2xl mr-2 gap-2',
                    isSelected
                      ? 'border-primary bg-[#E1D1DA]'
                      : 'border-[#E7E7E7]'
                  )}
                >
                  <Text
                    className={cn(
                      'text-[12px]',
                      isSelected ? 'text-primary font-bold' : 'text-[#505050]'
                    )}
                  >
                    {days[date.getDay()].slice(0, 3).toLocaleUpperCase()}
                  </Text>
                  <Text
                    className={cn(
                      'text-[18px]',
                      isSelected
                        ? 'text-primary font-extrabold'
                        : 'text-[#505050]'
                    )}
                  >
                    {date.getDate()}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
}
