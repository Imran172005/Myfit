export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
}

export function calculatePace(durationSeconds: number, distanceKm: number): string {
  if (distanceKm <= 0.05 || durationSeconds <= 0) return "--:-- /km";
  const secondsPerKm = durationSeconds / distanceKm;
  const mins = Math.floor(secondsPerKm / 60);
  const secs = Math.floor(secondsPerKm % 60);
  return `${mins}:${secs.toString().padStart(2, '0')} /km`;
}
