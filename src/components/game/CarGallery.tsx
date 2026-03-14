"use client";

import { useState } from "react";
import Image from "next/image";
import CarCanvas from "./CarCanvas";

const ALL_CARS = [
  "red-racer",
  "blue-striker",
  "green-viper",
  "yellow-thunder",
  "purple-phantom",
  "orange-blaze",
  "white-ghost",
  "black-shadow",
  "cyan-surge",
  "silver-bullet",
] as const;

export default function CarGallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        Choose Your Car
      </h2>
      <div className="grid grid-cols-5 gap-3">
        {ALL_CARS.map((name) => (
          <button
            key={name}
            onClick={() => setSelected(name)}
            className={`flex flex-col items-center gap-2 rounded-lg border p-3 transition-colors ${
              selected === name
                ? "border-blue-500 bg-blue-500/10"
                : "border-zinc-200 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-500"
            }`}
          >
            <Image
              src={`/cars/${name}.png`}
              alt={name}
              width={64}
              height={64}
              className="object-contain"
            />
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {name.replace("-", " ")}
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Preview
          </h3>
          <CarCanvas
            width={400}
            height={300}
            cars={[{ name: selected, x: 168, y: 118, size: 64, rotation: 0 }]}
          />
        </div>
      )}
    </div>
  );
}
