import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../styles/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function CircularProgress({
  progress = 0.33, // 0 to 1
  onPress,
  size = 70,
  strokeWidth = 3,
}) {
  const animatedValue = useRef(new Animated.Value(progress)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: progress,
      duration: 350,
      useNativeDriver: true, // Animating SVG props via Animated works smoothly
    }).start();
  }, [progress]);

  // SVG parameters
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={[
          styles.button,
          {
            width: size - 12,
            height: size - 12,
            borderRadius: (size - 12) / 2,
          },
        ]}
      >
        <Ionicons name="chevron-forward" size={24} color={COLORS.primary} />
      </TouchableOpacity>

      {/* SVG circular progress ring */}
      <Svg
        width={size}
        height={size}
        style={styles.svg}
      >
        {/* Background track circle (very faint white) */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.25)"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Foreground animated progress circle (bright white) */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={COLORS.white}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          // Rotate 270 degrees to start the progress from the top center
          origin={`${size / 2}, ${size / 2}`}
          rotation={-90}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  button: {
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  svg: {
    position: 'absolute',
    transform: [{ rotate: '0deg' }],
  },
});
