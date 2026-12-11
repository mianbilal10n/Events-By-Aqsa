import React, { useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
  containerClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  ...rest
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#541C32] via-[#702A42] to-[#28201E] text-[#E5D3A5] p-6 text-center ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <circle cx="32" cy="32" r="26" stroke="#C6A46A" strokeWidth="1.2" />
          <path d="M32 14C35 20 35 24 32 28C29 24 29 20 32 14Z" stroke="#C6A46A" strokeWidth="1" />
          <path d="M32 50C35 44 35 40 32 36C29 40 29 44 32 50Z" stroke="#C6A46A" strokeWidth="1" />
        </svg>
        <span className="font-display text-lg tracking-wider text-[#FFFDF8]">
          {fallbackTitle || 'Events by Aqsa'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9DFD0] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`transition-all duration-700 ease-out ${
          loaded ? 'blur-0 opacity-100 scale-100' : 'blur-sm opacity-90 scale-[1.02]'
        } ${className}`}
        {...rest}
      />
    </div>
  );
};
