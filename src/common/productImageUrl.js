const apiRoot = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api')
  .replace(/\/api\/?$/, '')
  .replace(/\/$/, '');

const imageRoot = (import.meta.env.VITE_IMAGE_URL || `${apiRoot}/uploads/products`)
  .replace(/\/$/, '');

export const productImageUrl = (imagePath, fallback) => {
  if (!imagePath) return fallback;
  if (/^https?:\/\//i.test(imagePath)) return imagePath;

  const path = imagePath.replace(/^\/+/, '');
  if (path.startsWith('uploads/products/')) return `${apiRoot}/${path}`;
  if (path.startsWith('storage/')) return `${apiRoot}/${path}`;

  return `${imageRoot}/${path}`;
};
