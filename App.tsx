import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';

type Screen = 'welcome' | 'home';

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');

  return (
    <SafeAreaProvider>
      {screen === 'welcome' ? (
        <WelcomeScreen
          onLogin={() => setScreen('home')}
          onSignUp={() => setScreen('home')}
          onAppleLogin={() => setScreen('home')}
          onGoogleLogin={() => setScreen('home')}
        />
      ) : (
        <HomeScreen />
      )}
    </SafeAreaProvider>
  );
}
