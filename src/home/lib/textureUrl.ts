import type { RemoteImage } from "../../data/image";

/**
 * The medium Imgur variant, used as a WebGL texture. Keeps the GPU upload
 * around 1 MB per project instead of the full-size capture.
 */
export function textureUrl(image: RemoteImage): string {
  const first = image.srcSet?.split(",")[0]?.trim().split(/\s+/)[0];
  return first ?? image.src;
}
