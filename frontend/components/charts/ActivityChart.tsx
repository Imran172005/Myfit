import React from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import Svg, { Rect, Line, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { darkColors } from '../../constants/colors';

interface ActivityBarItem {
  label: string;
  value: number;
  goal?: number;
}

interface ActivityChartProps {
  data: ActivityBarItem[];
  height?: number;
  activeColor?: string;
  targetGoal?: number;
}

export const ActivityChart: React.FC<ActivityChartProps> = ({
  data,
  height = 170,
  activeColor = darkColors.primaryAccent,
  targetGoal = 10000,
}) => {
  const screenWidth = Dimensions.get('window').width;
  const width = screenWidth - 72;

  const maxVal = Math.max(...data.map((d) => d.value), targetGoal) * 1.15;
  const barWidth = Math.max(16, (width / data.length) * 0.45);

  const getY = (val: number) => {
    return height - 25 - (val / maxVal) * (height - 45);
  };

  const goalY = getY(targetGoal);

  return (
    <View style={[styles.container, { height }]}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={activeColor} />
            <Stop offset="100%" stopColor="#4C40F7" />
          </LinearGradient>
        </Defs>

        {/* Target Goal Dotted Line */}
        <Line
          x1="0"
          y1={goalY}
          x2={width}
          y2={goalY}
          stroke={darkColors.secondaryAccent}
          strokeDasharray="4 4"
          strokeWidth="1.5"
        />

        {/* Bars */}
        {data.map((item, idx) => {
          const slotWidth = width / data.length;
          const x = idx * slotWidth + (slotWidth - barWidth) / 2;
          const barHeight = Math.max(4, (item.value / maxVal) * (height - 45));
          const y = height - 25 - barHeight;
          const isGoalMet = item.value >= targetGoal;

          return (
            <React.Fragment key={idx}>
              <Rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={barWidth / 2}
                fill={isGoalMet ? darkColors.success : 'url(#barGradient)'}
              />
              <SvgText
                x={x + barWidth / 2}
                y={height - 6}
                fill={darkColors.textSecondary}
                fontSize="11"
                fontWeight="600"
                textAnchor="middle"
              >
                {item.label}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: activeColor }]} />
          <Text style={styles.legendText}>Activity</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendLine, { borderColor: darkColors.secondaryAccent }]} />
          <Text style={styles.legendText}>Goal ({targetGoal.toLocaleString()})</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  legendRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 6,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendLine: {
    width: 14,
    height: 0,
    borderTopWidth: 2,
    borderStyle: 'dashed',
  },
  legendText: {
    color: darkColors.textMuted,
    fontSize: 11,
  },
});
