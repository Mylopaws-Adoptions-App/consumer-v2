import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { TextInputFormField } from '@/components/ui/text-input-form-field';
import { zodResolver } from '@hookform/resolvers/zod';

import { MylopawsTextButton } from '@/components/ui/text-button';
import { LoginFormData, loginFormSchema } from '@/lib/zod';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OtpInputForm } from './otp-input.form';
import { isClerkAPIResponseError, useSignIn } from '@clerk/clerk-expo';
import { PhoneCodeFactor, SignInFirstFactor } from '@clerk/types';

export function LoginForm() {
  const { isLoaded, signIn, setActive } = useSignIn();
  const [showOtpForm, setShowOtpForm] = useState(false);
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      phone: '',
    },
  });
  const onSubmit = async (data: LoginFormData) => {
    try {
      if (!isLoaded && !signIn) return;
      const { supportedFirstFactors } = await signIn.create({
        identifier: data.phone,
      });

      // Filter the returned array to find the 'phone_code' entry
      const isPhoneCodeFactor = (
        factor: SignInFirstFactor
      ): factor is PhoneCodeFactor => {
        return factor.strategy === 'phone_code';
      };
      const phoneCodeFactor = supportedFirstFactors?.find(isPhoneCodeFactor);

      if (phoneCodeFactor) {
        const { phoneNumberId } = phoneCodeFactor;

        // Send the OTP code to the user
        await signIn.prepareFirstFactor({
          strategy: 'phone_code',
          phoneNumberId,
        });

        setShowOtpForm(true);
      }
    } catch (error) {
      if (isClerkAPIResponseError(error)) {
        if (
          error.errors.some((val) => val.code === 'form_identifier_not_found')
        ) {
          form.setError('phone', {
            message: "Couldn't find your account.",
          });
        }
        console.log('Clerk Error', JSON.stringify(error, null, 4));
        return;
      }
      console.error('Submission error:', error);
    }
  };

  async function handleVerification(code: string) {
    try {
      if (!isLoaded && !signIn) return;
      const signInAttempt = await signIn.attemptFirstFactor({
        strategy: 'phone_code',
        code,
      });

      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId });

        router.push('/');
      } else {
        console.error(signInAttempt);
      }
    } catch (error) {
      if (isClerkAPIResponseError(error)) {
        if (error.errors.some((val) => val.code === 'form_code_incorrect')) {
          setShowOtpForm(false);
          Alert.alert(
            'Incorrct OTP',
            'Please Enter the OTP that you recieved in your SMS'
          );
        }
        console.log('Clerk Error', JSON.stringify(error, null, 4));
        return;
      }
      throw error;
    }
  }

  if (showOtpForm) {
    return <OtpInputForm onSubmit={handleVerification} />;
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
