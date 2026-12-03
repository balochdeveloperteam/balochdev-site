import { apiUrl } from '../../../lib/api';

export const BLOG_IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp,image/gif';

export async function uploadBlogImage(token, file, signal) {
  if (!token) throw new Error('Sign in before uploading an image.');
  if (!BLOG_IMAGE_ACCEPT.split(',').includes(file.type)) {
    throw new Error('Choose a JPEG, PNG, WebP, or GIF image.');
  }
  if (file.size > 10 * 1024 * 1024) throw new Error('Image files must be 10 MB or smaller.');

  const body = new FormData();
  body.append('image', file);
  body.append('folder', 'balochdev/blog');
  const response = await fetch(apiUrl('/api/uploads/image'), {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
    signal,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.secureUrl) {
    throw new Error(result.error || 'Could not upload the image. Try again.');
  }
  return result;
}
