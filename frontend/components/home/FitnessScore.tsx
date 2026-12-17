import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { darkColors } from '../../constants/colors';
import { ProgressRing } from '../charts/ProgressRing';
import { FitnessScoreData } from '../../types/health';
import { BorderRadius } from '../../constants/spacing';
import { LinearGradient } from 'expo-linear-gradient';

interface FitnessScoreProps {
  scoreData: FitnessScoreData;
  showBreakdown?: boolean;
}

export const FitnessScore: React.FC<FitnessScoreProps> = ({
  scoreData,
  showBreakdown = true,
}) => {
  const { score, label, breakdown } = scoreData;

  return (
    <View style={styles.cardContainer}>
      <LinearGradient
        colors={['#121B2E', '#0D1424']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>TODAY'S FITNESS SCORE</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{label}</Text>
          </View>
        </View>

        {/* Center Circular Score */}
        <View style={styles.centerSection}>
          <ProgressRing
            size={168}
            strokeWidth={14}
            progress={score / 100}
            gradientColors={['#6C63FF', '#00D9FF']}
          >
            <View style={styles.scoreInner}>
              <Text style={styles.scoreNumber}>{score}</Text>
              <Text style={styles.scoreLabel}>{label}</Text>
            </View>
          </ProgressRing>
        </View>

        {/* Breakdown Items */}
        {showBreakdown && (
          <View style={styles.breakdownContainer}>
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownValue}>{breakdown.activity}</Text>
              <Text style={styles.breakdownLabel}>Activity</Text>
            </View>
            <View style={styles.breakdownDivider} />
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownValue}>{breakdown.sleep}</Text>
              <Text style={styles.breakdownLabel}>Sleep</Text>
            </View>
            <View style={styles.breakdownDivider} />
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownValue}>{breakdown.workout}</Text>
              <Text style={styles.breakdownLabel}>Workout</Text>
            </View>
            <View style={styles.breakdownDivider} />
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownValue}>{breakdown.consistency}</Text>
              <Text style={styles.breakdownLabel}>Streak</Text>
            </View>
          </View>
        )}

        <Text style={styles.disclaimerText}>
          Product-defined wellness score based on wearable telemetry, not a medical measurement.
        </Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: BorderRadius.cardLarge,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: darkColors.border,
    shadowColor: darkColors.primaryAccent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
    marginHorizontal: 20,
    marginVertical: 12,
  },
  gradient: {
    padding: 20,
    alignItems: 'center',
  },
  headerRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    color: darkColors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  badge: {
    backgroundColor: 'rgba(53, 208, 127, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(53, 208, 127, 0.3)',
  },
  badgeText: {
    color: darkColors.success,
    fontSize: 12,
    fontWeight: '700',
  },
  centerSection: {
    marginVertical: 10,
  },
  scoreInner: {
    alignItems: 'center',
  },
  scoreNumber: {
    color: darkColors.textPrimary,
    fontSize: 52,
    fontWeight: '800',
    letterSpacing: -1,
  },
  scoreLabel: {
    color: darkColors.secondaryAccent,
    fontSize: 14,
    fontWeight: '600',
    marginTop: -2,
  },
  breakdownContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 16,
    paddingVertical: 14,
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.04)',
  },
  breakdownItem: {
    alignItems: 'center',
  },
  breakdownValue: {
    color: darkColors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  breakdownLabel: {
    color: darkColors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  breakdownDivider: {
    width: 1,
    height: '60%',
    backgroundColor: darkColors.border,
    alignSelf: 'center',
  },
  disclaimerText: {
    color: darkColors.textMuted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 14,
  },
});
