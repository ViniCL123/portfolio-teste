import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function SafeImage({ src, alt, fallbackTitle, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-200 p-6 text-center dark:from-zinc-900 dark:via-zinc-800/80 dark:to-zinc-900 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Code2 className="h-7 w-7 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
