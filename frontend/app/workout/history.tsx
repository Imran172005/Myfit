import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { WorkoutCard } from '../../components/workout/WorkoutCard';
import { useWorkoutStore } from '../../store/workoutStore';
import { EmptyState } from '../../components/common/EmptyState';
import { useRouter } from 'expo-router';

export default function WorkoutHistoryScreen() {
  const router = useRouter();
  const { workoutHistory } = useWorkoutStore();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Workout History" showBack />

      <FlatList
        data={workoutHistory}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <WorkoutCard
            workout={item}
            onPress={() => {
              router.push({
                pathname: '/workout/summary',
                params: { workoutData: JSON.stringify(item) },
              });
            }}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="🏃‍♂️"
            title="No Workouts Yet"
            description="Start your first workout from the Workout tab to see your historical sessions here."
            actionLabel="Start Workout"
            onAction={() => router.push('/(tabs)/workout')}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
});
