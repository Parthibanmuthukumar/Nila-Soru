import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

export default function SafeImage({ src, alt, className = '', fallbackIcon: FallbackIcon = Utensils }) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (hasError || !src) {
    return (
      <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 text-red-400 ${className}`}>
        <FallbackIcon className="h-12 w-12 stroke-[1.5] mb-2 animate-pulse" />
        <span className="text-xs font-medium text-red-500/80">Nila Soru Kitchen</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse">
          <Utensils className="h-8 w-8 text-slate-300 animate-spin" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
    </div>
  );
}
