export function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as Window & { MSStream?: unknown }).MSStream;
}

export function getDirectionsUrl(destLat: number, destLng: number, label: string): string {
  const encoded = encodeURIComponent(label);
  if (isIOS()) {
    return `https://maps.apple.com/?daddr=${destLat},${destLng}&q=${encoded}`;
  }
  return `https://maps.google.com/maps?daddr=${destLat},${destLng}(${encoded})`;
}

export function getLocationUrl(lat: number, lng: number, label: string): string {
  return `https://maps.google.com/maps?q=${lat},${lng}(${encodeURIComponent(label)})`;
}

export function openDirections(destLat: number, destLng: number, label: string): void {
  window.open(getDirectionsUrl(destLat, destLng, label), '_blank', 'noopener,noreferrer');
}

export function openLocation(lat: number, lng: number, label: string): void {
  window.open(getLocationUrl(lat, lng, label), '_blank', 'noopener,noreferrer');
}
