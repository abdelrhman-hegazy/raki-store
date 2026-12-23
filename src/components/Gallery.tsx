"use client";
import { useState } from "react";
import Bottle from "./Bottle";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="img"><Bottle /></div>;
  return (
    <div>
      <div className="img"><img src={images[i]} alt={alt} /></div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, k) => (
            <button key={src + k} type="button" aria-pressed={k === i} aria-label={`${k + 1}`} onClick={() => setI(k)}><img src={src} alt="" /></button>
          ))}
        </div>
      )}
    </div>
  );
}
