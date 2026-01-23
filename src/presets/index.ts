import { SlideData, OnboardingConfig, ImageSlideData, IconSlideData, FormSlideData, MultipleChoiceSlideData, SliderSlideData, RatingSlideData, ChipSelectionSlideData } from '../types';

// ============================================================================
// HELPER FUNCTIONS TO CREATE SLIDES
// ============================================================================

/**
 * Create an image slide with a gradient background
 * @param id Unique slide identifier
 * @param title Slide title
 * @param description Slide description
 * @param image Image source (use require() for local images)
 * @param gradientColors Array of gradient colors
 * @param overlayIcon Optional icon to show on the image
 */
export const createImageSlide = (
  id: string,
  title: string,
  description: string,
  image: any,
  gradientColors?: string[],
  overlayIcon?: { name: string; size?: number; color?: string }
): ImageSlideData => ({
  id,
  type: 'image',
  title,
  description,
  image,
  gradientColors,
  overlayIcon,
});

/**
 * Create an icon slide
 * @param id Unique slide identifier
 * @param title Slide title
 * @param description Slide description
 * @param iconName Icon name from the icon library
 * @param iconType Icon library type
 * @param backgroundColor Background color
 * @param iconColor Icon color
 */
export const createIconSlide = (
  id: string,
  title: string,
  description: string,
  iconName: string,
  iconType: 'ionicons' | 'material' | 'material-community' | 'font-awesome' = 'material-community',
  backgroundColor: string = '#F6F6F6',
  iconColor: string = '#000000',
  iconBackgroundColor: string = 'rgba(255, 107, 107, 0.1)'
): IconSlideData => ({
  id,
  type: 'icon',
  title,
  description,
  icon: {
    name: iconName,
    type: iconType,
    size: 80,
    color: iconColor,
    backgroundColor: iconBackgroundColor,
    backgroundSize: 160,
  },
  backgroundColor,
});

/**
 * Create a form slide for user data collection
 * @param id Unique slide identifier
 * @param title Form title
 * @param description Form description
 * @param fields Array of form field configurations
 * @param submitLabel Button label for form submission
 * @param gradientColors Optional gradient background colors
 */
export const createFormSlide = (
  id: string,
  title: string,
  description: string,
  fields: FormSlideData['fields'],
  submitLabel: string = 'Get Started',
  gradientColors?: string[]
): FormSlideData => ({
  id,
  type: 'form',
  title,
  description,
  fields,
  submitLabel,
  gradientColors,
});

/**
 * Create a multiple choice slide
 * @param id Unique slide identifier
 * @param title Slide title
 * @param description Slide description
 * @param question The question to ask
 * @param options Array of choice options
 * @param mode Single or multiple selection
 * @param gradientColors Optional gradient background colors
 */
export const createMultipleChoiceSlide = (
  id: string,
  title: string,
  description: string,
  question: string,
  options: MultipleChoiceSlideData['options'],
  mode: 'single' | 'multiple' = 'single',
  gradientColors?: string[]
): MultipleChoiceSlideData => ({
  id,
  type: 'multiple-choice',
  title,
  description,
  question,
  options,
  mode,
  required: true,
  minSelections: 1,
  gradientColors,
});

/**
 * Create a slider slide
 * @param id Unique slide identifier
 * @param title Slide title
 * @param description Slide description
 * @param question The question to ask
 * @param min Minimum value
 * @param max Maximum value
 * @param defaultValue Default slider value
 * @param gradientColors Optional gradient background colors
 */
export const createSliderSlide = (
  id: string,
  title: string,
  description: string,
  question: string,
  min: number,
  max: number,
  defaultValue?: number,
  gradientColors?: string[]
): SliderSlideData => ({
  id,
  type: 'slider',
  title,
  description,
  question,
  min,
  max,
  step: 1,
  defaultValue,
  showValue: true,
  valueDisplay: 'number',
  gradientColors,
});

/**
 * Create a rating slide
 * @param id Unique slide identifier
 * @param title Slide title
 * @param description Slide description
 * @param question The question to ask
 * @param maxRating Maximum rating value
 * @param ratingType Type of rating display (stars, emoji, number)
 * @param gradientColors Optional gradient background colors
 */
export const createRatingSlide = (
  id: string,
  title: string,
  description: string,
  question: string,
  maxRating: number = 5,
  ratingType: 'stars' | 'emoji' | 'number' = 'stars',
  gradientColors?: string[]
): RatingSlideData => ({
  id,
  type: 'rating',
  title,
  description,
  question,
  maxRating,
  defaultRating: 0,
  ratingType,
  showLabels: true,
  required: true,
  gradientColors,
});

/**
 * Create a chip selection slide
 * @param id Unique slide identifier
 * @param title Slide title
 * @param description Slide description
 * @param question The question to ask
 * @param chips Array of chip options
 * @param multiSelect Allow multiple selections
 * @param gradientColors Optional gradient background colors
 */
export const createChipSelectionSlide = (
  id: string,
  title: string,
  description: string,
  question: string,
  chips: ChipSelectionSlideData['chips'],
  multiSelect: boolean = true,
  gradientColors?: string[]
): ChipSelectionSlideData => ({
  id,
  type: 'chip-selection',
  title,
  description,
  question,
  chips,
  multiSelect,
  required: true,
  minSelections: 1,
  gradientColors,
});

// ============================================================================
// NOTE: Example slides below are for reference only.
// Apps should create their own slides using the helper functions above
// or by defining SlideData objects directly.
// ============================================================================

// ============================================================================
// ICON STYLE PRESET - Example slides for icon-based onboarding
// ============================================================================

export const iconStyleSlides: SlideData[] = [
  createIconSlide('1', 'Feature One', 'Discover the first amazing feature of our app.', 'star-outline'),
  createIconSlide('2', 'Feature Two', 'Explore the second feature that makes us unique.', 'heart-outline'),
  createIconSlide('3', 'Feature Three', 'Complete your journey with our third feature.', 'check-circle-outline'),
];

// ============================================================================
// MODERN STYLE PRESET - Modern icon-based design with vibrant colors
// ============================================================================

export const modernStyleSlides: SlideData[] = [
  {
    id: 'welcome',
    type: 'icon',
    title: 'Welcome Aboard',
    description: 'Get started with an amazing experience tailored just for you.',
    icon: {
      name: 'rocket',
      type: 'ionicons',
      size: 72,
      color: '#FFFFFF',
      backgroundColor: '#8B5CF6',
      backgroundSize: 180,
    },
  },
  {
    id: 'features',
    type: 'icon',
    title: 'Powerful Features',
    description: 'Discover tools and features designed to help you achieve more.',
    icon: {
      name: 'apps',
      type: 'ionicons',
      size: 72,
      color: '#FFFFFF',
      backgroundColor: '#EC4899',
      backgroundSize: 180,
    },
  },
  {
    id: 'ready',
    type: 'icon',
    title: 'Ready to Go?',
    description: 'Let\'s set up your account and get started on your journey.',
    icon: {
      name: 'checkmark-done',
      type: 'ionicons',
      size: 72,
      color: '#FFFFFF',
      backgroundColor: '#10B981',
      backgroundSize: 180,
    },
  },
];

// ============================================================================
// MINIMAL STYLE PRESET - Clean, simple design
// ============================================================================

export const minimalStyleSlides: SlideData[] = [
  {
    id: 'one',
    type: 'icon',
    title: 'Simple',
    description: 'Clean and intuitive interface that\'s easy to use.',
    icon: {
      name: 'remove',
      type: 'ionicons',
      size: 48,
      color: '#111827',
      backgroundColor: '#F3F4F6',
      backgroundSize: 120,
    },
  },
  {
    id: 'two',
    type: 'icon',
    title: 'Fast',
    description: 'Lightning quick performance for a smooth experience.',
    icon: {
      name: 'flash',
      type: 'ionicons',
      size: 48,
      color: '#111827',
      backgroundColor: '#F3F4F6',
      backgroundSize: 120,
    },
  },
  {
    id: 'three',
    type: 'icon',
    title: 'Yours',
    description: 'Personalized to fit your needs perfectly.',
    icon: {
      name: 'person',
      type: 'ionicons',
      size: 48,
      color: '#111827',
      backgroundColor: '#F3F4F6',
      backgroundSize: 120,
    },
  },
];

// ============================================================================
// COMPREHENSIVE STYLE PRESET - Demonstrates all new slide types
// ============================================================================

export const comprehensiveStyleSlides: SlideData[] = [
  {
    id: 'welcome',
    type: 'icon',
    title: 'Welcome!',
    description: 'Let us get to know you better through a few quick questions.',
    icon: {
      name: 'sparkles',
      type: 'ionicons',
      size: 72,
      color: '#FFFFFF',
      backgroundColor: '#6366F1',
      backgroundSize: 160,
    },
  },
  {
    id: 'interests',
    type: 'multiple-choice',
    title: 'Your Interests',
    description: 'Select what interests you the most',
    question: 'What brings you here today?',
    mode: 'single',
    required: true,
    options: [
      { id: '1', label: 'Personal Growth', icon: { name: 'trending-up', type: 'ionicons' }, value: 'growth' },
      { id: '2', label: 'Professional Development', icon: { name: 'briefcase', type: 'ionicons' }, value: 'professional' },
      { id: '3', label: 'Health & Fitness', icon: { name: 'heart', type: 'ionicons' }, value: 'health' },
      { id: '4', label: 'Creative Projects', icon: { name: 'color-palette', type: 'ionicons' }, value: 'creative' },
    ],
  },
  {
    id: 'age',
    type: 'slider',
    title: 'About You',
    description: 'Help us personalize your experience',
    question: 'What is your age range?',
    min: 18,
    max: 100,
    defaultValue: 25,
    step: 1,
    showValue: true,
    valueDisplay: 'number',
    unit: ' years',
    valueLabels: [
      { value: 18, label: '18', emoji: '🎓' },
      { value: 30, label: '30', emoji: '💼' },
      { value: 50, label: '50', emoji: '🏆' },
      { value: 70, label: '70', emoji: '🌴' },
      { value: 100, label: '100+', emoji: '👴' },
    ],
  },
  {
    id: 'satisfaction',
    type: 'rating',
    title: 'Quick Check-in',
    description: 'We value your feedback',
    question: 'How would you rate your current knowledge level?',
    maxRating: 5,
    defaultRating: 0,
    ratingType: 'stars',
    showLabels: true,
    ratingLabels: [
      { value: 1, label: 'Beginner', emoji: '🌱' },
      { value: 2, label: 'Novice', emoji: '📚' },
      { value: 3, label: 'Intermediate', emoji: '🎯' },
      { value: 4, label: 'Advanced', emoji: '⭐' },
      { value: 5, label: 'Expert', emoji: '🚀' },
    ],
    required: true,
  },
  {
    id: 'topics',
    type: 'chip-selection',
    title: 'Choose Topics',
    description: 'Select all topics that interest you',
    question: 'What would you like to learn about?',
    multiSelect: true,
    required: true,
    minSelections: 2,
    maxSelections: 5,
    chips: [
      { id: '1', label: 'Technology', icon: 'laptop-outline', category: 'Tech', value: 'tech' },
      { id: '2', label: 'Design', icon: 'color-palette-outline', category: 'Creative', value: 'design' },
      { id: '3', label: 'Business', icon: 'briefcase-outline', category: 'Business', value: 'business' },
      { id: '4', label: 'Marketing', icon: 'megaphone-outline', category: 'Business', value: 'marketing' },
      { id: '5', label: 'Photography', icon: 'camera-outline', category: 'Creative', value: 'photography' },
      { id: '6', label: 'Writing', icon: 'create-outline', category: 'Creative', value: 'writing' },
      { id: '7', label: 'Finance', icon: 'cash-outline', category: 'Business', value: 'finance' },
      { id: '8', label: 'Music', icon: 'musical-notes-outline', category: 'Creative', value: 'music' },
    ],
    categoryColors: {
      'Tech': { background: '#EEF2FF', text: '#4F46E5' },
      'Creative': { background: '#FDF2F8', text: '#DB2777' },
      'Business': { background: '#ECFDF5', text: '#059669' },
    },
  },
  {
    id: 'ready',
    type: 'icon',
    title: 'All Set!',
    description: 'Your personalized experience is ready. Let\'s get started!',
    icon: {
      name: 'checkmark-circle',
      type: 'ionicons',
      size: 80,
      color: '#FFFFFF',
      backgroundColor: '#10B981',
      backgroundSize: 160,
    },
  },
];

// ============================================================================
// GRADIENT STYLE PRESET - Icon slides with gradient colors
// Note: For image-based gradient slides, use createImageSlide() with your own images
// ============================================================================

export const gradientStyleSlides: SlideData[] = [
  {
    id: 'discover',
    type: 'icon',
    title: 'Discover',
    description: 'Explore new possibilities and unlock your potential.',
    icon: {
      name: 'compass-outline',
      type: 'material-community',
      size: 72,
      color: '#FFFFFF',
      backgroundColor: '#667EEA',
      backgroundSize: 160,
    },
    gradientColors: ['#667EEA', '#764BA2'],
  },
  {
    id: 'create',
    type: 'icon',
    title: 'Create',
    description: 'Build something amazing with powerful tools at your fingertips.',
    icon: {
      name: 'lightbulb-outline',
      type: 'material-community',
      size: 72,
      color: '#FFFFFF',
      backgroundColor: '#f093fb',
      backgroundSize: 160,
    },
    gradientColors: ['#f093fb', '#f5576c'],
  },
  {
    id: 'share',
    type: 'icon',
    title: 'Share',
    description: 'Connect with others and share your journey.',
    icon: {
      name: 'share-variant-outline',
      type: 'material-community',
      size: 72,
      color: '#FFFFFF',
      backgroundColor: '#4facfe',
      backgroundSize: 160,
    },
    gradientColors: ['#4facfe', '#00f2fe'],
  },
];

// ============================================================================
// PRESET CONFIGURATIONS
// ============================================================================

export const getPresetSlides = (preset: string): SlideData[] => {
  const slidesMap: Record<string, SlideData[]> = {
    icon: iconStyleSlides,
    modern: modernStyleSlides,
    minimal: minimalStyleSlides,
    gradient: gradientStyleSlides,
    comprehensive: comprehensiveStyleSlides,
  };
  return slidesMap[preset] || modernStyleSlides;
};

export const getPresetConfig = (preset: string): Partial<OnboardingConfig> => {
  return {
    slides: getPresetSlides(preset),
    // Theme and navigation presets are applied via theme prop
  };
};

// ============================================================================
// QUICK START CONFIGS - Generic configurations for each style
// ============================================================================

export const iconStyleConfig: OnboardingConfig = {
  slides: iconStyleSlides,
  storage: { key: '@onboarding:icon_complete', enabled: true },
  navigation: { showSkip: false },
};

export const modernStyleConfig: OnboardingConfig = {
  slides: modernStyleSlides,
  storage: { key: '@onboarding:modern_complete', enabled: true },
};

export const minimalStyleConfig: OnboardingConfig = {
  slides: minimalStyleSlides,
  storage: { key: '@onboarding:minimal_complete', enabled: true },
};

export const gradientStyleConfig: OnboardingConfig = {
  slides: gradientStyleSlides,
  storage: { key: '@onboarding:gradient_complete', enabled: true },
};

export const comprehensiveStyleConfig: OnboardingConfig = {
  slides: comprehensiveStyleSlides,
  storage: { key: '@onboarding:comprehensive_complete', enabled: true },
};

export default {
  // Helper functions for creating slides
  createImageSlide,
  createIconSlide,
  createFormSlide,
  createMultipleChoiceSlide,
  createSliderSlide,
  createRatingSlide,
  createChipSelectionSlide,
  // Example slides
  iconStyleSlides,
  modernStyleSlides,
  minimalStyleSlides,
  gradientStyleSlides,
  comprehensiveStyleSlides,
  // Getters
  getPresetSlides,
  getPresetConfig,
  // Configs
  iconStyleConfig,
  modernStyleConfig,
  minimalStyleConfig,
  gradientStyleConfig,
  comprehensiveStyleConfig,
};
