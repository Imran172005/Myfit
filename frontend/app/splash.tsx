import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { darkColors } from '../constants/colors';
import { useUserStore } from '../store/userStore';
import Svg, { Circle, Path } from 'react-native-svg';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, isOnboarded } = useUserStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOnboarded) {
        router.replace('/(auth)/onboarding');
      } else if (!isAuthenticated) {
        router.replace('/(auth)/login');
      } else {
        router.replace('/(tabs)');
      }
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Subtle outer glow circle */}
      <View style={styles.pulseContainer}>
        <View style={styles.outerRing} />
        <View style={styles.middleRing} />
        
        {/* Core Logo Symbol */}
        <View style={styles.iconCircle}>
          <Svg width={48} height={48} viewBox="0 0 24 24" fill="none">
            {/* Heartbeat pulse path */}
            <Path
              d="M3 12H7L10 5L14 19L17 12H21"
              stroke={darkColors.secondaryAccent}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      </View>

      {/* Brand Wordmark */}
      <View style={styles.brandRow}>
        <Text style={styles.brandText}>MY</Text>
        <Text style={[styles.brandText, styles.brandAccent]}>FIT</Text>
      </View>

      {/* Official Tagline */}
      <Text style={styles.tagline}>Your health. Your data. Your progress.</Text>

      {/* Minimal Version Tag */}
      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>AI SMART WEARABLE • v1.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  pulseContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  outerRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(108, 99, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.15)',
  },
  middleRing: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(0, 217, 255, 0.08)',
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: darkColors.card,
    borderWidth: 1.5,
    borderColor: darkColors.primaryAccent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: darkColors.primaryAccent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  brandText: {
    fontSize: 38,
    fontWeight: '900',
    color: darkColors.textPrimary,
    letterSpacing: 2,
  },
  brandAccent: {
    color: darkColors.primaryAccent,
  },
  tagline: {
    fontSize: 14,
    color: darkColors.textSecondary,
    fontWeight: '500',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  versionContainer: {
    position: 'absolute',
    bottom: 40,
  },
  versionText: {
    color: darkColors.textMuted,
    fontSize: 11,
    letterSpacing: 1.5,
    fontWeight: '600',
  },
});
