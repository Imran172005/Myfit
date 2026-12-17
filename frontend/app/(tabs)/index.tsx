import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { darkColors } from '../../constants/colors';
import { BandStatus } from '../../components/common/BandStatus';
import { BatteryIndicator } from '../../components/common/BatteryIndicator';
import { FitnessScore } from '../../components/home/FitnessScore';
import { AIInsightCard } from '../../components/home/AIInsightCard';
import { HealthCard } from '../../components/common/HealthCard';
import { useHealthStore } from '../../store/healthStore';
import { useUserStore } from '../../store/userStore';
import { useBandStore } from '../../store/bandStore';
import { getGreeting } from '../../utils/formatDate';

export default function HomeScreen() {
  const router = useRouter();
  const { profile } = useUserStore();
  const { heartRate, spo2, steps, calories, distance, fitnessScore, stepGoal } = useHealthStore();
  const { battery, syncNow } = useBandStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await syncNow();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()},</Text>
          <Text style={styles.userName}>{profile.name} 👋</Text>
        </View>

        <View style={styles.headerRight}>
          <BatteryIndicator percentage={battery} />
          <BandStatus />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={darkColors.secondaryAccent}
          />
        }
      >
        {/* Priority 1: Today's Fitness Score */}
        <FitnessScore scoreData={fitnessScore} />

        {/* Priority 2: AI Daily Insight */}
        <AIInsightCard
          title="MYFIT INSIGHT"
          insight="Your activity is 18% higher than your weekly average. Great consistency!"
          category="activity"
        />

        {/* Priority 3-7: Health Cards Grid */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>HEALTH METRICS</Text>
          <Text style={styles.sectionSub}>Live from Band</Text>
        </View>

        <View style={styles.cardsGrid}>
          {/* Heart Rate Card */}
          <View style={styles.cardHalf}>
            <HealthCard
              icon="❤️"
              title="Heart Rate"
              value={heartRate}
              unit="BPM"
              subtitle="Normal Rhythm"
              trend="+2% vs yesterday"
              trendPositive={true}
              accentColor={darkColors.danger}
              onPress={() => router.push('/health/heart-rate')}
            />
          </View>

          {/* SpO2 Card */}
          <View style={styles.cardHalf}>
            <HealthCard
              icon="🫁"
              title="Blood Oxygen"
              value={spo2}
              unit="%"
              subtitle="Normal"
              accentColor={darkColors.secondaryAccent}
              onPress={() => router.push('/health/spo2')}
            />
          </View>

          {/* Steps Card (Full Width for progress bar) */}
          <View style={styles.cardFull}>
            <HealthCard
              icon="👣"
              title="Daily Steps"
              value={steps.toLocaleString()}
              subtitle="78% of daily goal"
              progressBar={{
                current: steps,
                target: stepGoal,
                color: darkColors.primaryAccent,
              }}
              accentColor={darkColors.primaryAccent}
              onPress={() => router.push('/health/steps')}
            />
          </View>

          {/* Calories Card */}
          <View style={styles.cardHalf}>
            <HealthCard
              icon="🔥"
              title="Calories"
              value={calories.toLocaleString()}
              unit="kcal"
              subtitle="Active burn"
              accentColor={darkColors.warning}
              onPress={() => router.push('/health/calories')}
            />
          </View>

          {/* Distance Card */}
          <View style={styles.cardHalf}>
            <HealthCard
              icon="🏃"
              title="Distance"
              value={distance}
              unit="km"
              subtitle="Today total"
              accentColor={darkColors.secondaryAccent}
              onPress={() => router.push('/health/steps')}
            />
          </View>

          {/* Sleep Card */}
          <View style={styles.cardFull}>
            <HealthCard
              icon="🌙"
              title="Sleep Rest"
              value="7h 32m"
              subtitle="Deep: 2h 10m • Light: 4h 42m • Awake: 40m"
              trend="Score: 84"
              trendPositive={true}
              accentColor="#4C40F7"
              onPress={() => router.push('/health/sleep')}
            />
          </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  greeting: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  userName: {
    color: darkColors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 14,
    marginBottom: 8,
  },
  sectionTitle: {
    color: darkColors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  sectionSub: {
    color: darkColors.secondaryAccent,
    fontSize: 11,
    fontWeight: '600',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  cardHalf: {
    width: '48%',
  },
  cardFull: {
    width: '100%',
  },
});
