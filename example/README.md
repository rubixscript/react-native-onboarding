# Onboarding Library - Example App

This example app demonstrates different types of onboarding screens using the `@rubixscript/react-native-onboarding` library.

## Features Demonstrated

### 1. Icon-Based Onboarding
Modern style onboarding with colorful icon backgrounds. Perfect for highlighting key features with vibrant visuals.

### 2. Gradient Onboarding
Icon-based slides with beautiful gradient backgrounds that create an engaging visual experience.

### 3. Image-Based Onboarding
Full-screen images with gradient overlays, ideal for showcasing product screenshots or lifestyle imagery.

### 4. Form Onboarding
Interactive onboarding that collects user information during the onboarding flow, combining welcome screens with data collection forms.

### 5. Mixed Onboarding
A combination of icons, images, and forms in a single onboarding flow, demonstrating the flexibility of the library.

## Getting Started

### Installation

1. Navigate to the example directory:
```bash
cd example
```

2. Install dependencies:
```bash
npm install
```

### Running the App

Start the Expo development server:
```bash
npm start
```

Then:
- Press `a` to open on Android emulator
- Press `i` to open on iOS simulator
- Scan the QR code with Expo Go app on your physical device

## How It Works

The example app presents a menu of different onboarding styles. Tap any option to see a live demonstration of that onboarding type. Each demo includes:

- Multiple slides with different content
- Skip functionality
- Navigation controls
- Completion handling
- Theme customization

## Code Structure

- **App.js** - Main application file with all onboarding examples
- **package.json** - Dependencies including the parent library
- **app.json** - Expo configuration
- **babel.config.js** - Babel configuration with reanimated plugin

## Customization

You can customize each onboarding type by:
- Modifying slide content (titles, descriptions, icons)
- Changing color schemes and gradients
- Adding or removing slides
- Adjusting themes and navigation options
- Implementing custom completion handlers
