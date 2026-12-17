import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { HeartRateChart } from '../../components/charts/HeartRateChart';
import { useHealthStore } from '../../store/healthStore';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';

type Period = 'Today' | 'Week' | 'Month';

export default function HeartRateScreen() {
  const [period, setPeriod] = useState<Period>('Today');
  const { heartRate, avgHeartRate, restingHeartRate, maxHeartRate, minHeartRate, hourlyHeartRate } =
    useHealthStore();

  const getChartData = () => {
    if (period === 'Week') {
      return [
        { time: 'Mon', value: 72 },
        { time: 'Tue', value: 75 },
        { time: 'Wed', value: 71 },
        { time: 'Thu', value: 78 },
        { time: 'Fri', value: 74 },
        { time: 'Sat', value: 76 },
        { time: 'Sun', value: heartRate },
      ];
    }
    if (period === 'Month') {
      return [
        { time: 'W1', value: 73 },
        { time: 'W2', value: 74 },
        { time: 'W3', value: 72 },
        { time: 'W4', value: 75 },
      ];
    }
    return hourlyHeartRate;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Heart Rate" showBack showBattery />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Period Selector Tabs */}
        <View style={styles.periodTabs}>
          {(['Today', 'Week', 'Month'] as Period[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabItem, period === tab && styles.tabActive]}
              onPress={() => setPeriod(tab)}
            >
              <Text style={[styles.tabText, period === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Current Hero Stat */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={styles.heartCircle}>
              <Ionicons name="heart" size={26} color={darkColors.danger} />
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Normal Rhythm</Text>
            </View>
          </View>

          <View style={styles.heroValueRow}>
            <Text style={styles.heroNumber}>{heartRate}</Text>
            <Text style={styles.heroUnit}>BPM</Text>
          </View>
          <Text style={styles.heroSub}>Live optical sensor telemetry</Text>
        </View>

        {/* 24-Hour Line Chart Card */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>{period} Heart Rate Curve</Text>
          <HeartRateChart data={getChartData()} height={190} lineColor={darkColors.danger} />
        </View>

        {/* Breakdown Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Average</Text>
            <Text style={styles.statValue}>{avgHeartRate} BPM</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Resting</Text>
            <Text style={styles.statValue}>{restingHeartRate} BPM</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Maximum</Text>
            <Text style={[styles.statValue, { color: darkColors.danger }]}>{maxHeartRate} BPM</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Minimum</Text>
            <Text style={[styles.statValue, { color: darkColors.secondaryAccent }]}>
              {minHeartRate} BPM
            </Text>
          </View>
        </View>

        {/* Medical Disclaimer Banner */}
        <View style={styles.disclaimerCard}>
          <Ionicons name="information-circle-outline" size={20} color={darkColors.textSecondary} />
          <Text style={styles.disclaimerText}>
            Heart rate data collected by the MYFIT wearable is intended for fitness tracking and wellness insight only. It is not intended for medical diagnosis or clinical monitoring.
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
  periodTabs: {
    flexDirection: 'row',
    backgroundColor: darkColors.card,
    borderRadius: 16,
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 4,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 12,
  },
  tabActive: {
    backgroundColor: darkColors.primaryAccent,
  },
  tabText: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  heroCard: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.cardLarge,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    padding: 20,
    marginVertical: 8,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  heartCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 92, 122, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    backgroundColor: 'rgba(53, 208, 127, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(53, 208, 127, 0.3)',
  },
  statusText: {
    color: darkColors.success,
    fontSize: 12,
    fontWeight: '600',
  },
  heroValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  heroNumber: {
    color: darkColors.textPrimary,
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -1,
  },
  heroUnit: {
    color: darkColors.textSecondary,
    fontSize: 18,
    fontWeight: '600',
  },
  heroSub: {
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
    marginVertical: 10,
  },
  chartTitle: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginHorizontal: 20,
    marginVertical: 8,
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 16,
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
  disclaimerCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 14,
    marginHorizontal: 20,
    marginTop: 14,
    gap: 10,
  },
  disclaimerText: {
    flex: 1,
    color: darkColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
});
