import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { darkColors } from '../../constants/colors';
import { BorderRadius } from '../../constants/spacing';
import { LinearGradient } from 'expo-linear-gradient';

interface AIInsightCardProps {
  title?: string;
  insight: string;
  category?: 'activity' | 'sleep' | 'workout' | 'recovery';
}

export const AIInsightCard: React.FC<AIInsightCardProps> = ({
  title = 'MYFIT INSIGHT',
  insight,
  category = 'activity',
}) => {
  const router = useRouter();

  const getIcon = () => {
    switch (category) {
      case 'sleep':
        return '🌙';
      case 'workout':
        return '⚡';
      case 'recovery':
        return '💧';
      default:
        return '✨';
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => router.push('/(tabs)/ai')}
      style={styles.cardContainer}
    >
      <LinearGradient
        colors={['#171B33', '#111528']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <View style={styles.badge}>
            <Text style={styles.icon}>{getIcon()}</Text>
            <Text style={styles.title}>{title}</Text>
          </View>
          <Text style={styles.actionText}>Ask AI →</Text>
        </View>

        <Text style={styles.content}>{insight}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: BorderRadius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.3)',
    shadowColor: darkColors.primaryAccent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 3,
  },
  gradient: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    fontSize: 14,
  },
  title: {
    color: darkColors.primaryAccent,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  actionText: {
    color: darkColors.secondaryAccent,
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    color: darkColors.textPrimary,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
});
