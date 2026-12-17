import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { useUserStore } from '../../store/userStore';
import { useHealthStore } from '../../store/healthStore';
import { useBandStore } from '../../store/bandStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, goals, notifications, themeMode, updateGoals, updateNotifications, setThemeMode, logout } =
    useUserStore();
  const { steps, distance } = useHealthStore();
  const { workoutHistory } = useWorkoutStore();
  const { isDemoMode, toggleDemoMode } = useBandStore();

  const [goalsModalVisible, setGoalsModalVisible] = useState(false);
  const [tempSteps, setTempSteps] = useState(goals.steps);
  const [tempCalories, setTempCalories] = useState(goals.calories);

  const handleSaveGoals = () => {
    updateGoals({ steps: tempSteps, calories: tempCalories });
    setGoalsModalVisible(false);
    Alert.alert('Goals Updated', 'Your daily targets have been synced with MYFIT.');
  };

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out of MYFIT?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Profile" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitial}>{profile.name[0] || 'U'}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileEmail}>{profile.email}</Text>
            <View style={styles.proPill}>
              <Text style={styles.proText}>MYFIT ATHLETE</Text>
            </View>
          </View>
        </View>

        {/* Lifetime Stats 3-Column Bar */}
        <View style={styles.lifetimeStats}>
          <View style={styles.lifetimeItem}>
            <Text style={styles.lifetimeVal}>{workoutHistory.length}</Text>
            <Text style={styles.lifetimeLabel}>Workouts</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.lifetimeItem}>
            <Text style={styles.lifetimeVal}>{steps.toLocaleString()}</Text>
            <Text style={styles.lifetimeLabel}>Steps Today</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.lifetimeItem}>
            <Text style={styles.lifetimeVal}>{distance} km</Text>
            <Text style={styles.lifetimeLabel}>Distance</Text>
          </View>
        </View>

        {/* Section: Band & Device */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>WEARABLE HARDWARE</Text>
          <TouchableOpacity
            style={styles.settingRow}
            activeOpacity={0.7}
            onPress={() => router.push('/band/device')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconWrap, { backgroundColor: 'rgba(0, 217, 255, 0.1)' }]}>
                <Ionicons name="watch-outline" size={20} color={darkColors.secondaryAccent} />
              </View>
              <View>
                <Text style={styles.settingTitle}>Connected Band</Text>
                <Text style={styles.settingSub}>MYFIT Band v1.0 • Battery 82%</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={darkColors.textMuted} />
          </TouchableOpacity>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconWrap, { backgroundColor: 'rgba(108, 99, 255, 0.1)' }]}>
                <Ionicons name="flask-outline" size={20} color={darkColors.primaryAccent} />
              </View>
              <View>
                <Text style={styles.settingTitle}>Simulation Demo Mode</Text>
                <Text style={styles.settingSub}>Continuous 11-byte BLE packet stream</Text>
              </View>
            </View>
            <Switch
              value={isDemoMode}
              onValueChange={toggleDemoMode}
              trackColor={{ false: darkColors.border, true: darkColors.primaryAccent }}
            />
          </View>
        </View>

        {/* Section: Targets & Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>PREFERENCES & GOALS</Text>

          <TouchableOpacity
            style={styles.settingRow}
            activeOpacity={0.7}
            onPress={() => setGoalsModalVisible(true)}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconWrap, { backgroundColor: 'rgba(53, 208, 127, 0.1)' }]}>
                <Ionicons name="trophy-outline" size={20} color={darkColors.success} />
              </View>
              <View>
                <Text style={styles.settingTitle}>Daily Fitness Goals</Text>
                <Text style={styles.settingSub}>{goals.steps.toLocaleString()} steps • {goals.calories} kcal</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={darkColors.textMuted} />
          </TouchableOpacity>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconWrap, { backgroundColor: 'rgba(255, 181, 71, 0.1)' }]}>
                <Ionicons name="moon-outline" size={20} color={darkColors.warning} />
              </View>
              <View>
                <Text style={styles.settingTitle}>Dark Theme</Text>
                <Text style={styles.settingSub}>Futuristic OLED theme</Text>
              </View>
            </View>
            <Switch
              value={themeMode === 'dark'}
              onValueChange={(val) => setThemeMode(val ? 'dark' : 'light')}
              trackColor={{ false: darkColors.border, true: darkColors.primaryAccent }}
            />
          </View>
        </View>

        {/* Section: Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>BAND NOTIFICATIONS</Text>

          <View style={styles.settingRow}>
            <Text style={styles.plainSettingTitle}>Step Goal Alerts</Text>
            <Switch
              value={notifications.stepGoal}
              onValueChange={(v) => updateNotifications('stepGoal', v)}
              trackColor={{ false: darkColors.border, true: darkColors.primaryAccent }}
            />
          </View>

          <View style={styles.settingRow}>
            <Text style={styles.plainSettingTitle}>Inactivity Reminders</Text>
            <Switch
              value={notifications.inactivityReminders}
              onValueChange={(v) => updateNotifications('inactivityReminders', v)}
              trackColor={{ false: darkColors.border, true: darkColors.primaryAccent }}
            />
          </View>

          <View style={styles.settingRow}>
            <Text style={styles.plainSettingTitle}>Low Battery Alert (&lt; 20%)</Text>
            <Switch
              value={notifications.lowBattery}
              onValueChange={(v) => updateNotifications('lowBattery', v)}
              trackColor={{ false: darkColors.border, true: darkColors.primaryAccent }}
            />
          </View>

          <View style={styles.settingRow}>
            <Text style={styles.plainSettingTitle}>Band Disconnected Alert</Text>
            <Switch
              value={notifications.bandDisconnected}
              onValueChange={(v) => updateNotifications('bandDisconnected', v)}
              trackColor={{ false: darkColors.border, true: darkColors.primaryAccent }}
            />
          </View>
        </View>

        {/* Log Out Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={20} color={darkColors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.footerVersion}>MYFIT Mobile • v1.0.0 (Build 42)</Text>
      </ScrollView>

      {/* Goals Modal */}
      <Modal visible={goalsModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Adjust Daily Goals</Text>
            <Text style={styles.modalSub}>Set targets for your daily wearable tracking</Text>

            {/* Steps Stepper */}
            <View style={styles.stepperContainer}>
              <Text style={styles.stepperLabel}>Daily Steps</Text>
              <View style={styles.stepperRow}>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setTempSteps(Math.max(1000, tempSteps - 500))}
                >
                  <Text style={styles.stepBtnText}>[-]</Text>
                </TouchableOpacity>
                <Text style={styles.stepperVal}>{tempSteps.toLocaleString()}</Text>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setTempSteps(tempSteps + 500)}
                >
                  <Text style={styles.stepBtnText}>[+]</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Calories Stepper */}
            <View style={styles.stepperContainer}>
              <Text style={styles.stepperLabel}>Daily Calories (kcal)</Text>
              <View style={styles.stepperRow}>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setTempCalories(Math.max(500, tempCalories - 100))}
                >
                  <Text style={styles.stepBtnText}>[-]</Text>
                </TouchableOpacity>
                <Text style={styles.stepperVal}>{tempCalories.toLocaleString()}</Text>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setTempCalories(tempCalories + 100)}
                >
                  <Text style={styles.stepBtnText}>[+]</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setGoalsModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <PrimaryButton title="Save Goals" onPress={handleSaveGoals} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.cardLarge,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 10,
    gap: 16,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(108, 99, 255, 0.2)',
    borderWidth: 2,
    borderColor: darkColors.primaryAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    color: darkColors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: darkColors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  profileEmail: {
    color: darkColors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  proPill: {
    backgroundColor: 'rgba(0, 217, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 217, 255, 0.3)',
  },
  proText: {
    color: darkColors.secondaryAccent,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  lifetimeStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    marginHorizontal: 20,
    paddingVertical: 14,
    marginVertical: 6,
  },
  lifetimeItem: {
    alignItems: 'center',
  },
  lifetimeVal: {
    color: darkColors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  lifetimeLabel: {
    color: darkColors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: '70%',
    backgroundColor: darkColors.border,
    alignSelf: 'center',
  },
  section: {
    marginTop: 18,
    marginHorizontal: 20,
  },
  sectionHeader: {
    color: darkColors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 8,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTitle: {
    color: darkColors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  plainSettingTitle: {
    color: darkColors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
  },
  settingSub: {
    color: darkColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 92, 122, 0.08)',
    borderRadius: BorderRadius.button,
    borderWidth: 1,
    borderColor: 'rgba(255, 92, 122, 0.25)',
  },
  logoutText: {
    color: darkColors.danger,
    fontSize: 15,
    fontWeight: '700',
  },
  footerVersion: {
    color: darkColors.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: darkColors.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: darkColors.border,
  },
  modalTitle: {
    color: darkColors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  modalSub: {
    color: darkColors.textSecondary,
    fontSize: 13,
    marginTop: 4,
    marginBottom: 20,
  },
  stepperContainer: {
    marginBottom: 18,
  },
  stepperLabel: {
    color: darkColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  stepBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: darkColors.secondaryCard,
    borderRadius: 12,
  },
  stepBtnText: {
    color: darkColors.secondaryAccent,
    fontSize: 16,
    fontWeight: '800',
  },
  stepperVal: {
    color: darkColors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  cancelBtn: {
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtnText: {
    color: darkColors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
});
