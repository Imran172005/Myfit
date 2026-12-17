const assert = require('assert');

// 11-byte packet parser test
function parse(bytes) {
  if (bytes.length < 11) throw new Error('Short packet');
  const heartRate = bytes[0];
  const spo2 = bytes[1];
  const steps = (bytes[2] << 16) | (bytes[3] << 8) | bytes[4];
  const calories = (bytes[5] << 8) | bytes[6];
  const distanceMeters = (bytes[7] << 16) | (bytes[8] << 8) | bytes[9];
  const distanceKm = Math.round((distanceMeters / 1000) * 100) / 100;
  const battery = bytes[10];
  return { heartRate, spo2, steps, calories, distanceKm, battery };
}

function encode(heartRate, spo2, steps, calories, distanceKm, battery) {
  const buf = new Uint8Array(11);
  buf[0] = heartRate & 0xff;
  buf[1] = spo2 & 0xff;
  buf[2] = (steps >> 16) & 0xff;
  buf[3] = (steps >> 8) & 0xff;
  buf[4] = steps & 0xff;
  buf[5] = (calories >> 8) & 0xff;
  buf[6] = calories & 0xff;
  const distM = Math.round(distanceKm * 1000);
  buf[7] = (distM >> 16) & 0xff;
  buf[8] = (distM >> 8) & 0xff;
  buf[9] = distM & 0xff;
  buf[10] = battery & 0xff;
  return buf;
}

// Test target values from specification: HR=76, SpO2=98, Steps=7842, Cal=1820, Dist=5.6km, Battery=82%
const encoded = encode(76, 98, 7842, 1820, 5.6, 82);
assert.strictEqual(encoded.length, 11, 'Packet must be exactly 11 bytes');

const decoded = parse(encoded);
assert.strictEqual(decoded.heartRate, 76, 'Heart rate mismatch');
assert.strictEqual(decoded.spo2, 98, 'SpO2 mismatch');
assert.strictEqual(decoded.steps, 7842, 'Steps mismatch');
assert.strictEqual(decoded.calories, 1820, 'Calories mismatch');
assert.strictEqual(decoded.distanceKm, 5.6, 'Distance mismatch');
assert.strictEqual(decoded.battery, 82, 'Battery mismatch');

console.log('✓ All BLE Parser unit tests passed successfully!');
console.log('Sample 11-byte hex stream:', Array.from(encoded).map(b => b.toString(16).padStart(2, '0').toUpperCase()).join(' '));
