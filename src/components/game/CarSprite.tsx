"use client";

import Image from "next/image";

export interface CarSpriteProps {
  name: string;
  x: number;
  y: number;
  rotation?: number;
  size?: number;
}

export default function CarSprite({
  name,
  x,
  y,
  rotation = 0,
  size = 64,
}: CarSpriteProps) {
  return (
    <div
      className="absolute"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        transform: `rotate(${rotation}deg)`,
        transformOrigin: "center center",
      }}
    >
      <Image
        src={`/cars/${name}.png`}
        alt={name}
        width={size}
        height={size}
        className="object-contain"
        draggable={false}
      />
    </div>
  );
}
