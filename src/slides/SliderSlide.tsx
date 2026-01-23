import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, Dimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown, withSpring, useSharedValue, useAnimatedStyle, withTiming, runOnJS } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable } from 'react-native';
import { OnboardingTheme } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SliderSlideData {
  id: string;
  type: 'slider';
  title?: string;
  description?: string;
  question: string;
  min: number;
  max: number;
  step?: number;
  defaultValue?: number;
  showValue?: boolean;
  valueDisplay?: 'number' | 'emoji' | 'icon' | 'custom';
  valueLabels?: { value: number; label: string; emoji?: string; icon?: string }[];
  unit?: string;
  backgroundColor?: string;
  gradientColors?: string[];
  onSubmit?: (value: number) => void;
}

interface SliderSlideProps {
  data: SliderSlideData;
  theme: OnboardingTheme;
  darkMode?: boolean;
  onSubmit?: (data: Record<string, any>) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const SLIDER_WIDTH = SCREEN_WIDTH - 80;

export const SliderSlide: React.FC<SliderSlideProps> = ({ data, theme, darkMode, onSubmit }) => {
  const { question, min, max, step = 1, defaultValue = min, showValue = true, valueDisplay = 'number', valueLabels, unit, title, description, gradientColors } = data;
  const [value, setValue] = useState(defaultValue);

  const thumbPosition = useSharedValue(((defaultValue - min) / (max - min)) * SLIDER_WIDTH);
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.9, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handleSliderPress = (event: any) => {
    const { locationX } = event.nativeEvent;
    const sliderStart = (SCREEN_WIDTH - SLIDER_WIDTH) / 2;
    const newX = Math.max(0, Math.min(SLIDER_WIDTH, locationX - sliderStart));
    thumbPosition.value = withTiming(newX, { duration: 100 });

    const newValue = Math.round((min + (newX / SLIDER_WIDTH) * (max - min)) / step) * step;
    const clampedValue = Math.max(min, Math.min(max, newValue));
    runOnJS(setValue)(clampedValue);
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit({ value });
    } else if (data.onSubmit) {
      data.onSubmit(value);
    }
  };

  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: thumbPosition.value }],
  }));

  const fillWidth = useAnimatedStyle(() => ({
    width: thumbPosition.value + 16,
  }));

  const getValueDisplay = () => {
    if (valueLabels && valueLabels.length > 0) {
      const label = valueLabels.find(l => l.value === value);
      if (label) {
        if (valueDisplay === 'emoji' && label.emoji) {
          return label.emoji;
        }
        if (valueDisplay === 'icon' && label.icon) {
          return label.icon;
        }
        return label.label;
      }
    }

    if (valueDisplay === 'emoji') {
      const emojiMap: Record<number, string> = {
        1: '😞',
        2: '🙁',
        3: '😐',
        4: '🙂',
        5: '😄',
      };
      return emojiMap[value] || value.toString();
    }

    return `${value}${unit || ''}`;
  };

  const containerStyle = useMemo(() => {
    const styles: any = {
      flex: 1,
    };

    if (data.backgroundColor) {
      styles.backgroundColor = data.backgroundColor;
    } else if (gradientColors && gradientColors.length > 0) {
      // Will use LinearGradient
    } else {
      styles.backgroundColor = theme.colors.background;
    }

    return styles;
  }, [data, theme]);

  const questionStyle = useMemo(() => ({
    ...styles.question,
    color: gradientColors?.length ? theme.colors.text.primary : theme.colors.text.primary,
  }), [gradientColors, theme]);

  const content = (
    <View style={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        {title && (
          <Animated.Text entering={FadeIn.duration(400)} style={styles.title}>
            {title}
          </Animated.Text>
        )}
        {description && (
          <Animated.Text entering={FadeInDown.delay(100).duration(400)} style={styles.description}>
            {description}
          </Animated.Text>
        )}
        <Animated.Text entering={FadeInDown.delay(200).duration(400)} style={questionStyle}>
          {question}
        </Animated.Text>
      </View>

      {/* Value Display */}
      {showValue && (
        <Animated.View
          entering={FadeInDown.delay(300).duration(400).springify()}
          style={styles.valueContainer}
        >
          <Animated.Text style={[styles.valueText, { color: theme.colors.primary }]}>
            {getValueDisplay()}
          </Animated.Text>
          {valueLabels && valueLabels.find(l => l.value === value)?.label && (
            <Text style={styles.valueLabel}>
              {valueLabels.find(l => l.value === value)?.label}
            </Text>
          )}
        </Animated.View>
      )}

      {/* Slider */}
      <Animated.View entering={FadeInDown.delay(400).duration(400).springify()} style={styles.sliderContainer}>
        {/* Track */}
        <View style={styles.trackContainer}>
          {/* Background track */}
          <View style={styles.trackBackground} />

          {/* Filled track */}
          <Animated.View style={[styles.trackFill, fillWidth]}>
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.trackFillGradient}
            />
          </Animated.View>

          {/* Min/Max labels */}
          <Text style={styles.minLabel}>{min}</Text>
          <Text style={styles.maxLabel}>{max}</Text>

          {/* Touchable area */}
          <Pressable
            style={styles.touchArea}
            onPress={handleSliderPress}
          />

          {/* Thumb */}
          <Animated.View style={[styles.thumb, thumbAnimatedStyle]}>
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.secondary]}
              style={styles.thumbGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.thumbInner} />
            </LinearGradient>
          </Animated.View>
        </View>
      </Animated.View>

      {/* Value Labels */}
      {valueLabels && valueLabels.length > 0 && (
        <Animated.View entering={FadeInDown.delay(500).duration(400)} style={styles.labelsContainer}>
          {valueLabels.map((label) => {
            const isSelected = label.value === value;
            const position = ((label.value - min) / (max - min)) * 100;

            return (
              <View
                key={label.value}
                style={[
                  styles.labelMarker,
                  { left: `${position}%` },
                ]}
              >
                <View style={[styles.labelDot, isSelected && { backgroundColor: theme.colors.primary }]} />
                <Text style={[styles.labelText, isSelected && { color: theme.colors.primary, fontWeight: '600' }]}>
                  {label.emoji || label.label}
                </Text>
              </View>
            );
          })}
        </Animated.View>
      )}

      {/* Submit Button */}
      <Animated.View entering={FadeInDown.delay(600).duration(400)} style={styles.footer}>
        <AnimatedPressable
          onPress={handleSubmit}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[styles.submitButton]}
        >
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.secondary]}
            style={styles.submitButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Animated.Text style={styles.submitButtonText}>
              Continue
            </Animated.Text>
          </LinearGradient>
        </AnimatedPressable>
      </Animated.View>
    </View>
  );

  if (gradientColors && gradientColors.length > 0) {
    return (
      <LinearGradient colors={gradientColors as any} style={StyleSheet.absoluteFillObject}>
        <View style={containerStyle}>{content}</View>
      </LinearGradient>
    );
  }

  return <View style={containerStyle}>{content}</View>;
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  valueContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  valueText: {
    fontSize: 48,
    fontWeight: '700',
    marginBottom: 8,
  },
  valueLabel: {
    fontSize: 16,
    color: '#6B7280',
  },
  sliderContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  trackContainer: {
    width: SLIDER_WIDTH,
    height: 60,
    justifyContent: 'center',
    position: 'relative',
  },
  trackBackground: {
    position: 'absolute',
    left: 8,
    right: 8,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
  },
  trackFill: {
    position: 'absolute',
    left: 8,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  trackFillGradient: {
    flex: 1,
  },
  minLabel: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  maxLabel: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  touchArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  thumb: {
    position: 'absolute',
    left: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  thumbGradient: {
    flex: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  labelsContainer: {
    width: SLIDER_WIDTH,
    alignSelf: 'center',
    height: 40,
    position: 'relative',
    marginBottom: 40,
  },
  labelMarker: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -20 }],
  },
  labelDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
    marginBottom: 4,
  },
  labelText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    width: 40,
  },
  footer: {
    marginTop: 'auto',
  },
  submitButton: {
    borderRadius: 16,
    overflow: 'hidden',
    height: 56,
  },
  submitButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});

export default SliderSlide;
