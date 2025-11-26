export function generateIconDataURL(size: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#2563eb');
  gradient.addColorStop(1, '#1d4ed8');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.35}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SJ', size / 2, size / 2);

  return canvas.toDataURL('image/png');
}

export async function generateAndDownloadIcons() {
  const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

  for (const size of sizes) {
    const dataURL = generateIconDataURL(size);
    const a = document.createElement('a');
    a.href = dataURL;
    a.download = `icon-${size}x${size}.png`;
    a.click();
    await new Promise(resolve => setTimeout(resolve, 100));
  }
}
