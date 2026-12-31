"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import imageSources from "@/lib/image-sources.json";

const fallbackImage = "/images/image-fallback.svg";
const unavailableHost = "slelguoygbfzlpylpxfs.supabase.co";

const recoveredImages: Record<string, string> = imageSources;

// Use durable local copies recovered from the previous project's image cache.
// Keep the original sources in the pages to identify photos still unavailable.
export default function SiteImage({ src, alt, onError, ...props }: ImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);
  const localSrc = typeof src === "string"
    ? recoveredImages[src] ?? recoveredImages[src.split("?")[0]]
    : undefined;
  const unavailable = typeof src === "string" && src.includes(unavailableHost);
  const useFallback = (unavailable && !localSrc) || failedSrc === src;

  return (
    <Image
      {...props}
      src={useFallback ? fallbackImage : localSrc ?? src}
      alt={useFallback ? "Next Level Business Consulting" : alt}
      onError={(event) => {
        setFailedSrc(src);
        onError?.(event);
      }}
    />
  );
}
