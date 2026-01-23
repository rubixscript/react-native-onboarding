import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { FadeIn, FadeInDown, withSpring, useSharedValue, useAnimatedStyle, withTiming, runOnJS } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OnboardingTheme } from '../types';

interface RatingLabel {
  value: number;
  label: string;
  emoji?: string;
}

interface RatingSlideData {
  id: string;
  type: 'rating';
  title?: string;
  description?: string;
  question: string;
  maxRating: number;
  defaultRating?: number;
  ratingType: 'stars' | 'emoji' | 'number';
  showLabels?: boolean;
  ratingLabels?: RatingLabel[];
  required?: boolean;
  backgroundColor?: string;
  gradientColors?: string[];
  onSubmit?: (rating: number) => void;
}

interface RatingSlideProps {
  data: RatingSlideData;
  theme: OnboardingTheme;
  darkMode?: boolean;
  onSubmit?: (data: Record<string, any>) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const EMOJI_MAP: Record<number, string> = {
  1: '😞',
  2: '🙁',
  3: '😐',
  4: '🙂',
  5: '😄',
};

const EMOJI_LABELS: Record<number, string> = {
  1: 'Terrible',
  2: 'Bad',
  3: 'Okay',
  4: 'Good',
  5: 'Excellent',
};

export const RatingSlide: React.FC<RatingSlideProps> = ({ data, theme, darkMode, onSubmit }) => {
  const { question, maxRating = 5, defaultRating = 0, ratingType = 'stars', showLabels = true, ratingLabels, title, description, gradientColors } = data;
  const [rating, setRating] = useState(defaultRating);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const scales = useSharedValue(
    Array.from({ length: maxRating }, () => 1)
  );

  const handleRatingPress = (value: number) => {
    setRating(value);
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit({ rating });
    } else if (data.onSubmit) {
      data.onSubmit(rating);
    }
  };

  const handlePressIn = (index: number) => {
    'worklet';
    const newScales = [...scales.value];
    newScales[index] = 1.3;
    scales.value = newScales;
  };

  const handlePressOut = (index: number) => {
    'worklet';
    const newScales = [...scales.value];
    newScales[index] = 1;
    scales.value = newScales;
  };

  const renderStars = () => {
    return Array.from({ length: maxRating }, (_, index) => {
      const value = index + 1;
      const isFilled = value <= (hoveredRating ?? rating);
      const scale = useSharedValue(1);

      const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scales.value[index] }],
      }));

      return (
        <AnimatedPressable
          key={value}
          onPressIn={() => handlePressIn(index)}
          onPressOut={() => handlePressOut(index)}
          onPress={() => handleRatingPress(value)}
          onPressInWeb={() => setHoveredRating(value)}
          onPressOutWeb={() => setHoveredRating(null)}
          style={animatedStyle}
          entering={FadeInDown.delay(400 + index * 50).duration(300).springify()}
        >
          <View style={styles.starContainer}>
            <Ionicons
              name={isFilled ? 'star' : 'star-outline'}
              size={48}
              color={isFilled ? '#FBBF24' : '#D1D5DB'}
            />
          </View>
        </AnimatedPressable>
      );
    });
  };

  const renderEmojis = () => {
    const emojiCount = Math.min(maxRating, 5);
    return Array.from({ length: emojiCount }, (_, index) => {
      const value = index + 1;
      const isSelected = value === rating;
      const scale = useSharedValue(1);

      const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: isSelected ? 1.2 : 1 }],
        opacity: withTiming(isSelected ? 1 : 0.5, { duration: 200 }),
      }));

      return (
        <AnimatedPressable
          key={value}
          onPress={() => handleRatingPress(value)}
          style={[styles.emojiContainer, animatedStyle]}
          entering={FadeInDown.delay(400 + index * 50).duration(300).springify()}
        >
          <LinearGradient
            colors={isSelected ? [theme.colors.primary, theme.colors.secondary] : ['transparent', 'transparent']}
            style={styles.emojiGradient}
          >
            <Text style={styles.emoji}>{EMOJI_MAP[value]}</Text>
          </LinearGradient>
        </AnimatedPressable>
      );
    });
  };

  const renderNumbers = () => {
    return Array.from({ length: maxRating }, (_, index) => {
      const value = index + 1;
      const isSelected = value === rating;

      const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: isSelected ? 1.1 : 1 }],
      }));

      return (
        <AnimatedPressable
          key={value}
          onPress={() => handleRatingPress(value)}
          style={animatedStyle}
          entering={FadeInDown.delay(400 + index * 50).duration(300).springify()}
        >
          <LinearGradient
            colors={isSelected ? [theme.colors.primary, theme.colors.secondary] : ['#F3F4F6', '#F3F4F6']}
            style={[styles.numberContainer, isSelected && styles.numberContainerSelected]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={[styles.numberText, isSelected && { color: '#FFFFFF' }]}>
              {value}
            </Text>
          </LinearGradient>
        </AnimatedPressable>
      );
    });
  };

  const getRatingLabel = () => {
    if (ratingLabels && ratingLabels.length > 0) {
      const label = ratingLabels.find(l => l.value === rating);
      return label?.label || '';
    }

    if (ratingType === 'emoji') {
      return EMOJI_LABELS[rating] || '';
    }

    const labels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    return labels[rating - 1] || '';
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

      {/* Rating Display */}
      <Animated.View entering={FadeInDown.delay(300).duration(400).springify()} style={styles.ratingContainer}>
        {ratingType === 'stars' && <View style={styles.starsWrapper}>{renderStars()}</View>}
        {ratingType === 'emoji' && <View style={styles.emojisWrapper}>{renderEmojis()}</View>}
        {ratingType === 'number' && <View style={styles.numbersWrapper}>{renderNumbers()}</View>}
      </Animated.View>

      {/* Rating Label */}
      {showLabels && rating > 0 && (
        <Animated.View
          entering={FadeInDown.delay(500).duration(400)}
          style={styles.labelContainer}
        >
          <Text style={[styles.ratingLabel, { color: theme.colors.primary }]}>
            {getRatingLabel()}
          </Text>
        </Animated.View>
      )}

      {/* Rating Labels (if provided) */}
      {ratingLabels && ratingLabels.length > 0 && ratingType === 'stars' && (
        <Animated.View
          entering={FadeInDown.delay(600).duration(400)}
          style={styles.labelsContainer}
        >
          {ratingLabels.map((label) => {
            const position = ((label.value - 1) / (maxRating - 1)) * 100;
            return (
              <View
                key={label.value}
                style={[styles.labelMarker, { left: `${position}%` }]}
              >
                <Text style={styles.labelMarkerText}>{label.label}</Text>
              </View>
            );
          })}
        </Animated.View>
      )}

      {/* Submit Button */}
      {rating > 0 && (
        <Animated.View entering={FadeInDown.delay(700).duration(400)} style={styles.footer}>
          <AnimatedPressable
            onPress={handleSubmit}
            style={styles.submitButton}
          >
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.secondary]}
              style={styles.submitButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.submitButtonText}>
                Continue
              </Text>
            </LinearGradient>
          </AnimatedPressable>
        </Animated.View>
      )}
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
  ratingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  starsWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  starContainer: {
    padding: 8,
  },
  emojisWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  emojiContainer: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  emojiGradient: {
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  emoji: {
    fontSize: 36,
  },
  numbersWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  numberContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  numberContainerSelected: {
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  numberText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#6B7280',
  },
  labelContainer: {
    alignItems: 'center',
    marginTop: 24,
    minHeight: 30,
  },
  ratingLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  labelsContainer: {
    width: '100%',
    height: 40,
    position: 'relative',
    marginTop: 24,
  },
  labelMarker: {
    position: 'absolute',
    transform: [{ translateX: -30 }],
    width: 60,
    alignItems: 'center',
  },
  labelMarkerText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 24,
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

export default RatingSlide;
