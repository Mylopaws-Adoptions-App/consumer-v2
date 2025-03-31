import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import SlideButton from 'rn-slide-button/src/components/SlideButton';
import { theme } from '@/styles/theme';
import { Image } from 'expo-image';
import Cash from '@/assets/images/others/cash.png';

const INR = '₹';
const USD = '$';

export default function BookingPaymentScreen() {
  const cartSummary = {
    price: {
      currency: 'INR',
      bookingAmount: 150,
      totalAmount: 800,
      discountAmount: 200,
      discount: 25,
      finalAmount: 600,
      payableNow: 150,
      payableLater: 450,
    },
  };
  const Currency = INR;
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-4 pt-4">
        {/* Yellow Card with Booking Amount */}
        <View className="bg-yellow-200 rounded-xl p-4 flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-gray-800 font-medium mb-1">
              Booking Amount
            </Text>
            <Text className="text-green-700 text-3xl font-bold">{`${Currency}${cartSummary.price.bookingAmount}`}</Text>
          </View>
          <View className="bg-white/80 p-3 rounded-lg">
            <View className="w-10 h-10 bg-white rounded-full items-center justify-center">
              <View className="w-10 h-10">
                {/* Simple wallet icon */}
                <Image
                  style={{
                    height: '100%',
                    width: '100%',
                  }}
                  source={Cash}
                  contentFit="cover"
                  transition={1000}
                />
              </View>
            </View>
          </View>
        </View>
        {/* Payment Details */}
        <View className="mb-6 p-4 container">
          <View className="flex-row justify-between py-3">
            <Text className="text-gray-800">Booking Amount</Text>
            <Text className="text-gray-800 font-medium">{`${Currency}${cartSummary.price.bookingAmount}`}</Text>
          </View>

          <View className="flex-row justify-between py-3">
            <Text className="text-gray-800">Total Amount</Text>
            <Text className="text-gray-800 font-medium">{`${Currency}${cartSummary.price.totalAmount}`}</Text>
          </View>

          <View className="flex-row justify-between py-3">
            <Text className="text-gray-800">Discount</Text>
            <Text className="text-green-700 font-medium">{`- ${Currency}${cartSummary.price.discountAmount}`}</Text>
          </View>

          <View className="h-px bg-gray-200 my-3" />

          <View className="flex-row justify-between py-2">
            <Text className="text-purple-900 font-semibold">
              Total Amount Payable
            </Text>
            <Text className="text-purple-900 font-semibold">{`${Currency}${cartSummary.price.finalAmount}`}</Text>
          </View>
          <View className="flex-row justify-between py-2">
            <Text className="text-purple-900 font-semibold">Payable Now</Text>
            <Text className="text-purple-900 font-semibold">{`${Currency}${cartSummary.price.payableNow}`}</Text>
          </View>
          <View className="flex-row justify-between py-2">
            <Text className="text-purple-900 font-semibold">Payable Later</Text>
            <Text className="text-purple-900 font-semibold">{`${Currency}${cartSummary.price.payableLater}`}</Text>
          </View>
        </View>
        {/* Bottom spacer */}
        <View className="flex-1" />
        <SlideButton
          icon={<ChevronRight />}
          containerStyle={{
            backgroundColor: theme.colors.primary.DEFAULT,
          }}
          padding={0}
          underlayStyle={{
            backgroundColor: theme.colors.success.DEFAULT,
          }}
          titleStyle={{
            fontSize: 20,
            fontWeight: 'semibold',
          }}
          borderRadius={10}
          title="Slide to Pay"
          autoReset={true}
          autoResetDelay={3000}
          onSlideEnd={() => {
            console.log('slide to Pay');
          }}
        />
      </View>
    </SafeAreaView>
  );
}
