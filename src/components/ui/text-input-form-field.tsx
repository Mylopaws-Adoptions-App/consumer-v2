import { cn } from '@/lib/tw-utils';
import React from 'react';
import { useState, useCallback } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  KeyboardType,
  Platform,
  Text,
  TextInput,
  TextInputProps,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import icons from '@/constants/icons';

// Custom hook to manage floating label animation state
const useFloatingLabel = (initialValue = '') => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback((value: string) => {
    if (!value) {
      setIsFocused(false);
    }
  }, []);

  return {
    isFocused,
    handleFocus,
    handleBlur,
    isFloating: isFocused || initialValue.length > 0,
  };
};

interface FormTextInputProps<TFieldValues extends FieldValues>
  extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  label: string;
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  type?: KeyboardType;
  className?: string;
  containerClassName?: string;
}

export function TextInputFormField<TFieldValues extends FieldValues>({
  label,
  name,
  control,
  type = 'default',
  className = '',
  containerClassName = '',
  ...props
}: FormTextInputProps<TFieldValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value, onBlur },
        fieldState: { error },
      }) => {
        const {
          isFloating,
          handleFocus,
          handleBlur: onLabelBlur,
        } = useFloatingLabel(value);

        return (
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <View
                className={cn('relative my-4', containerClassName)}
                pointerEvents="auto"
              >
                <TextInput
                  keyboardType={type}
                  value={value}
                  onChangeText={onChange}
                  onBlur={() => {
                    onBlur();
                    onLabelBlur(value);
                  }}
                  onFocus={handleFocus}
                  className={cn(
                    'w-full px-4 h-14 rounded-2xl border bg-transparent',
                    'text-black font-semibold placeholder-transparent',
                    'focus:outline-none transition-all duration-200',
                    error ? 'border-error' : 'border-[#E7E7E7]',
                    props.editable === false && 'bg-[#E7E7E7] border-none',
                    className
                  )}
                  {...props}
                />
                <Text
                  className={cn(
                    'absolute left-4 transition-all duration-200',
                    isFloating
                      ? cn(
                          'text-sm -top-2 bg-white px-1',
                          error ? 'text-error' : 'text-primary'
                        )
                      : 'text-base top-4 text-[#838383]'
                  )}
                >
                  {label}
                </Text>
                {error && (
                  <View className="absolute right-4 top-4">
                    <icons.exclamationFilled color="#error" />
                  </View>
                )}
                {error && (
                  <Text className="text-error text-xs mt-1 ml-4">
                    {error.message}
                  </Text>
                )}
              </View>
            </TouchableWithoutFeedback>
          </KeyboardAvoidingView>
        );
      }}
    />
  );
}
