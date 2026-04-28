'use client';

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';

type SafeImageProps = Omit<ImageProps, 'src' | 'alt'> & {
  src: string;
  fallbackSrc: string;
  alt: string;
};

export function SafeImage({ src, fallbackSrc, onError, ...props }: SafeImageProps) {
  const [imageSrc, setImageSrc] = useState(src);
  // Next.js image optimization often fails for SVG; local/remote SVGs use the raw URL.
  const isSvg = /\.svg(\?|$)/i.test(imageSrc);

  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <Image
      {...props}
      src={imageSrc}
      unoptimized={isSvg}
      onError={(event) => {
        if (imageSrc !== fallbackSrc) {
          setImageSrc(fallbackSrc);
        }
        onError?.(event);
      }}
    />
  );
}
