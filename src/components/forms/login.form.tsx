import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useForm } from 'react-hook-form';
import { TextInputFormField } from '@/components/ui/text-input-form-field';
import { zodResolver } from '@hookform/resolvers/zod';

import { MylopawsTextButton } from '@/components/ui/text-button';
import { LoginFormData, loginFormSchema } from '@/lib/zod';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OtpInputForm } from './otp-input.form';

export function LoginForm() {
  const [showOtpForm, setShowOtpForm] = useState(false);
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      phone: '',
    },
  });
  const onSubmit = async (data: LoginFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log('Form submitted:', data);
      setShowOtpForm(true);
    } catch (error) {
      console.error('Submission error:', error);
    }
  };
  if (showOtpForm) {
    return (
      <OtpInputForm
        onSubmit={function (code: string): void {
          console.log(code);
          setShowOtpForm(false);
        }}
        // enableTimer={false}
      />
    );
  }
  return (
    <SafeAreaView>
      <View className="bg-white px-4 w-screen pt-16 h-full flex flex-col justify-start">
        <View className="flex flex-row justify-between items-center mb-16">
          <View>
            <Text className="text-[35px] font-semibold">Sign In</Text>
          </View>
          <MylopawsTextButton
            title="Sign Up"
            variant="link"
            onPress={() => {
              router.replace('/(auth)/sign-up');
            }}
          />
        </View>
        <TextInputFormField
          control={form.control}
          type="phone-pad"
          name="phone"
          label="Phone Number"
          autoCapitalize="none"
        />

        <View className="mt-6 flex flex-col items-center">
          <MylopawsTextButton
            title="Get OTP"
            onPress={form.handleSubmit(onSubmit)}
            isLoading={form.formState.isSubmitting}
            disabled={!form.formState.isValid}
            className="mb-4"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
