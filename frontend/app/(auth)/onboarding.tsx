import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { useUserStore } from '../../store/userStore';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface Slide {
  title: string;
  description: string;
  renderVisual: () => React.ReactNode;
}

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const completeOnboarding = useUserStore((s) => s.completeOnboarding);

  const slides: Slide[] = [
    {
      title: 'Know Your Body',
      description: 'Track your heart rate, activity, sleep and more from one lightweight wearable.',
      renderVisual: () => (
        <View style={styles.visualBox}>
          <Svg width={140} height={140} viewBox="0 0 100 100" fill="none">
            <Circle cx="50" cy="50" r="44" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="4" />
            <Circle cx="50" cy="50" r="32" stroke="rgba(0, 217, 255, 0.3)" strokeWidth="3" />
            {/* Heartrate wave */}
            <Path
              d="M20 50H36L42 32L54 68L62 44L68 50H80"
              stroke={darkColors.secondaryAccent}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      ),
    },
    {
      title: 'Connected to Your Life',
      description: 'Your MYFIT band automatically syncs your health and activity data with your phone.',
      renderVisual: () => (
        <View style={styles.visualBox}>
          <Svg width={160} height={140} viewBox="0 0 160 100" fill="none">
            {/* Screenless Band on Left */}
            <Rect x="15" y="32" width="28" height="36" rx="14" fill={darkColors.card} stroke={darkColors.secondaryAccent} strokeWidth="2.5" />
            <Circle cx="29" cy="50" r="4" fill={darkColors.success} />

            {/* Bluetooth Wave in Center */}
            <Path d="M72 42L88 58L80 66V34L88 42L72 58" stroke={darkColors.primaryAccent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {/* Smartphone on Right */}
            <Rect x="115" y="20" width="34" height="60" rx="8" fill={darkColors.card} stroke={darkColors.borderHighlight} strokeWidth="2" />
            <Rect x="122" y="28" width="20" height="36" rx="4" fill="rgba(108, 99, 255, 0.2)" />
            <Circle cx="132" cy="72" r="2.5" fill={darkColors.textSecondary} />
          </Svg>
        </View>
      ),
    },
    {
      title: 'Train Smarter',
      description: 'Use intelligent insights to understand your progress and improve your routine.',
      renderVisual: () => (
        <View style={styles.visualBox}>
          <Svg width={140} height={140} viewBox="0 0 100 100" fill="none">
            <Circle cx="50" cy="50" r="42" fill="rgba(108, 99, 255, 0.08)" stroke={darkColors.primaryAccent} strokeWidth="2" />
            {/* AI spark icon */}
            <Path
              d="M50 24L55 42L73 47L55 52L50 70L45 52L27 47L45 42L50 24Z"
              fill={darkColors.secondaryAccent}
            />
            <Circle cx="72" cy="30" r="4" fill={darkColors.warning} />
            <Circle cx="28" cy="68" r="3" fill={darkColors.success} />
          </Svg>
        </View>
      ),
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      completeOnboarding();
      router.replace('/(auth)/login');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            completeOnboarding();
            router.replace('/(auth)/login');
          }}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Main Slide Content */}
      <View style={styles.content}>
        {slides[currentSlide].renderVisual()}

        <Text style={styles.title}>{slides[currentSlide].title}</Text>
        <Text style={styles.description}>{slides[currentSlide].description}</Text>
      </View>

      {/* Bottom Section */}
      <View style={styles.footer}>
        {/* Pagination Dots */}
        <View style={styles.dotsRow}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentSlide === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        <PrimaryButton
          title={currentSlide === slides.length - 1 ? 'Get Started' : 'Continue'}
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingVertical: 12,
  },
  skipText: {
    color: darkColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  visualBox: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: darkColors.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 36,
  },
  title: {
    color: darkColors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.5,
    marginBottom: 14,
  },
  description: {
    color: darkColors.textSecondary,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  footer: {
    paddingBottom: 32,
    gap: 24,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 24,
    backgroundColor: darkColors.primaryAccent,
  },
  dotInactive: {
    width: 6,
    backgroundColor: darkColors.border,
  },
});
