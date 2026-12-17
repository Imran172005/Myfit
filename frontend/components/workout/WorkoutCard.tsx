import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { darkColors } from '../../constants/colors';
import { BorderRadius } from '../../constants/spacing';
import { CompletedWorkout } from '../../types/workout';
import { formatDurationSeconds, formatMinutesToHoursMinutes } from '../../utils/formatDuration';
import { formatDateShort } from '../../utils/formatDate';

interface WorkoutCardProps {
  workout: CompletedWorkout;
  onPress?: () => void;
}

export const WorkoutCard: React.FC<WorkoutCardProps> = ({ workout, onPress }) => {
  const getIcon = () => {
    switch (workout.type) {
      case 'Running':
        return '🏃‍♂️';
      case 'Walking':
        return '🚶‍♂️';
      case 'Cycling':
        return '🚴‍♂️';
      case 'Gym':
        return '🏋️‍♂️';
      case 'HIIT':
        return '⚡';
      case 'Yoga':
        return '🧘';
      default:
        return '🏅';
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.75 : 1}
      onPress={onPress}
      disabled={!onPress}
      style={styles.container}
    >
      <View style={styles.topRow}>
        <View style={styles.typeInfo}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconEmoji}>{getIcon()}</Text>
          </View>
          <View>
            <Text style={styles.workoutType}>{workout.type}</Text>
            <Text style={styles.timeAgo}>{formatDateShort(workout.startTime)}</Text>
          </View>
        </View>

        <View style={styles.durationPill}>
          <Text style={styles.durationText}>
            {formatMinutesToHoursMinutes(Math.round(workout.durationSeconds / 60))}
          </Text>
        </View>
      </View>

      <View style={styles.metricsGrid}>
        {workout.distanceKm > 0 && (
          <View style={styles.metricCol}>
            <Text style={styles.metricVal}>{workout.distanceKm} km</Text>
            <Text style={styles.metricLabel}>Distance</Text>
          </View>
        )}

        <View style={styles.metricCol}>
          <Text style={styles.metricVal}>{workout.calories} kcal</Text>
          <Text style={styles.metricLabel}>Burned</Text>
        </View>

        <View style={styles.metricCol}>
          <Text style={styles.metricVal}>{workout.avgHeartRate} BPM</Text>
          <Text style={styles.metricLabel}>Avg HR</Text>
        </View>

        {workout.pace && (
          <View style={styles.metricCol}>
            <Text style={styles.metricVal}>{workout.pace}</Text>
            <Text style={styles.metricLabel}>Pace</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 16,
    marginVertical: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  typeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(108, 99, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 20,
  },
  workoutType: {
    color: darkColors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  timeAgo: {
    color: darkColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  durationPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  durationText: {
    color: darkColors.secondaryAccent,
    fontSize: 12,
    fontWeight: '700',
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 14,
    padding: 12,
  },
  metricCol: {
    alignItems: 'center',
    flex: 1,
  },
  metricVal: {
    color: darkColors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  metricLabel: {
    color: darkColors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
});
