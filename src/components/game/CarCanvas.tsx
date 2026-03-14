"use client";

import CarSprite, { type CarSpriteProps } from "./CarSprite";

export interface CarCanvasProps {
  cars: CarSpriteProps[];
  width?: number;
  height?: number;
}

export default function CarCanvas({
  cars,
  width = 800,
  height = 600,
}: CarCanvasProps) {
  return (
    <div
      className="relative overflow-hidden rounded-lg border border-zinc-200 bg-zinc-900 dark:border-zinc-700"
      style={{ width, height }}
    >
      {cars.map((car) => (
        <CarSprite key={car.name} {...car} />
      ))}
    </div>
  );
}
