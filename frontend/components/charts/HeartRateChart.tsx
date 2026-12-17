import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle, Line, Text as SvgText } from 'react-native-svg';
import { darkColors } from '../../constants/colors';

interface HeartRateChartProps {
  data: { time: string; value: number }[];
  height?: number;
  lineColor?: string;
}

export const HeartRateChart: React.FC<HeartRateChartProps> = ({
  data,
  height = 180,
  lineColor = darkColors.danger,
}) => {
  const screenWidth = Dimensions.get('window').width;
  const width = screenWidth - 72; // Padding margin compensation

  if (!data || data.length === 0) {
    return <View style={{ height }} />;
  }

  const values = data.map((d) => d.value);
  const minVal = Math.max(40, Math.min(...values) - 10);
  const maxVal = Math.max(...values) + 10;
  const valRange = maxVal - minVal || 1;

  const getX = (index: number) => {
    if (data.length <= 1) return width / 2;
    return (index / (data.length - 1)) * width;
  };

  const getY = (val: number) => {
    return height - 30 - ((val - minVal) / valRange) * (height - 50);
  };

  // Build bezier smooth path
  let pathD = `M ${getX(0)} ${getY(data[0].value)}`;
  for (let i = 0; i < data.length - 1; i++) {
    const x0 = getX(i);
    const y0 = getY(data[i].value);
    const x1 = getX(i + 1);
    const y1 = getY(data[i + 1].value);
    const cp1x = x0 + (x1 - x0) / 2;
    const cp2x = x0 + (x1 - x0) / 2;
    pathD += ` C ${cp1x} ${y0}, ${cp2x} ${y1}, ${x1} ${y1}`;
  }

  const fillD = `${pathD} L ${getX(data.length - 1)} ${height - 20} L ${getX(0)} ${height - 20} Z`;

  return (
    <View style={[styles.container, { height }]}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="hrFillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={lineColor} stopOpacity="0.35" />
            <Stop offset="100%" stopColor={lineColor} stopOpacity="0.0" />
          </LinearGradient>
        </Defs>

        {/* Horizontal reference grid lines */}
        {[0.25, 0.5, 0.75].map((fraction, idx) => {
          const y = height - 30 - fraction * (height - 50);
          return (
            <Line
              key={idx}
              x1="0"
              y1={y}
              x2={width}
              y2={y}
              stroke="rgba(255, 255, 255, 0.06)"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
          );
        })}

        {/* Gradient area under line */}
        <Path d={fillD} fill="url(#hrFillGradient)" />

        {/* Main curve */}
        <Path d={pathD} fill="none" stroke={lineColor} strokeWidth="3" strokeLinecap="round" />

        {/* Points & Time markers */}
        {data.map((point, idx) => {
          const cx = getX(idx);
          const cy = getY(point.value);
          return (
            <React.Fragment key={idx}>
              <Circle
                cx={cx}
                cy={cy}
                r="4"
                fill={darkColors.background}
                stroke={lineColor}
                strokeWidth="2"
              />
              <SvgText
                x={cx}
                y={height - 4}
                fill={darkColors.textMuted}
                fontSize="10"
                textAnchor="middle"
              >
                {point.time}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
});
