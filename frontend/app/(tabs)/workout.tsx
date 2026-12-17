import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { WorkoutCard } from '../../components/workout/WorkoutCard';
import { useWorkoutStore } from '../../store/workoutStore';
import { WorkoutType } from '../../types/workout';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';

export default function WorkoutTabScreen() {
  const router = useRouter();
  const { startWorkout, workoutHistory } = useWorkoutStore();
  const [selectedType, setSelectedType] = useState<WorkoutType>('Running');

  const categories: { type: WorkoutType; icon: string; desc: string }[] = [
    { type: 'Running', icon: '🏃‍♂️', desc: 'GPS route & cadence tracking' },
    { type: 'Walking', icon: '🚶‍♂️', desc: 'Active walking & step pacing' },
    { type: 'Cycling', icon: '🚴‍♂️', desc: 'Distance & cardio endurance' },
    { type: 'Gym', icon: '🏋️‍♂️', desc: 'Strength & resistance training' },
    { type: 'HIIT', icon: '⚡', desc: 'High intensity interval intervals' },
    { type: 'Yoga', icon: '🧘', desc: 'Mobility, mindfulness & stretch' },
    { type: 'Other', icon: '🏅', desc: 'General fitness session' },
  ];

  const handleStartWorkout = () => {
    startWorkout(selectedType);
    router.push('/workout/active');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Workout Hub"
        showBandStatus
        rightAction={
          <TouchableOpacity onPress={() => router.push('/workout/history')}>
            <Ionicons name="time-outline" size={24} color={darkColors.textSecondary} />
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Category Carousel / Grid */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>SELECT ACTIVITY</Text>
          <Text style={styles.sectionSub}>Screenless Real-Time Tracking</Text>
        </View>

        <View style={styles.categoryGrid}>
          {categories.map((item) => {
            const isSelected = selectedType === item.type;
            return (
              <TouchableOpacity
                key={item.type}
                style={[styles.categoryCard, isSelected && styles.categoryCardSelected]}
                activeOpacity={0.75}
                onPress={() => setSelectedType(item.type)}
              >
                <View style={[styles.iconCircle, isSelected && styles.iconCircleSelected]}>
                  <Text style={styles.iconEmoji}>{item.icon}</Text>
                </View>
                <Text style={[styles.categoryName, isSelected && styles.categoryNameSelected]}>
                  {item.type}
                </Text>
                <Text style={styles.categoryDesc}>{item.desc}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Start Workout Action Card */}
        <View style={styles.startCard}>
          <View style={styles.startCardHeader}>
            <Text style={styles.selectedTitle}>{selectedType} Workout</Text>
            <View style={styles.sensorBadge}>
              <View style={styles.greenDot} />
              <Text style={styles.sensorText}>Band Ready</Text>
            </View>
          </View>
          <Text style={styles.startCardSub}>
            Real-time optical heart rate, distance, and calorie expenditure will stream directly from your MYFIT wearable.
          </Text>
          <PrimaryButton
            title={`Start ${selectedType}`}
            onPress={handleStartWorkout}
            icon={<Ionicons name="play" size={20} color="#FFFFFF" />}
            style={{ marginTop: 14 }}
          />
        </View>

        {/* Recent Workouts Log */}
        {workoutHistory.length > 0 && (
          <View style={styles.historySection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>RECENT WORKOUTS</Text>
              <TouchableOpacity onPress={() => router.push('/workout/history')}>
                <Text style={styles.seeAllText}>See All →</Text>
              </TouchableOpacity>
            </View>

            {workoutHistory.slice(0, 2).map((w) => (
              <WorkoutCard
                key={w.id}
                workout={w}
                onPress={() =>
                  router.push({
                    pathname: '/workout/summary',
                    params: { workoutData: JSON.stringify(w) },
                  })
                }
              />
            ))}
          </View>
        )}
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
    paddingBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 14,
    marginBottom: 10,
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
  seeAllText: {
    color: darkColors.secondaryAccent,
    fontSize: 13,
    fontWeight: '600',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: darkColors.border,
    padding: 16,
  },
  categoryCardSelected: {
    borderColor: darkColors.primaryAccent,
    backgroundColor: 'rgba(108, 99, 255, 0.08)',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  iconCircleSelected: {
    backgroundColor: 'rgba(108, 99, 255, 0.2)',
  },
  iconEmoji: {
    fontSize: 22,
  },
  categoryName: {
    color: darkColors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  categoryNameSelected: {
    color: darkColors.primaryAccent,
  },
  categoryDesc: {
    color: darkColors.textMuted,
    fontSize: 11,
    marginTop: 4,
    lineHeight: 15,
  },
  startCard: {
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.cardLarge,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    padding: 20,
    marginTop: 18,
  },
  startCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedTitle: {
    color: darkColors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  sensorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(53, 208, 127, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 6,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: darkColors.success,
  },
  sensorText: {
    color: darkColors.success,
    fontSize: 11,
    fontWeight: '600',
  },
  startCardSub: {
    color: darkColors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  historySection: {
    marginTop: 12,
    paddingHorizontal: 20,
  },
});
