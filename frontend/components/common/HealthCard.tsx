import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { darkColors } from '../../constants/colors';
import { BorderRadius } from '../../constants/spacing';
import { LinearGradient } from 'expo-linear-gradient';

interface HealthCardProps {
  icon: string;
  iconColor?: string;
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  trend?: string;
  trendPositive?: boolean;
  progressBar?: {
    current: number;
    target: number;
    color?: string;
  };
  onPress?: () => void;
  accentColor?: string;
}

export const HealthCard: React.FC<HealthCardProps> = ({
  icon,
  title,
  value,
  unit,
  subtitle,
  trend,
  trendPositive = true,
  progressBar,
  onPress,
  accentColor = darkColors.primaryAccent,
}) => {
  const progressRatio = progressBar ? Math.min(1, Math.max(0, progressBar.current / progressBar.target)) : 0;

  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.75 : 1}
      onPress={onPress}
      style={styles.cardContainer}
      disabled={!onPress}
    >
      <LinearGradient
        colors={['#131B2C', '#0E1524']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Top Header */}
        <View style={styles.topRow}>
          <View style={styles.iconContainer}>
            <Text style={styles.iconEmoji}>{icon}</Text>
          </View>
          {trend && (
            <View style={[styles.trendBadge, { backgroundColor: trendPositive ? 'rgba(53, 208, 127, 0.12)' : 'rgba(255, 92, 122, 0.12)' }]}>
              <Text style={[styles.trendText, { color: trendPositive ? darkColors.success : darkColors.danger }]}>
                {trend}
              </Text>
            </View>
          )}
        </View>

        {/* Title */}
        <Text style={styles.title}>{title}</Text>

        {/* Primary Value & Unit */}
        <View style={styles.valueRow}>
          <Text style={styles.valueText}>{value}</Text>
          {unit && <Text style={styles.unitText}>{unit}</Text>}
        </View>

        {/* Optional Subtitle / Status */}
        {subtitle && (
          <Text style={[styles.subtitle, { color: darkColors.textSecondary }]}>{subtitle}</Text>
        )}

        {/* Progress Bar (e.g. for Steps) */}
        {progressBar && (
          <View style={styles.progressSection}>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${progressRatio * 100}%`,
                    backgroundColor: progressBar.color || accentColor,
                  },
                ]}
              />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressCurrent}>
                {progressBar.current.toLocaleString()}
              </Text>
              <Text style={styles.progressTarget}>
                Goal: {progressBar.target.toLocaleString()}
              </Text>
            </View>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: BorderRadius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: darkColors.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  gradient: {
    padding: 16,
    borderRadius: BorderRadius.card,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 20,
  },
  trendBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '600',
  },
  title: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  valueText: {
    color: darkColors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  unitText: {
    color: darkColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  progressSection: {
    marginTop: 12,
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  progressCurrent: {
    color: darkColors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  progressTarget: {
    color: darkColors.textMuted,
    fontSize: 11,
  },
});
