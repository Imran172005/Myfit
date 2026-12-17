/**
 * Centralized Bluetooth Low Energy (BLE) UUID Constants for MYFIT Band
 * Firmware Target: Nordic Semiconductor nRF52832 / nRF52840
 */

// Base 128-bit UUID for custom MYFIT Service
export const BleUUID = {
  // Primary Service UUID
  SERVICE_UUID: '0000fff0-0000-1000-8000-00805f9b34fb',

  // Telemetry Characteristics (Read / Notify)
  HEART_RATE_UUID: '0000fff1-0000-1000-8000-00805f9b34fb',
  SPO2_UUID: '0000fff2-0000-1000-8000-00805f9b34fb',
  STEPS_UUID: '0000fff3-0000-1000-8000-00805f9b34fb',
  CALORIES_UUID: '0000fff4-0000-1000-8000-00805f9b34fb',
  DISTANCE_UUID: '0000fff5-0000-1000-8000-00805f9b34fb',
  BATTERY_UUID: '0000fff6-0000-1000-8000-00805f9b34fb',

  // Command & Control Characteristic (Write / Write Without Response)
  // Used for: Find My Band (vibration), sync trigger, reboot, LED indicator
  COMMAND_UUID: '0000fff7-0000-1000-8000-00805f9b34fb',

  // Standard BLE Battery Service (Fallback)
  STANDARD_BATTERY_SERVICE: '0000180f-0000-1000-8000-00805f9b34fb',
  STANDARD_BATTERY_LEVEL: '00002a19-0000-1000-8000-00805f9b34fb',

  // Standard Heart Rate Service (Fallback)
  STANDARD_HR_SERVICE: '0000180d-0000-1000-8000-00805f9b34fb',
  STANDARD_HR_MEASUREMENT: '00002a37-0000-1000-8000-00805f9b34fb',
} as const;

export enum BleCommandCode {
  VIBRATE_FIND_MY_BAND = 0x01,
  TRIGGER_SYNC = 0x02,
  RESET_STEPS = 0x03,
  ENTER_WORKOUT_MODE = 0x04,
  EXIT_WORKOUT_MODE = 0x05,
}
