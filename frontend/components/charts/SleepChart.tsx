import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { darkColors } from '../../constants/colors';
import { SleepStages } from '../../types/health';

interface SleepChartProps {
  sleep: SleepStages;
}

export const SleepChart: React.FC<SleepChartProps> = ({ sleep }) => {
  const { totalMinutes, deepMinutes, lightMinutes, awakeMinutes, bedtime, wakeTime } = sleep;

  const deepPercent = Math.round((deepMinutes / totalMinutes) * 100);
  const lightPercent = Math.round((lightMinutes / totalMinutes) * 100);
  const awakePercent = Math.max(1, 100 - deepPercent - lightPercent);

  return (
    <View style={styles.container}>
      {/* Time Boundary Markers */}
      <View style={styles.timeHeader}>
        <View>
          <Text style={styles.timeSub}>Bedtime</Text>
          <Text style={styles.timeMain}>{bedtime}</Text>
        </View>
        <View style={styles.timelineDivider}>
          <Text style={styles.totalDuration}>7h 32m Total</Text>
          <View style={styles.dashLine} />
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.timeSub}>Wake Time</Text>
          <Text style={styles.timeMain}>{wakeTime}</Text>
        </View>
      </View>

      {/* Horizontal Segmented Bar */}
      <View style={styles.barTrack}>
        <View style={[styles.barSegment, { width: `${deepPercent}%`, backgroundColor: '#4C40F7' }]} />
        <View style={[styles.barSegment, { width: `${lightPercent}%`, backgroundColor: '#00D9FF' }]} />
        <View style={[styles.barSegment, { width: `${awakePercent}%`, backgroundColor: '#FFB547' }]} />
      </View>

      {/* Stages Summary Breakdown */}
      <View style={styles.stagesGrid}>
        <View style={styles.stageCard}>
          <View style={[styles.stageDot, { backgroundColor: '#4C40F7' }]} />
          <Text style={styles.stageTitle}>Deep Sleep</Text>
          <Text style={styles.stageValue}>2h 10m</Text>
          <Text style={styles.stageSub}>{deepPercent}% of night</Text>
        </View>

        <View style={styles.stageCard}>
          <View style={[styles.stageDot, { backgroundColor: '#00D9FF' }]} />
          <Text style={styles.stageTitle}>Light Sleep</Text>
          <Text style={styles.stageValue}>4h 42m</Text>
          <Text style={styles.stageSub}>{lightPercent}% of night</Text>
        </View>

        <View style={styles.stageCard}>
          <View style={[styles.stageDot, { backgroundColor: '#FFB547' }]} />
          <Text style={styles.stageTitle}>Awake</Text>
          <Text style={styles.stageValue}>40m</Text>
          <Text style={styles.stageSub}>{awakePercent}%</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  timeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  timeSub: {
    color: darkColors.textMuted,
    fontSize: 11,
  },
  timeMain: {
    color: darkColors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2,
  },
  timelineDivider: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 12,
  },
  totalDuration: {
    color: darkColors.secondaryAccent,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  dashLine: {
    width: '100%',
    height: 1,
    backgroundColor: darkColors.border,
  },
  barTrack: {
    flexDirection: 'row',
    height: 24,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  barSegment: {
    height: '100%',
  },
  stagesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 18,
  },
  stageCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  stageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 6,
  },
  stageTitle: {
    color: darkColors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  stageValue: {
    color: darkColors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  stageSub: {
    color: darkColors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
});
