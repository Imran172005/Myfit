import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { HeartRateChart } from '../../components/charts/HeartRateChart';
import { useHealthStore } from '../../store/healthStore';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';

export default function SpO2Screen() {
  const { spo2 } = useHealthStore();

  const spo2Trend = [
    { time: '00:00', value: 98 },
    { time: '04:00', value: 97 },
    { time: '08:00', value: 98 },
    { time: '12:00', value: 99 },
    { time: '16:00', value: 98 },
    { time: '20:00', value: 98 },
    { time: 'Now', value: spo2 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Blood Oxygen (SpO₂)" showBack showBattery />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={styles.iconCircle}>
              <Text style={styles.emojiIcon}>🫁</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Optimal Range</Text>
            </View>
          </View>

          <View style={styles.valueRow}>
            <Text style={styles.number}>{spo2}</Text>
            <Text style={styles.unit}>%</Text>
          </View>
          <Text style={styles.subtext}>Latest blood oxygen saturation</Text>
        </View>

        {/* Graph */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Today's Oxygen Saturation Trend</Text>
          <HeartRateChart data={spo2Trend} height={180} lineColor={darkColors.secondaryAccent} />
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Latest</Text>
            <Text style={styles.statValue}>{spo2}%</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Average</Text>
            <Text style={styles.statValue}>98%</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Minimum</Text>
            <Text style={[styles.statValue, { color: darkColors.secondaryAccent }]}>97%</Text>
          </View>
        </View>

        {/* Information & Disclaimer Section */}
        <View style={styles.infoCard}>
          <View style={styles.infoTitleRow}>
            <Ionicons name="information-circle" size={20} color={darkColors.secondaryAccent} />
            <Text style={styles.infoTitle}>About Wearable SpO₂</Text>
          </View>
          <Text style={styles.infoText}>
            Blood oxygen saturation measures the percentage of oxygen-carrying hemoglobin in your blood. Healthy daytime ranges typically vary between 95% and 100%.
          </Text>
          <View style={styles.disclaimerBox}>
            <Text style={styles.disclaimerText}>
              Important Notice: Wearable SpO₂ measurements from screenless fitness bands are optical reflections and serve as wellness estimates. They are NOT intended for medical diagnosis, disease screening, or clinical decision making.
            </Text>
          </View>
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
    marginVertical: 12,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 217, 255, 0.1)',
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
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  number: {
    color: darkColors.textPrimary,
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -1,
  },
  unit: {
    color: darkColors.textSecondary,
    fontSize: 20,
    fontWeight: '600',
  },
  subtext: {
    color: darkColors.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
  chartCard: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    padding: 16,
    marginVertical: 8,
  },
  chartTitle: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 20,
    marginVertical: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 14,
    alignItems: 'center',
  },
  statLabel: {
    color: darkColors.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: darkColors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    padding: 18,
    marginTop: 10,
  },
  infoTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  infoTitle: {
    color: darkColors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  infoText: {
    color: darkColors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  disclaimerBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  disclaimerText: {
    color: darkColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
});
