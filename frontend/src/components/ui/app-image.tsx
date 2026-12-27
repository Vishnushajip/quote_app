'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/cn';

interface AppImageProps extends ImageProps {
  wrapperClassName?: string;
}

export function AppImage({
  className,
  wrapperClassName,
  alt,
  onLoad,
  ...props
}: AppImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-secondary-soft', wrapperClassName)}>
      <Image
        alt={alt}
        className={cn(
          'transition-opacity duration-500 ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          className,
        )}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        {...props}
      />
    </div>
  );
}
