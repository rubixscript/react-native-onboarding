import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import Onboarding from '@rubixscript/react-native-onboarding';
import {
  createIconSlide,
  createImageSlide,
  createFormSlide,
  modernStyleSlides,
  gradientStyleSlides,
  modernTheme,
  gradientTheme,
} from '@rubixscript/react-native-onboarding';

export default function App() {
  const [activeDemo, setActiveDemo] = useState(null);

  // Icon-Based Onboarding Example (Modern Style)
  const iconOnboardingSlides = modernStyleSlides;

  // Gradient Icon-Based Onboarding Example
  const gradientOnboardingSlides = gradientStyleSlides;

  // Image-Based Onboarding Example
  const imageOnboardingSlides = [
    createImageSlide(
      'image1',
      'Beautiful Experience',
      'Discover a stunning visual journey through our app.',
      require('./assets/adaptive-icon.png'),
      ['#667EEA', '#764BA2']
    ),
    createImageSlide(
      'image2',
      'Stay Connected',
      'Keep in touch with what matters most to you.',
      require('./assets/adaptive-icon.png'),
      ['#f093fb', '#f5576c']
    ),
    createImageSlide(
      'image3',
      'Get Started',
      'Ready to begin your amazing journey with us.',
      require('./assets/adaptive-icon.png'),
      ['#4facfe', '#00f2fe']
    ),
  ];

  // Form-Based Onboarding Example
  const formOnboardingSlides = [
    createIconSlide(
      'welcome',
      'Welcome!',
      'Let\'s get to know you better',
      'hand-wave',
      'material-community',
      '#F6F6F6',
      '#8B5CF6'
    ),
    createFormSlide(
      'form1',
      'Tell Us About You',
      'We\'d love to personalize your experience',
      [
        {
          id: 'name',
          label: 'Your Name',
          placeholder: 'Enter your name',
          type: 'text',
          required: true,
        },
        {
          id: 'email',
          label: 'Email Address',
          placeholder: 'you@example.com',
          type: 'email',
          required: true,
        },
      ],
      'Continue'
    ),
    createIconSlide(
      'ready',
      'All Set!',
      'You\'re ready to start your journey',
      'checkmark-circle',
      'ionicons',
      '#F6F6F6',
      '#10B981'
    ),
  ];

  // Mixed Onboarding Example (Icons, Images, and Form)
  const mixedOnboardingSlides = [
    createIconSlide(
      'intro',
      'Welcome Aboard',
      'Get started with an amazing experience',
      'rocket',
      'ionicons',
      '#F6F6F6',
      '#8B5CF6'
    ),
    createImageSlide(
      'showcase',
      'Powerful Features',
      'Explore our comprehensive set of tools',
      require('./assets/adaptive-icon.png'),
      ['#EC4899', '#8B5CF6']
    ),
    createFormSlide(
      'signup',
      'Create Your Account',
      'Just a few details to get started',
      [
        {
          id: 'username',
          label: 'Username',
          placeholder: 'Choose a username',
          type: 'text',
          required: true,
        },
        {
          id: 'email',
          label: 'Email',
          placeholder: 'your@email.com',
          type: 'email',
          required: true,
        },
      ],
      'Get Started'
    ),
  ];

  const handleComplete = (data) => {
    console.log('Onboarding completed with data:', data);
    setActiveDemo(null);
  };

  const handleSkip = () => {
    console.log('Onboarding skipped');
    setActiveDemo(null);
  };

  if (activeDemo) {
    const demos = {
      icon: { slides: iconOnboardingSlides, theme: modernTheme },
      gradient: { slides: gradientOnboardingSlides, theme: gradientTheme },
      image: { slides: imageOnboardingSlides, theme: gradientTheme },
      form: { slides: formOnboardingSlides, theme: modernTheme },
      mixed: { slides: mixedOnboardingSlides, theme: modernTheme },
    };

    const { slides, theme } = demos[activeDemo];

    return (
      <Onboarding
        slides={slides}
        theme={theme}
        onComplete={handleComplete}
        onSkip={handleSkip}
        navigation={{ showSkip: true }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Onboarding Examples</Text>
          <Text style={styles.subtitle}>
            Choose an onboarding style to preview
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <DemoButton
            title="Icon-Based Onboarding"
            description="Modern style with colorful icons"
            onPress={() => setActiveDemo('icon')}
            color="#8B5CF6"
          />

          <DemoButton
            title="Gradient Onboarding"
            description="Icons with gradient backgrounds"
            onPress={() => setActiveDemo('gradient')}
            color="#EC4899"
          />

          <DemoButton
            title="Image-Based Onboarding"
            description="Full-screen images with gradients"
            onPress={() => setActiveDemo('image')}
            color="#10B981"
          />

          <DemoButton
            title="Form Onboarding"
            description="Collect user data during onboarding"
            onPress={() => setActiveDemo('form')}
            color="#F59E0B"
          />

          <DemoButton
            title="Mixed Onboarding"
            description="Combination of icons, images, and forms"
            onPress={() => setActiveDemo('mixed')}
            color="#3B82F6"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function DemoButton({ title, description, onPress, color }) {
  return (
    <TouchableOpacity
      style={[styles.demoButton, { borderLeftColor: color }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.demoButtonContent}>
        <Text style={styles.demoButtonTitle}>{title}</Text>
        <Text style={styles.demoButtonDescription}>{description}</Text>
      </View>
      <Text style={[styles.arrow, { color }]}>→</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  buttonContainer: {
    gap: 16,
  },
  demoButton: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  demoButtonContent: {
    flex: 1,
  },
  demoButtonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  demoButtonDescription: {
    fontSize: 14,
    color: '#666',
  },
  arrow: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});
