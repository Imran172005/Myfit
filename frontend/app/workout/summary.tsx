import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { HeartRateChart } from '../../components/charts/HeartRateChart';
import { useWorkoutStore } from '../../store/workoutStore';
import { CompletedWorkout } from '../../types/workout';
import { formatMinutesToHoursMinutes } from '../../utils/formatDuration';
import { BorderRadius } from '../../constants/spacing';
import { LinearGradient } from 'expo-linear-gradient';

export default function WorkoutSummaryScreen() {
  const router = useRouter();
  const { workoutData } = useLocalSearchParams<{ workoutData: string }>();
  const saveWorkout = useWorkoutStore((s) => s.saveWorkout);

  let workout: CompletedWorkout = {
    id: 'w-summary',
    type: 'Running',
    startTime: new Date(Date.now() - 32 * 60000).toISOString(),
    endTime: new Date().toISOString(),
    durationSeconds: 1920,
    distanceKm: 3.8,
    calories: 320,
    steps: 4120,
    avgHeartRate: 142,
    maxHeartRate: 165,
    pace: '8:25 /km',
  };

  if (workoutData) {
    try {
      workout = JSON.parse(workoutData);
    } catch {
      // Fallback to sample workout
    }
  }

  const sampleGraphPoints = [
    { time: '0m', value: 95 },
    { time: '8m', value: 128 },
    { time: '16m', value: 145 },
    { time: '24m', value: 158 },
    { time: '32m', value: 138 },
  ];

  const handleSave = () => {
    saveWorkout(workout);
    router.replace('/(tabs)/workout');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Workout Summary" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Celebration Header */}
        <View style={styles.celebrationCard}>
          <LinearGradient
            colors={['#171B33', '#111528']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            <Text style={styles.fireIcon}>🔥</Text>
            <Text style={styles.title}>Great Work!</Text>
            <Text style={styles.sub}>
              You crushed your {workout.type} session. Data is synced with your MYFIT log.
            </Text>
          </LinearGradient>
        </View>

        {/* Stats 2x3 Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Duration</Text>
            <Text style={styles.statValue}>
              {formatMinutesToHoursMinutes(Math.round(workout.durationSeconds / 60))}
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Calories Burned</Text>
            <Text style={styles.statValue}>{workout.calories} kcal</Text>
          </View>

          {workout.distanceKm > 0 && (
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Distance</Text>
              <Text style={styles.statValue}>{workout.distanceKm} km</Text>
            </View>
          )}

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Average Heart Rate</Text>
            <Text style={[styles.statValue, { color: darkColors.danger }]}>
              {workout.avgHeartRate} BPM
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Max Heart Rate</Text>
            <Text style={[styles.statValue, { color: darkColors.danger }]}>
              {workout.maxHeartRate} BPM
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total Steps</Text>
            <Text style={styles.statValue}>{workout.steps.toLocaleString()}</Text>
          </View>
        </View>

        {/* Heart Rate Intensity Graph */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Heart Rate Intensity Curve</Text>
          <HeartRateChart data={sampleGraphPoints} height={170} lineColor={darkColors.danger} />
        </View>

        {/* Action Button */}
        <View style={styles.actionContainer}>
          <PrimaryButton title="Save Workout" onPress={handleSave} />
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
    paddingBottom: 40,
  },
  celebrationCard: {
    marginHorizontal: 20,
    borderRadius: BorderRadius.cardLarge,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.3)',
    marginVertical: 12,
  },
  gradient: {
    padding: 24,
    alignItems: 'center',
  },
  fireIcon: {
    fontSize: 44,
    marginBottom: 8,
  },
  title: {
    color: darkColors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  sub: {
    color: darkColors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
    paddingHorizontal: 16,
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
    fontSize: 20,
    fontWeight: '700',
  },
  chartCard: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    padding: 16,
    marginVertical: 12,
  },
  chartTitle: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  actionContainer: {
    marginHorizontal: 20,
    marginTop: 12,
  },
});
