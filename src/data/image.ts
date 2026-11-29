export type RemoteImage = {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
};

type ImgurOptions = {
  sizes?: string;
  ext?: "jpg" | "jpeg";
  /** Imgur's 1024px (landscape) / 768px (portrait) variant. */
  variantWidth?: number;
};

/**
 * Photography stays on the studio's existing Imgur account.
 * The site only stores URLs; no image files are bundled.
 */
export function imgur(
  id: string,
  width: number,
  height: number,
  alt: string,
  options: ImgurOptions = {},
): RemoteImage {
  const ext = options.ext ?? "jpeg";
  const original = `https://i.imgur.com/${id}.${ext}`;
  const variantWidth = options.variantWidth ?? (width > height ? 1024 : 768);

  return {
    src: original,
    srcSet: `https://i.imgur.com/${id}h.jpg ${variantWidth}w, ${original} ${width}w`,
    sizes: options.sizes ?? "100vw",
    width,
    height,
    alt,
  };
}
