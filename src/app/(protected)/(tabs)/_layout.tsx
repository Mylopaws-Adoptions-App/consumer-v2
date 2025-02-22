import { Tabs } from 'expo-router';
import { Text, View } from 'react-native';
import { SvgProps } from 'react-native-svg';

import { icons } from '@/constants/icons';
import { cn } from '@/lib/tw-utils';

const TabIcon = (props: {
  icon: React.FC<SvgProps>;
  focussedIcon?: React.FC<SvgProps>;
  focused: boolean;
  title: string;
}) => (
  <View
    className={cn(
      'flex flex-col w-[80px] h-[36px] justify-end items-center rounded-full',
      props.focused && 'scale-105'
    )}
  >
    {props.focused && props.focussedIcon ? (
      <props.focussedIcon />
    ) : (
      <props.icon color="black" />
    )}
    <Text className={cn('text-black', props.focused && 'text-primary')}>
      {props.title}
    </Text>
  </View>
);

export default function MainTabLayout() {
  return (
    <Tabs
      initialRouteName="mart"
      screenOptions={{
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'white',
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
        tabBarIconStyle: {},
        tabBarStyle: {
          paddingHorizontal: 12,
          height: 80,
          width: 'auto',
          paddingBottom: 0,
          paddingTop: 20,
          flexDirection: 'row',
        },
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.profile}
              focussedIcon={icons.profileFilled}
              focused={focused}
              title={'Profile'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="mart"
        options={{
          title: 'Mart',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.market}
              focussedIcon={icons.marketFilled}
              focused={focused}
              title={'Mart'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="rescue"
        options={{
          title: 'Rescue',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.paw}
              focussedIcon={icons.pawsFilled}
              focused={focused}
              title={'Rescue'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.orders}
              focussedIcon={icons.ordersFilled}
              focused={focused}
              title={'Orders'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          headerShown: false,

          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.chat}
              focussedIcon={icons.chatFilled}
              focused={focused}
              title={'Chat'}
            />
          ),
        }}
      />
    </Tabs>
  );
}
