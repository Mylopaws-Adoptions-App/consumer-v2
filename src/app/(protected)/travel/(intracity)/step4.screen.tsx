import { Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { Check } from 'lucide-react-native';
import { router } from 'expo-router';

export default function IntracityStep4Screen() {
  const [termsAccepted, setTermsAccepted] = useState(false);

  const toggleTermsAccepted = () => {
    setTermsAccepted(!termsAccepted);
  };

  const handleProceed = () => {
    router.navigate('/(protected)/travel/(intracity)/step5.screen');
  };

  return (
    <View className="flex-1 bg-gray-100">
      <View className="p-4 justify-between flex-1 pb-10">
        <View className="pt-4 pb-10">
          <Text className="text-center font-bold pt-3 h-10 items-center text-3xl tracking-widest  text-black mb-4 leading-5">
            Terms and Conditions
          </Text>
          <Text className="text-xl tracking-widest  text-gray-800 mb-4 leading-5">
            Vehicle availability might affect time and price
          </Text>

          <Text className="text-xl tracking-widest  text-gray-800 mb-4 leading-5">
            Kindly avoid feeding your pet in the car.
          </Text>

          <Text className="text-xl tracking-widest  text-gray-800 mb-4 leading-5">
            Ensure your pet has been fed at least 4 hours before transportation
          </Text>

          <Text className="text-xl tracking-widest  text-gray-800 mb-4 leading-5">
            Our drivers do not handle pets unless pre-informed.
            Customers/Boarders are required to onboard or deboard the pet from
            the vehicle. We will charge waiting fees for the cab partner if the
            partner has to wait for onboarding/deboarding
          </Text>

          <Text className="text-xl tracking-widest  text-gray-800 mb-4 leading-5">
            Body harnesses and leashes are a must. Our cab partners will not
            carry them.
          </Text>

          <Text className="text-xl tracking-widest  text-gray-800 mb-4 leading-5">
            Pets should be allowed to pee or poop before entering the vehicle
          </Text>

          <Text className="text-xl tracking-widest  text-gray-800 mb-4 leading-5">
            Mylopaws tries its best to serve clean & fun rides. Please help us
            with your feedback to continue improving
          </Text>
        </View>

        <View>
          <TouchableOpacity
            className="flex-row items-center mb-6"
            onPress={toggleTermsAccepted}
            activeOpacity={0.7}
          >
            <View
              className={`w-[22px] h-[22px] rounded border border-emerald-600 mr-2.5 justify-center items-center ${termsAccepted ? 'bg-emerald-600' : 'bg-white'}`}
            >
              {termsAccepted && <Check size={16} color="white" />}
            </View>
            <Text className="text-xl tracking-widest  text-gray-800 font-medium">
              Agree to our Terms & Conditions
            </Text>
          </TouchableOpacity>

          <MylopawsTextButton
            onPress={handleProceed}
            disabled={!termsAccepted}
            title="Proceed"
          />
        </View>
      </View>
    </View>
  );
}
