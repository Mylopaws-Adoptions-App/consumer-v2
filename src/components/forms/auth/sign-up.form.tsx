import React, { useState } from 'react';
import { View, Text, Image, TouchableWithoutFeedback } from 'react-native';
import { useForm } from 'react-hook-form';
import { TextInputFormField } from '@/components/ui/text-input-form-field';
import { zodResolver } from '@hookform/resolvers/zod';

import { MylopawsTextButton } from '@/components/ui/text-button';
import { SignupFormData, signupFormSchema } from '@/lib/zod';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { preferredOptionsLabels } from '@/constants/labels';
import { cn } from '@/lib/tw-utils';
import { OtpInputForm } from './otp-input.form';
import { ClerkAPIError } from '@clerk/types';
import { isClerkAPIResponseError, useSignUp } from '@clerk/clerk-expo';

export function SignupForm() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [showOtpForm, setShowOtpForm] = useState(false);
  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      preference: undefined,
    },
  });

  // Submit Function for Signup Form
  const onSubmit = async (data: SignupFormData) => {
    try {
      if (!isLoaded && !signUp) return;
      await signUp.create({
        phoneNumber: data.phone,
        firstName: data.name,
      });
      await signUp.preparePhoneNumberVerification();
      setShowOtpForm(true);
    } catch (error) {
      if (isClerkAPIResponseError(error)) {
        if (error.errors.some((val) => val.code === 'form_identifier_exists')) {
          form.setError('phone', {
            message: 'That phone number is taken. Please try another.',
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
      if (!isLoaded && !signUp) return;
      const signInAttempt = await signUp.attemptPhoneNumberVerification({
        code,
      });
      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId });

        router.push('/');
      } else {
        console.error(signInAttempt);
      }
    } catch (err) {
      console.error('Error:', JSON.stringify(err, null, 2));
    }
    console.log(code);
    setShowOtpForm(false);
  }

  async function handleResendOtpCode() {
    try {
      if (!isLoaded && !signUp) return;
      await signUp.preparePhoneNumberVerification();
    } catch (error) {
      console.error('Submission error:', error);
    }
  }

  const preferenceSelectionError = form.getFieldState('preference').error;
  if (showOtpForm) {
    return (
      <OtpInputForm
        onSubmit={handleVerification}
        handleResend={handleResendOtpCode}
      />
    );
  }
  return (
    <SafeAreaView>
      <View className="bg-white px-6 w-full h-full flex flex-col justify-center gap-10">
        <View>
          <View className="flex flex-row justify-between items-center">
            <View>
              <Text className="text-[35px] font-semibold tracking-widest">
                Sign Up
              </Text>
            </View>
            <MylopawsTextButton
              title="Sign In"
              variant="link"
              onPress={() => {
                router.replace('/(auth)/login');
              }}
            />
          </View>
          <View className="flex flex-row justify-between items-center my-4">
            <Text
              className={cn(
                'text-[14px] text-[#505050] font-montserrat w-min tracking-widest',
                preferenceSelectionError && 'text-error'
              )}
            >
              Please Select your preference
            </Text>
            {preferenceSelectionError?.message === 'Required' && (
              <Text className="text-[12px] text-error font-montserrat">
                * {preferenceSelectionError?.message}
              </Text>
            )}
          </View>

          <View className="flex flex-row w-full justify-between mt-4 ">
            {Object.values(preferredOptionsLabels).map((labelValue) => {
              const isSelected = form.watch('preference') === labelValue.value;
              return (
                <TouchableWithoutFeedback
                  key={labelValue.value}
                  onPress={() => {
                    form.setValue('preference', labelValue.value);
                  }}
                >
                  <View
                    style={{
                      shadowColor: '#000',
                    }}
                    className={cn(
                      'bg-white shadow-xl flex flex-col items-center justify-center size-[115px] rounded-2xl gap-3',
                      isSelected && 'border-primary border-2'
                    )}
                  >
                    <View
                      className={cn(
                        'size-[50px] rounded-full flex justify-center items-center',
                        labelValue.avatarBackgroundTheme
                      )}
                    >
                      <Image
                        source={labelValue.avatarImage}
                        className="w-10 h-10"
                      />
                    </View>
                    <Text
                      className={cn(
                        'text-[14px] text-[#838383] tracking-widest',
                        isSelected && 'text-primary font-bold'
                      )}
                    >
                      {labelValue.label}
                    </Text>
                  </View>
                </TouchableWithoutFeedback>
              );
            })}
          </View>
        </View>
        <View>
          <TextInputFormField
            control={form.control}
            name="name"
            label="Name"
            autoCapitalize="none"
          />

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
      </View>
    </SafeAreaView>
  );
}
