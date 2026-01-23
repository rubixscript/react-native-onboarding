import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, ScrollView } from 'react-native';
import Animated, { FadeIn, FadeInDown, withSpring, useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable } from 'react-native';
import { OnboardingTheme } from '../types';

interface ChipOption {
  id: string;
  label: string;
  icon?: string;
  category?: string;
  value: any;
}

interface ChipSelectionSlideData {
  id: string;
  type: 'chip-selection';
  title?: string;
  description?: string;
  question: string;
  chips: ChipOption[];
  multiSelect?: boolean;
  minSelections?: number;
  maxSelections?: number;
  required?: boolean;
  categoryColors?: Record<string, { background: string; text: string; border?: string }>;
  backgroundColor?: string;
  gradientColors?: string[];
  onSubmit?: (selectedValues: any[]) => void;
}

interface ChipSelectionSlideProps {
  data: ChipSelectionSlideData;
  theme: OnboardingTheme;
  darkMode?: boolean;
  onSubmit?: (data: Record<string, any>) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ChipSelectionSlide: React.FC<ChipSelectionSlideProps> = ({ data, theme, darkMode, onSubmit }) => {
  const { question, chips, multiSelect = false, minSelections = 1, maxSelections, required = true, categoryColors, title, description, gradientColors } = data;
  const [selectedValues, setSelectedValues] = useState<any[]>([]);

  const toggleSelection = (value: any) => {
    if (!multiSelect) {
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

  const getChipColor = (chip: ChipOption, isSelected: boolean) => {
    if (isSelected) {
      return {
        background: theme.colors.primary,
        text: '#FFFFFF',
        border: theme.colors.primary,
      };
    }

    if (chip.category && categoryColors && categoryColors[chip.category]) {
      return {
        ...categoryColors[chip.category],
        border: categoryColors[chip.category].border || theme.colors.border,
      };
    }

    return {
      background: theme.colors.surface,
      text: theme.colors.text.primary,
      border: theme.colors.border,
    };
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

  // Group chips by category
  const groupedChips = useMemo(() => {
    if (!chips.some(c => c.category)) {
      return { '': chips };
    }

    const groups: Record<string, ChipOption[]> = {};
    chips.forEach(chip => {
      const category = chip.category || '';
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(chip);
    });
    return groups;
  }, [chips]);

  const progressText = multiSelect && maxSelections
    ? `${selectedValues.length}/${maxSelections} selected`
    : multiSelect
    ? `${selectedValues.length} selected`
    : null;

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
          {required && <Text style={styles.required}> *</Text>}
        </Animated.Text>
        {progressText && (
          <Animated.Text entering={FadeInDown.delay(300).duration(400)} style={styles.progressText}>
            {progressText}
          </Animated.Text>
        )}
      </View>

      {/* Chips */}
      <ScrollView
        style={styles.chipsContainer}
        contentContainerStyle={styles.chipsContent}
        showsVerticalScrollIndicator={false}
      >
        {Object.entries(groupedChips).map(([category, categoryChips], groupIndex) => (
          <View key={category || 'default'} style={styles.categoryGroup}>
            {category && (
              <Text style={styles.categoryLabel}>{category}</Text>
            )}
            <View style={styles.chipsRow}>
              {categoryChips.map((chip, index) => {
                const isSelected = selectedValues.includes(chip.value);
                const colors = getChipColor(chip, isSelected);
                const scale = useSharedValue(1);

                const animatedStyle = useAnimatedStyle(() => ({
                  transform: [{ scale: scale.value }],
                  backgroundColor: withTiming(colors.background, { duration: 200 }),
                  borderColor: withTiming(colors.border, { duration: 200 }),
                }));

                const textStyle = useAnimatedStyle(() => ({
                  color: withTiming(colors.text, { duration: 200 }),
                }));

                const handlePressIn = () => {
                  scale.value = withSpring(0.95, { damping: 15 });
                };

                const handlePressOut = () => {
                  scale.value = withSpring(1, { damping: 15 });
                };

                const delay = 400 + groupIndex * 100 + index * 50;

                return (
                  <AnimatedPressable
                    key={chip.id}
                    onPress={() => toggleSelection(chip.value)}
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    style={[
                      styles.chip,
                      animatedStyle,
                    ]}
                    entering={FadeInDown.delay(delay).duration(300).springify()}
                  >
                    {chip.icon && (
                      <Ionicons
                        name={chip.icon as any}
                        size={18}
                        color={isSelected ? '#FFFFFF' : theme.colors.text.secondary}
                        style={styles.chipIcon}
                      />
                    )}
                    <Animated.Text style={[styles.chipLabel, textStyle]}>
                      {chip.label}
                    </Animated.Text>
                    {isSelected && (
                      <Animated.View
                        entering={FadeIn.duration(200)}
                        style={styles.checkmarkContainer}
                      >
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      </Animated.View>
                    )}
                  </AnimatedPressable>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Submit Button */}
      <Animated.View entering={FadeInDown.delay(800).duration(400)} style={styles.footer}>
        <AnimatedPressable
          onPress={handleSubmit}
          disabled={isSubmitDisabled}
          style={[
            styles.submitButton,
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
  chipsContainer: {
    flex: 1,
  },
  chipsContent: {
    paddingBottom: 16,
  },
  categoryGroup: {
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 2,
    marginHorizontal: 6,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  chipIcon: {
    marginRight: 6,
  },
  chipLabel: {
    fontSize: 15,
    fontWeight: '500',
    marginRight: 4,
  },
  checkmarkContainer: {
    marginLeft: 4,
  },
  footer: {
    paddingTop: 16,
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
  submitButtonTextDisabled: {
    color: '#9CA3AF',
  },
});

export default ChipSelectionSlide;
