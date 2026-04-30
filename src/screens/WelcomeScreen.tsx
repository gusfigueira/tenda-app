import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  Animated,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, palette } from '../tokens/colors';
import { typeScale } from '../tokens/typography';
import { space } from '../tokens/spacing';

// ─── Assets ──────────────────────────────────────────────────────────────────
// TODO: replace with local require() after adding assets to /assets folder
const LOGO_URI =
  'https://www.figma.com/api/mcp/asset/15c6db38-343e-41b0-b77d-cb83be5631dc';
const APPLE_ICON_URI =
  'https://www.figma.com/api/mcp/asset/9127c066-22ce-48a9-b2e6-ee16403765d8';
const GOOGLE_ICON_VECTORS = [
  'https://www.figma.com/api/mcp/asset/14fd417e-a0a7-40ee-8ceb-a195e302a388',
  'https://www.figma.com/api/mcp/asset/9235cde2-bd8c-4c80-8108-57441cd520ce',
  'https://www.figma.com/api/mcp/asset/1c9a1ca4-7527-42ee-952b-6d5adc63bfa2',
  'https://www.figma.com/api/mcp/asset/88fcd5d5-e6c9-4e42-be01-c8ee907750a4',
];

// ─── Types ────────────────────────────────────────────────────────────────────

interface WelcomeScreenProps {
  onLogin?: () => void;
  onSignUp?: () => void;
  onAppleLogin?: () => void;
  onGoogleLogin?: () => void;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface ActionButtonProps {
  label: string;
  onPress?: () => void;
  variant: 'ghost' | 'inverted';
}

function ActionButton({ label, onPress, variant }: ActionButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      damping: 20,
      stiffness: 300,
    }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      damping: 20,
      stiffness: 300,
    }).start();
  }, [scale]);

  const isGhost = variant === 'ghost';

  return (
    <Animated.View style={{ transform: [{ scale }], width: '100%' }}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={[styles.button, isGhost ? styles.buttonGhost : styles.buttonInverted]}
      >
        <Text style={[styles.buttonLabel, isGhost ? styles.buttonLabelGhost : styles.buttonLabelInverted]}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

interface SocialButtonProps {
  onPress?: () => void;
  dark?: boolean;
  label: string;
  iconUri: string;
}

function SocialButton({ onPress, dark, label, iconUri }: SocialButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.93,
      useNativeDriver: true,
      damping: 20,
      stiffness: 300,
    }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      damping: 20,
      stiffness: 300,
    }).start();
  }, [scale]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={[styles.socialButton, dark && styles.socialButtonDark]}
      >
        <Image
          source={{ uri: iconUri }}
          style={styles.socialIcon}
          resizeMode="contain"
        />
      </Pressable>
    </Animated.View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function WelcomeScreen({
  onLogin,
  onSignUp,
  onAppleLogin,
  onGoogleLogin,
}: WelcomeScreenProps) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand.primary} />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>

        {/* Top section: logo + headline */}
        <View style={styles.topSection}>
          <Image
            source={{ uri: LOGO_URI }}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="Tenta"
          />

          <View style={styles.headlineContainer}>
            <Text style={styles.headlineRegular}>
              {'O app de delivery da\n'}
              <Text style={styles.headlineBold}>sua cidade</Text>
            </Text>
          </View>
        </View>

        {/* Bottom section: CTAs + social auth */}
        <View style={styles.bottomSection}>

          {/* CTA buttons */}
          <View style={styles.buttonsContainer}>
            <ActionButton
              label="Já tenho uma conta"
              onPress={onLogin}
              variant="ghost"
            />
            <ActionButton
              label="Criar nova conta"
              onPress={onSignUp}
              variant="inverted"
            />
          </View>

          {/* Social auth */}
          <View style={styles.socialSection}>
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Ou acesse com</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialRow}>
              <SocialButton
                dark
                label="Entrar com Apple"
                iconUri={APPLE_ICON_URI}
                onPress={onAppleLogin}
              />
              <SocialButton
                label="Entrar com Google"
                iconUri={GOOGLE_ICON_VECTORS[0]}
                onPress={onGoogleLogin}
              />
            </View>
          </View>

        </View>
      </SafeAreaView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.brand.primary,
  },
  safeArea: {
    flex: 1,
  },

  // Layout
  topSection: {
    flex: 1,
    paddingHorizontal: space.screenHorizontalLg,
    paddingTop: space.stackXl,
    justifyContent: 'flex-start',
  },
  bottomSection: {
    paddingHorizontal: space.screenHorizontalLg,
    paddingBottom: space.stackXl,
    gap: space.stackXl,
  },

  // Logo
  logo: {
    width: 134,
    height: 43,
  },

  // Headline
  headlineContainer: {
    marginTop: space.stackXl,
  },
  headlineRegular: {
    fontSize: 56,
    lineHeight: 61.6,
    letterSpacing: -1.68,
    color: colors.text.inverse,
    fontWeight: '400',
  },
  headlineBold: {
    fontSize: 56,
    lineHeight: 61.6,
    letterSpacing: -1.68,
    color: colors.text.inverse,
    fontWeight: '800',
  },

  // Buttons
  buttonsContainer: {
    gap: space.stackMd,
  },
  button: {
    height: 52,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  buttonInverted: {
    backgroundColor: colors.background.primary,
  },
  buttonLabel: {
    ...typeScale.buttonLg,
  },
  buttonLabelGhost: {
    color: colors.text.inverse,
  },
  buttonLabelInverted: {
    color: colors.text.brand,
  },

  // Social
  socialSection: {
    gap: space.stackLg,
    alignItems: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.inlineSm,
    width: '100%',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dividerText: {
    ...typeScale.footnote,
    color: 'rgba(255, 255, 255, 0.7)',
    width: 112,
    textAlign: 'center',
  },
  socialRow: {
    flexDirection: 'row',
    gap: space.inlineLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: 9999,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  socialButtonDark: {
    backgroundColor: palette.black,
  },
  socialIcon: {
    width: 26,
    height: 26,
  },
});
