import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';

type TProps = {
  value: boolean;
  onChange: (val: boolean) => void;
  onColor?: string;
  offColor?: string;
  label?: string;
  labelStyle?: TextStyle;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleContainer: {
    width: 50,
    height: 30,
    marginLeft: 3,
    borderRadius: 15,
    justifyContent: 'center',
  },
  label: {
    marginRight: 2,
  },
  toggleWheelStyle: {
    width: 25,
    height: 25,
    backgroundColor: 'white',
    borderRadius: 12.5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2.5,
    elevation: 1.5,
  },
});
export const Switch: React.FC<TProps> = ({
  value,
  onChange,
  onColor = '#1FBF79',
  offColor = '#C8C8C8',
  label = '',
  labelStyle,
}) => {
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    if (value) {
      setIsEnabled(value);
    }
  }, [value]);

  const toggleSwitch = () => {
    setIsEnabled(!isEnabled);
    onChange(!isEnabled);
  };

  const animatedValue = new Animated.Value(0);

  const moveToggle = animatedValue.interpolate({
    inputRange: [-0.2, 0.9],
    outputRange: [0, 20],
  });

  const color = value ? onColor : offColor;

  animatedValue.setValue(value ? 0 : 1);

  Animated.timing(animatedValue, {
    toValue: value ? 1 : 0,
    duration: 100,
    easing: Easing.linear,
    useNativeDriver: false,
  }).start();

  return (
    <View style={styles.container}>
      {!!label && <Text style={[styles.label, labelStyle]}>{label}</Text>}

      <TouchableOpacity onPress={toggleSwitch} activeOpacity={1}>
        <View style={[styles.toggleContainer, { backgroundColor: color }]}>
          <Animated.View
            style={[styles.toggleWheelStyle, { marginLeft: moveToggle }]}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};
