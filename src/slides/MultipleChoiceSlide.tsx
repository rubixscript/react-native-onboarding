import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, ScrollView } from 'react-native';
import Animated, { FadeIn, FadeInDown, withSpring, useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Ionicons, MaterialIcons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable } from 'react-native';
import { OnboardingTheme } from '../types';

interface ChoiceOption {
  id: string;
  label: string;
  icon?: {
    name: string;
    type?: 'ionicons' | 'material' | 'material-community' | 'font-awesome';
    color?: string;
  };
  value: any;
}

interface MultipleChoiceSlideData {
  id: string;
  type: 'multiple-choice';
  title?: string;
  description?: string;
  question: string;
  options: ChoiceOption[];
  mode: 'single' | 'multiple';
  required?: boolean;
  minSelections?: number;
  maxSelections?: number;
  backgroundColor?: string;
  gradientColors?: string[];
  onSubmit?: (selectedValues: any[]) => void;
}

interface MultipleChoiceSlideProps {
  data: MultipleChoiceSlideData;
  theme: OnboardingTheme;
  darkMode?: boolean;
  onSubmit?: (data: Record<string, any>) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const MultipleChoiceSlide: React.FC<MultipleChoiceSlideProps> = ({ data, theme, darkMode, onSubmit }) => {
  const { question, options, mode, required = true, minSelections = 1, maxSelections, title, description, gradientColors } = data;
  const [selectedValues, setSelectedValues] = useState<any[]>([]);

  const toggleSelection = (value: any) => {
    if (mode === 'single') {
      setSelectedValues([value]);
    } else {
      setSelectedValues(prev => {
        const isSelected = prev.includes(value);
        if (isSelected) {
          return prev.filter(v => v !== value);
        } else {
          if (maxSelections && prev.length >= maxSelections) {
            return prev;
          }
          return [...prev, value];
        }
      });
    }
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit({ selectedValues });
    } else if (data.onSubmit) {
      data.onSubmit(selectedValues);
    }
  };

  const isSubmitDisabled = required && selectedValues.length < minSelections;

  const renderIcon = (icon: ChoiceOption['icon']) => {
    if (!icon) return null;

    const iconProps = {
      name: icon.name as any,
      size: 24,
      color: icon.color || theme.colors.primary,
    };

    switch (icon.type) {
      case 'material':
        return <MaterialIcons {...iconProps} />;
      case 'material-community':
        return <MaterialCommunityIcons {...iconProps} />;
      case 'font-awesome':
        return <FontAwesome {...iconProps} />;
      case 'ionicons':
      default:
        return <Ionicons {...iconProps} />;
    }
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

  const progressText = mode === 'multiple' && maxSelections
    ? `${selectedValues.length}/${maxSelections} selected`
    : mode === 'multiple'
    ? `${selectedValues.length} selected`
    : null;

  const content = (
    <View style={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        {title && (
          <Animated.Text entering={FadeInDown.duration(400)} style={styles.title}>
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
          {required && <Text style={styles.required}> *</Text>}
        </Animated.Text>
        {progressText && (
          <Animated.Text entering={FadeInDown.delay(300).duration(400)} style={styles.progressText}>
            {progressText}
          </Animated.Text>
        )}
      </View>

      {/* Options */}
      <ScrollView
        style={styles.optionsContainer}
        contentContainerStyle={styles.optionsContent}
        showsVerticalScrollIndicator={false}
      >
        {options.map((option, index) => {
          const isSelected = selectedValues.includes(option.value);
          const scale = useSharedValue(1);

          const animatedStyle = useAnimatedStyle(() => ({
            transform: [{ scale: scale.value }],
          }));

          const handlePressIn = () => {
            scale.value = withSpring(0.97, { damping: 15 });
          };

          const handlePressOut = () => {
            scale.value = withSpring(1, { damping: 15 });
          };

          return (
            <AnimatedPressable
              key={option.id}
              onPress={() => toggleSelection(option.value)}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={[
                styles.optionCard,
                isSelected && styles.optionCardSelected,
                isSelected && { borderColor: theme.colors.primary },
                animatedStyle,
              ]}
              entering={FadeInDown.delay(400 + index * 50).duration(300).springify()}
            >
              <View style={styles.optionContent}>
                {option.icon && (
                  <View style={[styles.iconContainer, isSelected && { backgroundColor: `${theme.colors.primary}15` }]}>
                    {renderIcon(option.icon)}
                  </View>
                )}
                <Text style={[styles.optionLabel, isSelected && { color: theme.colors.primary }]}>
                  {option.label}
                </Text>
              </View>
              <View style={[styles.selectionIndicator, isSelected && { backgroundColor: theme.colors.primary }]}>
                {isSelected && (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                )}
              </View>
            </AnimatedPressable>
          );
        })}
      </ScrollView>

      {/* Submit Button */}
      <Animated.View entering={FadeInDown.delay(600).duration(400)} style={styles.footer}>
        <AnimatedPressable
          onPress={handleSubmit}
          disabled={isSubmitDisabled}
          style={[
            styles.submitButton,
            isSubmitDisabled && styles.submitButtonDisabled,
            !isSubmitDisabled && { backgroundColor: theme.colors.primary },
          ]}
        >
          <LinearGradient
            colors={isSubmitDisabled ? ['#E5E7EB', '#E5E7EB'] : [theme.colors.primary, theme.colors.secondary]}
            style={styles.submitButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={[styles.submitButtonText, isSubmitDisabled && styles.submitButtonTextDisabled]}>
              Continue
            </Text>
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
    marginBottom: 24,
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
    marginBottom: 8,
  },
  required: {
    color: '#EF4444',
  },
  progressText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
  optionsContainer: {
    flex: 1,
  },
  optionsContent: {
    paddingBottom: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  optionCardSelected: {
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    flex: 1,
  },
  selectionIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    paddingTop: 16,
  },
  submitButton: {
    borderRadius: 16,
    overflow: 'hidden',
    height: 56,
  },
  submitButtonDisabled: {
    opacity: 0.5,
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
  submitButtonTextDisabled: {
    color: '#9CA3AF',
  },
});

export default MultipleChoiceSlide;
