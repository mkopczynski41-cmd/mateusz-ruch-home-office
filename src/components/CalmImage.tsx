import { useState } from "react";
import { Leaf } from "lucide-react";

interface CalmImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function CalmImage({
  src,
  alt,
  fallbackTitle,
  className = "w-full h-full object-cover",
}: CalmImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E4ECE8] to-[#D4E2DB] text-[#1E6B52] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-8 h-8 mb-2 opacity-80" aria-hidden="true" />
        <span className="text-sm font-medium text-[#17211E]/80 text-center">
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
