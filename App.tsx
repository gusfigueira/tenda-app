import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './src/screens/WelcomeScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <WelcomeScreen
        onLogin={() => console.log('Login pressed')}
        onSignUp={() => console.log('SignUp pressed')}
        onAppleLogin={() => console.log('Apple login pressed')}
        onGoogleLogin={() => console.log('Google login pressed')}
      />
    </SafeAreaProvider>
  );
}
