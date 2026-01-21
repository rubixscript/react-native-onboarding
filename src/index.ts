// Main Component
export { Onboarding, useOnboarding } from './components/Onboarding';

// Simple Onboarding Screen - A simple, customizable onboarding component
export { SimpleOnboardingScreen } from './components';
export type { SimpleSlide, FormField, UserData } from './components';

// Slide Components
export {
  ImageSlide,
  IconSlide,
  FormSlide,
  VideoSlide,
  SlideRenderer,
} from './slides';

// UI Components
export {
  Pagination,
  NavigationButton,
  NavigationButtons,
} from './components';

// Themes & Presets (style-based)
export {
  imageStyleTheme,
  imageGradientTheme,
  iconStyleTheme,
  modernTheme,
  minimalTheme,
  gradientTheme,
  imageStylePreset,
  imageGradientPreset,
  iconStylePreset,
  modernPreset,
  minimalPreset,
  gradientPreset,
  getTheme,
  getPreset,
  mergeTheme,
} from './themes';

// Slide Creation Helpers
export {
  createImageSlide,
  createIconSlide,
  createFormSlide,
} from './presets';

// Preset Slides & Configs (style-based)
export {
  iconStyleSlides,
  modernStyleSlides,
  minimalStyleSlides,
  gradientStyleSlides,
  iconStyleConfig,
  modernStyleConfig,
  minimalStyleConfig,
  gradientStyleConfig,
  getPresetSlides,
  getPresetConfig,
} from './presets';

// Types
export type {
  SlideType,
  BaseSlideData,
  ImageSlideData,
  IconSlideData,
  FormSlideData,
  FormFieldConfig,
  VideoSlideData,
  CustomSlideData,
  SlideData,
  OnboardingTheme,
  NavigationStyle,
  NavigationConfig,
  AnimationType,
  AnimationConfig,
  StorageConfig,
  OnboardingConfig,
  OnboardingProps,
  FormSlideCustomProps,
  PaginationProps,
  NavigationButtonProps,
  OnboardingPreset,
  PresetConfig,
} from './types';

// Default export
export { default } from './components/Onboarding';
