/**  METADATA
 * @component SimpleOnboardingScreen
 * @description A simple, beautiful onboarding screen with customizable slides, colors, and styling
 *
 * @props
 * - onComplete: (userData?: UserData) => void - Handler called when onboarding is finished with optional user data
 * - slides: SimpleSlide[] - Array of slides to display (optional, has default)
 * - showForm: boolean - Whether to show a form slide at the end (default: true)
 * - formFields: FormField[] - Custom form fields (optional, has default)
 * - allowSkipForm: boolean - Allow skipping the form (default: true)
 * - primaryColor: string - Primary color for buttons and active dots (default: '#FF6B6B')
 * - backgroundColor: string - Background color of the screen (default: '#F6F6F6')
 * - iconBackgroundColor: string - Background color for icon container (default: 'rgba(255, 107, 107, 0.1)')
 * - textColor: string - Color for titles (default: '#000000')
 * - descriptionColor: string - Color for descriptions (default: '#666666')
 * - inputBackgroundColor: string - Background color for form inputs (default: '#FFFFFF')
 * - inputBorderColor: string - Border color for form inputs (default: '#E0E0E0')
 * - buttonTextNext: string - Text for next button (default: 'Next')
 * - buttonTextDone: string - Text for done button (default: 'Get Started')
 * - buttonTextSkip: string - Text for skip button (default: 'Skip')
 * - buttonTextSubmit: string - Text for submit button (default: 'Get Started')
 * - testID?: string - Test identifier for testing
 *
 * @states
 * - currentIndex: number - Current onboarding screen index
 * - formData: UserData - Form data collected from user
 *
 * @features
 * - Step-by-step app introduction
 * - Interactive animations
 * - Feature highlights
 * - Progress indication
 * - User data collection (name, purpose)
 * - Skip functionality
 * - Fully customizable styling
 *
 * @dependencies
 * - react-native-reanimated: For animations
 * - @expo/vector-icons: For UI icons
 * - react-native components
 */

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  Platform,
  StatusBar,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export interface SimpleSlide {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

export interface FormField {
  key: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

export interface UserData {
  name?: string;
  purpose?: string;
  [key: string]: string | undefined;
}

const defaultSlides: SimpleSlide[] = [
  {
    id: '1',
    title: 'Focus Timer',
    description: 'Stay productive with our Pomodoro timer. Work in focused intervals for better results.',
    icon: 'timer-outline',
  },
  {
    id: '2',
    title: 'Task Management',
    description: 'Organize your tasks efficiently. Track progress and set priorities with ease.',
    icon: 'checkbox-marked-circle-outline',
  },
  {
    id: '3',
    title: 'Statistics',
    description: 'Monitor your productivity with detailed statistics and insights.',
    icon: 'chart-line',
  },
];

const defaultFormFields: FormField[] = [
  {
    key: 'name',
    label: 'What should we call you?',
    placeholder: 'Enter your name',
    autoCapitalize: 'words',
  },
  {
    key: 'purpose',
    label: 'What are you looking to use this app for?',
    placeholder: 'e.g., Focus on work, Study, Track goals...',
    multiline: true,
    autoCapitalize: 'sentences',
  },
];

interface SimpleOnboardingScreenProps {
  onComplete: (userData?: UserData) => Promise<void>;
  slides?: SimpleSlide[];
  showForm?: boolean;
  formFields?: FormField[];
  allowSkipForm?: boolean;
  primaryColor?: string;
  backgroundColor?: string;
  iconBackgroundColor?: string;
  textColor?: string;
  descriptionColor?: string;
  inputBackgroundColor?: string;
  inputBorderColor?: string;
  inputTextColor?: string;
  buttonTextNext?: string;
  buttonTextDone?: string;
  buttonTextSkip?: string;
  buttonTextSubmit?: string;
  testID?: string;
}

export default function SimpleOnboardingScreen({
  onComplete,
  slides = defaultSlides,
  showForm = true,
  formFields = defaultFormFields,
  allowSkipForm = true,
  primaryColor = '#FF6B6B',
  backgroundColor = '#F6F6F6',
  iconBackgroundColor = 'rgba(255, 107, 107, 0.1)',
  textColor = '#000000',
  descriptionColor = '#666666',
  inputBackgroundColor = '#FFFFFF',
  inputBorderColor = '#E0E0E0',
  inputTextColor = '#000000',
  buttonTextNext = 'Next',
  buttonTextDone = 'Get Started',
  buttonTextSkip = 'Skip',
  buttonTextSubmit = 'Get Started',
  testID,
}: SimpleOnboardingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [formData, setFormData] = useState<UserData>({});
  const flatListRef = useRef<FlatList>(null);

  // Create display data: info slides + optional form slide
  const displaySlides = showForm
    ? [...slides, { id: 'form', type: 'form' } as any]
    : slides;

  const totalSlides = displaySlides.length;
  const isLastSlide = currentIndex === totalSlides - 1;
  const isFormSlide = showForm && isLastSlide;

  const renderInfoSlide = ({ item }: { item: SimpleSlide }) => (
    <View style={styles.slide}>
      <Animated.View
        entering={FadeIn.duration(500)}
        style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}
      >
        <MaterialCommunityIcons
          name={item.icon}
          size={80}
          color={textColor}
        />
      </Animated.View>
      <Text style={[styles.title, { color: textColor }]}>
        {item.title}
      </Text>
      <Text style={[styles.description, { color: descriptionColor }]}>
        {item.description}
      </Text>
    </View>
  );

  const renderFormSlide = () => (
    <KeyboardAvoidingView
      style={styles.slide}
      behavior="padding"
      keyboardVerticalOffset={100}
    >
      <ScrollView
        style={styles.formContainer}
        contentContainerStyle={styles.formContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeIn.duration(500)}
          style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}
        >
          <MaterialCommunityIcons
            name="account-outline"
            size={80}
            color={textColor}
          />
        </Animated.View>
        <Text style={[styles.title, { color: textColor }]}>
          Let's Get Started
        </Text>
        <Text style={[styles.formDescription, { color: descriptionColor }]}>
          Tell us a bit about yourself (optional)
        </Text>

        {formFields.map((field) => (
          <View key={field.key} style={styles.inputWrapper}>
            <Text style={[styles.inputLabel, { color: textColor }]}>
              {field.label}
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBackgroundColor,
                  borderColor: inputBorderColor,
                  color: inputTextColor,
                },
              ]}
              placeholder={field.placeholder}
              placeholderTextColor="#999999"
              value={formData[field.key] || ''}
              onChangeText={(text) => setFormData({ ...formData, [field.key]: text })}
              multiline={field.multiline}
              numberOfLines={field.multiline ? 4 : 1}
              autoCapitalize={field.autoCapitalize || 'sentences'}
            />
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );

  const renderSlide = ({ item, index }: { item: any; index: number }) => {
    if (item.type === 'form') {
      return renderFormSlide();
    }
    return renderInfoSlide({ item });
  };

  const handleNext = () => {
    if (currentIndex < totalSlides - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
      setCurrentIndex(currentIndex + 1);
    } else {
      // Submit form data
      onComplete(formData);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const isFormDataValid = () => {
    return true; // Form is optional, so always valid
  };

  return (
    <SafeAreaView testID={testID} style={[styles.container, { backgroundColor }]} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <FlatList
        ref={flatListRef}
        data={displaySlides}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        scrollEnabled={!isFormSlide}
      />

      <BlurView
        intensity={80}
        tint="light"
        style={styles.footer}
      >
        <View style={styles.footerContent}>
          {isFormSlide && allowSkipForm ? (
            <TouchableOpacity
              style={styles.skipButton}
              onPress={handleSkip}
            >
              <Text style={[styles.skipButtonText, { color: descriptionColor }]}>
                {buttonTextSkip}
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.pagination}>
              {displaySlides.slice(0, showForm ? totalSlides - 1 : totalSlides).map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.paginationDot,
                    index === currentIndex && styles.paginationDotActive,
                    index === currentIndex && { backgroundColor: primaryColor },
                  ]}
                />
              ))}
            </View>
          )}

          <TouchableOpacity
            style={[styles.button, { backgroundColor: primaryColor }]}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>
              {isFormSlide ? buttonTextSubmit : isLastSlide ? buttonTextDone : buttonTextNext}
            </Text>
          </TouchableOpacity>
        </View>
      </BlurView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 24,
  },
  formContainer: {
    flex: 1,
    width: '100%',
  },
  formContentContainer: {
    alignItems: 'center',
    paddingBottom: 100,
  },
  formDescription: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  inputWrapper: {
    width: '100%',
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  footerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  paginationDotActive: {
    width: 20,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
