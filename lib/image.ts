export async function compressImage(file: File, maxWidth = 1600, quality = 0.82): Promise<Blob> {
  const img = document.createElement('img');
  const reader = new FileReader();
  const load = new Promise<void>((resolve, reject) => {
    reader.onload = () => { img.src = String(reader.result); img.onload = () => resolve(); img.onerror = reject; };
    reader.onerror = reject;
  });
  reader.readAsDataURL(file);
  await load;

  const scale = Math.min(1, maxWidth / img.naturalWidth);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, w, h);
  const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
  const blob: Blob = await new Promise(resolve => canvas.toBlob(b => resolve(b as Blob), type, quality));
  return blob;
}
