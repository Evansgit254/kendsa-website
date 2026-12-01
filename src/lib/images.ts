// Helpers for images that arrive as full addresses, such as a notice's
// attachment.

const CLOUDINARY_UPLOAD =
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

/**
 * For a Cloudinary image address as copied from the Media Library, asks
 * Cloudinary for a compressed copy no wider than `width`. An address that
 * already carries instructions, or is not Cloudinary's, comes back unchanged.
 */
export function cloudinaryDisplayUrl(url: string, width: number): string {
  const match = CLOUDINARY_UPLOAD.exec(url);
  if (!match) return url;

  const [, prefix, rest] = match;
  // Instructions look like "w_800,f_auto/". A version looks like "v1712345678/".
  if (/^[a-z]{1,3}_[^/]+\//.test(rest)) return url;

  return `${prefix}f_auto,q_auto,c_limit,w_${width}/${rest}`;
}

/** True when an address points at another site. */
export function isRemoteUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
