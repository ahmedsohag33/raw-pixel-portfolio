
"use client";

import { useState } from "react";

export default function PortfolioImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [isWide, setIsWide] = useState(false);

  return (
    <div className={`work-image ${isWide ? "work-image-wide" : ""}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={(event) => {
          const img = event.currentTarget;
          setIsWide(img.naturalWidth / img.naturalHeight >= 1.9);
        }}
      />
    </div>
  );
}
