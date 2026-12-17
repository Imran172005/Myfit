import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { ActivityChart } from '../../components/charts/ActivityChart';
import { useHealthStore } from '../../store/healthStore';
import { BorderRadius } from '../../constants/spacing';

export default function CaloriesScreen() {
  const { calories, restingCalories, activityCalories, workoutCalories } = useHealthStore();

  const weeklyCalories = [
    { label: 'Mon', value: 1950 },
    { label: 'Tue', value: 2120 },
    { label: 'Wed', value: 1780 },
    { label: 'Thu', value: 2350 },
    { label: 'Fri', value: 2040 },
    { label: 'Sat', value: 2420 },
    { label: 'Sun', value: calories },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Active Energy" showBack showBattery />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroSub}>TOTAL BURN TODAY</Text>
          <View style={styles.heroRow}>
            <Text style={styles.heroNumber}>{calories.toLocaleString()}</Text>
            <Text style={styles.heroUnit}>kcal</Text>
          </View>
        </View>

        {/* Burn Breakdown Card */}
        <View style={styles.breakdownCard}>
          <Text style={styles.cardTitle}>Calorie Breakdown</Text>

          <View style={styles.breakdownRow}>
            <View style={styles.breakdownLabelGroup}>
              <View style={[styles.dot, { backgroundColor: '#6C63FF' }]} />
              <Text style={styles.breakdownLabel}>Resting Metabolism (BMR)</Text>
            </View>
            <Text style={styles.breakdownValue}>{restingCalories.toLocaleString()} kcal</Text>
          </View>

          <View style={styles.breakdownRow}>
            <View style={styles.breakdownLabelGroup}>
              <View style={[styles.dot, { backgroundColor: '#00D9FF' }]} />
              <Text style={styles.breakdownLabel}>Daily Movement Activity</Text>
            </View>
            <Text style={styles.breakdownValue}>{activityCalories} kcal</Text>
          </View>

          <View style={styles.breakdownRow}>
            <View style={styles.breakdownLabelGroup}>
              <View style={[styles.dot, { backgroundColor: '#FFB547' }]} />
              <Text style={styles.breakdownLabel}>Tracked Workouts</Text>
            </View>
            <Text style={styles.breakdownValue}>{workoutCalories} kcal</Text>
          </View>
        </View>

        {/* Weekly Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.cardTitle}>Weekly Calorie Burn Trend</Text>
          <ActivityChart
            data={weeklyCalories}
            targetGoal={2200}
            activeColor={darkColors.warning}
          />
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
  heroSub: {
    color: darkColors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 8,
  },
  heroNumber: {
    color: darkColors.textPrimary,
    fontSize: 46,
    fontWeight: '800',
    letterSpacing: -1,
  },
  heroUnit: {
    color: darkColors.textSecondary,
    fontSize: 18,
    fontWeight: '600',
  },
  breakdownCard: {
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
    marginBottom: 14,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.04)',
  },
  breakdownLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  breakdownLabel: {
    color: darkColors.textPrimary,
    fontSize: 14,
  },
  breakdownValue: {
    color: darkColors.textSecondary,
    fontSize: 14,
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
});
