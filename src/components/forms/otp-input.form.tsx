import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { useForm } from 'react-hook-form';
import { TextInputFormField } from '@/components/ui/text-input-form-field';
import { zodResolver } from '@hookform/resolvers/zod';

import { MylopawsTextButton } from '@/components/ui/text-button';
import { OtpValidationFormData, otpValidationFormSchema } from '@/lib/zod';
import { SafeAreaView } from 'react-native-safe-area-context';

export function OtpInputForm({
  onSubmit,
  enableTimer = true,
}: {
  onSubmit: (code: string) => void;
  enableTimer?: boolean;
}) {
  const [timer, setTimer] = useState<number>(180);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(enableTimer);

  const form = useForm<OtpValidationFormData>({
    resolver: zodResolver(otpValidationFormSchema),
    defaultValues: {
      otp: '',
    },
  });

  const handleSubmit = async (data: OtpValidationFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulating network request
      console.log('Form submitted:', data);
      onSubmit(data.otp); // Pass OTP to the parent onSubmit function
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsTimerActive(false);
    }
  };

  const otpWatch = form.watch('otp');

  useEffect(() => {
    // Automatically submit the form if OTP is filled
    if (otpWatch.length === 6) {
      form.handleSubmit(handleSubmit)();
    }
  }, [otpWatch]);

  useEffect(() => {
    if (enableTimer) {
      if (timer === 0) {
        setIsTimerActive(false); // Stop the timer when it hits zero
      } else {
        const intervalId = setInterval(() => {
          setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(intervalId); // Clear the interval on cleanup
      }
    }
  }, [timer, enableTimer]);

  // Function to handle OTP resend
  const handleResendOtp = () => {
    setTimer(180); // Reset the timer to 3 minutes
    setIsTimerActive(true); // Enable the timer again
    console.log('Resend OTP triggered');
    // You can call your backend/API here to resend the OTP
  };

  return (
    <SafeAreaView>
      <View className="bg-white px-4 w-screen pt-16 h-full flex flex-col justify-start">
        <View className="flex flex-row justify-between items-center mb-16">
          <View>
            <Text className="text-[35px] font-semibold">Enter OTP</Text>
          </View>
        </View>
        <TextInputFormField
          control={form.control}
          type="phone-pad"
          name="otp"
          label="OTP"
          autoCapitalize="none"
        />

        <View className="mt-6 flex flex-col items-center justify-center">
          <MylopawsTextButton
            title="Proceed"
            onPress={form.handleSubmit(handleSubmit)}
            isLoading={form.formState.isSubmitting}
            disabled={!form.formState.isValid}
            className="mb-4"
          />

          {enableTimer && isTimerActive && (
            <Text className="text-center text-[#505050]">
              {String(Math.floor(timer / 60)).padStart(2, '0')}:
              {String(timer % 60).padStart(2, '0')}
            </Text>
          )}

          {enableTimer && !isTimerActive && (
            <MylopawsTextButton
              title="Resend OTP"
              variant="link"
              onPress={handleResendOtp}
              className="mt-4"
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
