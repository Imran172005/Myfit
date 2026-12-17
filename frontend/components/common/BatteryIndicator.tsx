import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { darkColors } from '../../constants/colors';
import Svg, { Rect, Path } from 'react-native-svg';

interface BatteryIndicatorProps {
  percentage: number;
  showText?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const BatteryIndicator: React.FC<BatteryIndicatorProps> = ({
  percentage,
  showText = true,
  size = 'medium',
}) => {
  const isLow = percentage <= 20;
  const isCharging = false;

  const getColor = () => {
    if (isLow) return darkColors.danger;
    if (percentage <= 40) return darkColors.warning;
    return darkColors.success;
  };

  const scale = size === 'small' ? 0.8 : size === 'large' ? 1.2 : 1.0;
  const fillWidth = Math.max(2, Math.min(18, (percentage / 100) * 18));

  return (
    <View style={styles.container}>
      <Svg width={26 * scale} height={14 * scale} viewBox="0 0 26 14" fill="none">
        {/* Battery Outer Shell */}
        <Rect
          x="1"
          y="1"
          width="20"
          height="12"
          rx="3"
          stroke={darkColors.borderHighlight}
          strokeWidth="1.5"
        />
        {/* Terminal Nub */}
        <Path
          d="M23 4.5C23.5 4.8 24 5.4 24 6V8C24 8.6 23.5 9.2 23 9.5"
          stroke={darkColors.borderHighlight}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Filled Level */}
        <Rect
          x="2.5"
          y="2.5"
          width={fillWidth}
          height="9"
          rx="2"
          fill={getColor()}
        />
      </Svg>
      {showText && (
        <Text style={[styles.percentageText, { color: isLow ? darkColors.danger : darkColors.textSecondary }]}>
          {percentage}%
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  percentageText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
