import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { useWorkoutStore } from '../../store/workoutStore';
import { formatDurationSeconds } from '../../utils/formatDuration';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ActiveWorkoutScreen() {
  const router = useRouter();
  const {
    activeWorkout,
    pauseWorkout,
    resumeWorkout,
    tickWorkoutTimer,
    endWorkout,
  } = useWorkoutStore();

  useEffect(() => {
    const timer = setInterval(() => {
      tickWorkoutTimer();
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!activeWorkout) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No workout currently active.</Text>
          <TouchableOpacity
            style={styles.returnBtn}
            onPress={() => router.replace('/(tabs)/workout')}
          >
            <Text style={styles.returnBtnText}>Back to Workouts</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleFinish = () => {
    Alert.alert('End Workout', 'Are you ready to complete this session?', [
      { text: 'Resume', style: 'cancel' },
      {
        text: 'Finish & Save',
        onPress: () => {
          const completed = endWorkout();
          if (completed) {
            router.replace({
              pathname: '/workout/summary',
              params: { workoutData: JSON.stringify(completed) },
            });
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar with Type & Status */}
      <View style={styles.topBar}>
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{activeWorkout.type.toUpperCase()}</Text>
        </View>

        <View style={styles.statusPill}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: activeWorkout.isPaused ? darkColors.warning : darkColors.success },
            ]}
          />
          <Text style={styles.statusLabel}>
            {activeWorkout.isPaused ? 'PAUSED' : 'LIVE TRACKING'}
          </Text>
        </View>
      </View>

      {/* Hero Timer Display */}
      <View style={styles.timerSection}>
        <Text style={styles.timerSub}>ACTIVE DURATION</Text>
        <Text style={styles.timerMain}>
          {formatDurationSeconds(activeWorkout.elapsedSeconds)}
        </Text>
      </View>

      {/* Main HUD Metrics Grid */}
      <View style={styles.hudGrid}>
        {/* Heart Rate Card */}
        <View style={[styles.hudCard, styles.hudCardHeart]}>
          <View style={styles.hudCardHeader}>
            <Ionicons name="heart" size={18} color={darkColors.danger} />
            <Text style={styles.hudCardLabel}>HEART RATE</Text>
          </View>
          <View style={styles.hudValueRow}>
            <Text style={[styles.hudValue, { color: darkColors.danger }]}>
              {activeWorkout.currentHeartRate}
            </Text>
            <Text style={styles.hudUnit}>BPM</Text>
          </View>
          <Text style={styles.hudSub}>Zone 3 • Aerobic</Text>
        </View>

        {/* Calories Card */}
        <View style={styles.hudCard}>
          <View style={styles.hudCardHeader}>
            <Ionicons name="flame" size={18} color={darkColors.warning} />
            <Text style={styles.hudCardLabel}>ACTIVE BURN</Text>
          </View>
          <View style={styles.hudValueRow}>
            <Text style={styles.hudValue}>{activeWorkout.calories}</Text>
            <Text style={styles.hudUnit}>kcal</Text>
          </View>
          <Text style={styles.hudSub}>Energy spent</Text>
        </View>

        {/* Distance Card */}
        <View style={styles.hudCard}>
          <View style={styles.hudCardHeader}>
            <Ionicons name="navigate" size={18} color={darkColors.secondaryAccent} />
            <Text style={styles.hudCardLabel}>DISTANCE</Text>
          </View>
          <View style={styles.hudValueRow}>
            <Text style={styles.hudValue}>{activeWorkout.distanceKm.toFixed(2)}</Text>
            <Text style={styles.hudUnit}>km</Text>
          </View>
          <Text style={styles.hudSub}>Pace: {activeWorkout.pace}</Text>
        </View>

        {/* Steps Card */}
        <View style={styles.hudCard}>
          <View style={styles.hudCardHeader}>
            <Ionicons name="footsteps" size={18} color={darkColors.primaryAccent} />
            <Text style={styles.hudCardLabel}>STEPS</Text>
          </View>
          <View style={styles.hudValueRow}>
            <Text style={styles.hudValue}>{activeWorkout.steps}</Text>
            <Text style={styles.hudUnit}>steps</Text>
          </View>
          <Text style={styles.hudSub}>Cadence ~160 spm</Text>
        </View>
      </View>

      {/* Control Action Buttons */}
      <View style={styles.controlsRow}>
        {activeWorkout.isPaused ? (
          <TouchableOpacity
            style={[styles.controlBtn, styles.resumeBtn]}
            onPress={resumeWorkout}
            activeOpacity={0.8}
          >
            <Ionicons name="play" size={28} color="#FFFFFF" />
            <Text style={styles.btnLabel}>Resume</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.controlBtn, styles.pauseBtn]}
            onPress={pauseWorkout}
            activeOpacity={0.8}
          >
            <Ionicons name="pause" size={28} color="#FFFFFF" />
            <Text style={styles.btnLabel}>Pause</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.controlBtn, styles.finishBtn]}
          onPress={handleFinish}
          activeOpacity={0.8}
        >
          <Ionicons name="stop" size={28} color="#FFFFFF" />
          <Text style={styles.btnLabel}>Finish</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: darkColors.textSecondary,
    fontSize: 16,
    marginBottom: 16,
  },
  returnBtn: {
    backgroundColor: darkColors.primaryAccent,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
  },
  returnBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  typeBadge: {
    backgroundColor: 'rgba(108, 99, 255, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.3)',
  },
  typeText: {
    color: darkColors.primaryAccent,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: darkColors.card,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: darkColors.border,
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusLabel: {
    color: darkColors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
  },
  timerSection: {
    alignItems: 'center',
    marginVertical: 16,
  },
  timerSub: {
    color: darkColors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  timerMain: {
    color: darkColors.textPrimary,
    fontSize: 68,
    fontWeight: '900',
    letterSpacing: -2,
    fontVariant: ['tabular-nums'],
  },
  hudGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  hudCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 16,
  },
  hudCardHeart: {
    borderColor: 'rgba(255, 92, 122, 0.3)',
  },
  hudCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  hudCardLabel: {
    color: darkColors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  hudValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  hudValue: {
    color: darkColors.textPrimary,
    fontSize: 34,
    fontWeight: '800',
  },
  hudUnit: {
    color: darkColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  hudSub: {
    color: darkColors.textMuted,
    fontSize: 11,
    marginTop: 4,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 20,
  },
  controlBtn: {
    flex: 1,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  pauseBtn: {
    backgroundColor: darkColors.card,
    borderWidth: 1.5,
    borderColor: darkColors.borderHighlight,
  },
  resumeBtn: {
    backgroundColor: darkColors.success,
  },
  finishBtn: {
    backgroundColor: darkColors.danger,
  },
  btnLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
