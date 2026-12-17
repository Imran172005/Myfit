import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { ActivityChart } from '../../components/charts/ActivityChart';
import { useHealthStore } from '../../store/healthStore';
import { BorderRadius } from '../../constants/spacing';
import { LinearGradient } from 'expo-linear-gradient';

export default function ActivityScreen() {
  const [timeRange, setTimeRange] = useState<'Week' | 'Month'>('Week');
  const { steps, distance, calories, avgHeartRate, stepGoal } = useHealthStore();

  const weeklyData = [
    { label: 'Mon', value: 8420 },
    { label: 'Tue', value: 10150 },
    { label: 'Wed', value: 7600 },
    { label: 'Thu', value: 10420 },
    { label: 'Fri', value: 8900 },
    { label: 'Sat', value: 11200 },
    { label: 'Sun', value: steps },
  ];

  const monthlyData = [
    { label: 'W1', value: 9200 },
    { label: 'W2', value: 9850 },
    { label: 'W3', value: 8740 },
    { label: 'W4', value: 9410 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Activity Analytics" showBandStatus />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Streak Hero Banner */}
        <View style={styles.streakCard}>
          <LinearGradient
            colors={['#241B10', '#151310']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.streakGradient}
          >
            <View style={styles.streakLeft}>
              <Text style={styles.streakFlame}>🔥</Text>
              <View>
                <Text style={styles.streakTitle}>6 Day Streak</Text>
                <Text style={styles.streakSub}>You hit your activity goal 6 days in a row</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Time Range Filter */}
        <View style={styles.filterRow}>
          {(['Week', 'Month'] as ('Week' | 'Month')[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.filterBtn, timeRange === tab && styles.filterBtnActive]}
              onPress={() => setTimeRange(tab)}
            >
              <Text style={[styles.filterText, timeRange === tab && styles.filterTextActive]}>
                {tab} View
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Big Chart Card */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>{timeRange} Step Volume</Text>
          <ActivityChart
            data={timeRange === 'Week' ? weeklyData : monthlyData}
            targetGoal={stepGoal}
            height={190}
            activeColor={darkColors.primaryAccent}
          />
        </View>

        {/* Core Metrics Grid */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>TODAY'S TOTALS</Text>
        </View>

        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>👣</Text>
            <Text style={styles.metricVal}>{steps.toLocaleString()}</Text>
            <Text style={styles.metricLabel}>Total Steps</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>🏃</Text>
            <Text style={styles.metricVal}>{distance} km</Text>
            <Text style={styles.metricLabel}>Distance</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>🔥</Text>
            <Text style={styles.metricVal}>{calories.toLocaleString()}</Text>
            <Text style={styles.metricLabel}>Calories</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>⏱️</Text>
            <Text style={styles.metricVal}>42 min</Text>
            <Text style={styles.metricLabel}>Active Minutes</Text>
          </View>

          <View style={[styles.metricCard, { width: '100%' }]}>
            <Text style={styles.metricIcon}>❤️</Text>
            <Text style={[styles.metricVal, { color: darkColors.danger }]}>{avgHeartRate} BPM</Text>
            <Text style={styles.metricLabel}>Average Heart Rate</Text>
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
  streakCard: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: BorderRadius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 181, 71, 0.3)',
  },
  streakGradient: {
    padding: 16,
  },
  streakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  streakFlame: {
    fontSize: 34,
  },
  streakTitle: {
    color: darkColors.warning,
    fontSize: 18,
    fontWeight: '800',
  },
  streakSub: {
    color: darkColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  filterRow: {
    flexDirection: 'row',
    backgroundColor: darkColors.card,
    borderRadius: 14,
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 4,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 10,
  },
  filterBtnActive: {
    backgroundColor: darkColors.primaryAccent,
  },
  filterText: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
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
  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 14,
    marginBottom: 8,
  },
  sectionTitle: {
    color: darkColors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  metricCard: {
    width: '48%',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 16,
    alignItems: 'center',
  },
  metricIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  metricVal: {
    color: darkColors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  metricLabel: {
    color: darkColors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
});
