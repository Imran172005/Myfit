import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { ActivityChart } from '../../components/charts/ActivityChart';
import { useHealthStore } from '../../store/healthStore';
import { BorderRadius } from '../../constants/spacing';

type ViewMode = 'Daily' | 'Weekly';

export default function StepsScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('Daily');
  const { steps, stepGoal, distance, calories, hourlySteps } = useHealthStore();

  const progressPercent = Math.min(100, Math.round((steps / stepGoal) * 100));

  const dailyChartData = hourlySteps.map((h) => ({
    label: h.time,
    value: h.value,
  }));

  const weeklyChartData = [
    { label: 'Mon', value: 8420 },
    { label: 'Tue', value: 10150 },
    { label: 'Wed', value: 7600 },
    { label: 'Thu', value: 10420 },
    { label: 'Fri', value: 8900 },
    { label: 'Sat', value: 11200 },
    { label: 'Sun', value: steps },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Daily Steps" showBack showBattery />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Toggle Mode */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, viewMode === 'Daily' && styles.tabActive]}
            onPress={() => setViewMode('Daily')}
          >
            <Text style={[styles.tabText, viewMode === 'Daily' && styles.tabTextActive]}>
              Hourly Activity
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, viewMode === 'Weekly' && styles.tabActive]}
            onPress={() => setViewMode('Weekly')}
          >
            <Text style={[styles.tabText, viewMode === 'Weekly' && styles.tabTextActive]}>
              Weekly Overview
            </Text>
          </TouchableOpacity>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>TODAY'S PROGRESS</Text>
          <View style={styles.heroRow}>
            <Text style={styles.heroNumber}>{steps.toLocaleString()}</Text>
            <Text style={styles.heroUnit}>steps</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>

          <View style={styles.goalRow}>
            <Text style={styles.goalText}>Goal: {stepGoal.toLocaleString()}</Text>
            <Text style={styles.percentText}>{progressPercent}% Reached</Text>
          </View>
        </View>

        {/* Activity Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>
            {viewMode === 'Daily' ? 'Hourly Activity Distribution' : 'Weekly Step Performance'}
          </Text>
          <ActivityChart
            data={viewMode === 'Daily' ? dailyChartData : weeklyChartData}
            targetGoal={viewMode === 'Daily' ? 2500 : stepGoal}
            activeColor={darkColors.primaryAccent}
          />
        </View>

        {/* Associated Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statEmoji}>🏃</Text>
            <Text style={styles.statVal}>{distance} km</Text>
            <Text style={styles.statLabel}>Distance Walked</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statVal}>{calories.toLocaleString()} kcal</Text>
            <Text style={styles.statLabel}>Active Energy</Text>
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
  tabs: {
    flexDirection: 'row',
    backgroundColor: darkColors.card,
    borderRadius: 14,
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 4,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 10,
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
  heroTitle: {
    color: darkColors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginVertical: 8,
  },
  heroNumber: {
    color: darkColors.textPrimary,
    fontSize: 44,
    fontWeight: '800',
    letterSpacing: -1,
  },
  heroUnit: {
    color: darkColors.textSecondary,
    fontSize: 18,
    fontWeight: '600',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: darkColors.primaryAccent,
    borderRadius: 4,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  goalText: {
    color: darkColors.textMuted,
    fontSize: 12,
  },
  percentText: {
    color: darkColors.secondaryAccent,
    fontSize: 12,
    fontWeight: '700',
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
    gap: 12,
    marginHorizontal: 20,
    marginVertical: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 16,
    alignItems: 'center',
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  statVal: {
    color: darkColors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    color: darkColors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
});
