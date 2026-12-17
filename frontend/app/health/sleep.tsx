import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { SleepChart } from '../../components/charts/SleepChart';
import { useHealthStore } from '../../store/healthStore';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';

export default function SleepScreen() {
  const { sleep } = useHealthStore();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Sleep Analysis" showBack showBattery />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Sleep Score Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={styles.iconCircle}>
              <Text style={styles.emojiIcon}>🌙</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Consistent Rest</Text>
            </View>
          </View>

          <View style={styles.scoreRow}>
            <View>
              <Text style={styles.scoreLabel}>Sleep Score</Text>
              <Text style={styles.scoreNumber}>{sleep.score}</Text>
            </View>
            <View style={styles.divider} />
            <View>
              <Text style={styles.scoreLabel}>Total Duration</Text>
              <Text style={styles.scoreDuration}>7h 32m</Text>
            </View>
          </View>
        </View>

        {/* Horizontal Sleep Timeline Card */}
        <View style={styles.timelineCard}>
          <Text style={styles.cardTitle}>Sleep Stages Timeline</Text>
          <SleepChart sleep={sleep} />
        </View>

        {/* Consistency & Metrics Card */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <Ionicons name="time-outline" size={20} color={darkColors.secondaryAccent} />
            <Text style={styles.metricVal}>11:20 PM</Text>
            <Text style={styles.metricSub}>Bedtime</Text>
          </View>

          <View style={styles.metricCard}>
            <Ionicons name="sunny-outline" size={20} color={darkColors.warning} />
            <Text style={styles.metricVal}>7:05 AM</Text>
            <Text style={styles.metricSub}>Wake Time</Text>
          </View>

          <View style={styles.metricCard}>
            <Ionicons name="sparkles-outline" size={20} color={darkColors.success} />
            <Text style={styles.metricVal}>{sleep.consistency}%</Text>
            <Text style={styles.metricSub}>Consistency</Text>
          </View>
        </View>

        {/* Sleep Sensor Estimate Notice */}
        <View style={styles.disclaimerBox}>
          <Ionicons name="shield-checkmark-outline" size={18} color={darkColors.textSecondary} />
          <Text style={styles.disclaimerText}>
            Sleep stage classifications (Deep, Light, and Awake) are non-clinical estimates derived from optical photoplethysmography (PPG) and 3-axis accelerometer movement patterns. They are not intended as medical polysomnography.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.cardLarge,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    padding: 20,
    marginVertical: 10,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(108, 99, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiIcon: {
    fontSize: 22,
  },
  badge: {
    backgroundColor: 'rgba(53, 208, 127, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(53, 208, 127, 0.3)',
  },
  badgeText: {
    color: darkColors.success,
    fontSize: 12,
    fontWeight: '600',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  scoreLabel: {
    color: darkColors.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  scoreNumber: {
    color: darkColors.textPrimary,
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -1,
  },
  scoreDuration: {
    color: darkColors.secondaryAccent,
    fontSize: 28,
    fontWeight: '800',
  },
  divider: {
    width: 1,
    height: 44,
    backgroundColor: darkColors.border,
  },
  timelineCard: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    padding: 18,
    marginVertical: 8,
  },
  cardTitle: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 20,
    marginVertical: 10,
  },
  metricCard: {
    flex: 1,
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  metricVal: {
    color: darkColors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  metricSub: {
    color: darkColors.textSecondary,
    fontSize: 11,
  },
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 14,
    marginHorizontal: 20,
    marginTop: 12,
    gap: 10,
  },
  disclaimerText: {
    flex: 1,
    color: darkColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
});
