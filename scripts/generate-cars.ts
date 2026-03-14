/**
 * Pre-generates car sprite images using the Gemini API.
 *
 * Usage:
 *   npx tsx scripts/generate-cars.ts
 *
 * Images are saved to public/cars/ as PNG files.
 */

import { config } from "dotenv";
config({ path: ".env.local" });
import { writeFileSync } from "fs";
import { resolve } from "path";
import { generateCarImage } from "../src/services/geminiService";

const CARS = [
  { name: "red-racer", prompt: "Red sports car, aggressive front, spoiler" },
  { name: "blue-striker", prompt: "Blue muscle car, wide body, racing stripes" },
  { name: "green-viper", prompt: "Green sleek supercar, aerodynamic shape" },
  { name: "yellow-thunder", prompt: "Yellow compact rally car, roll cage visible" },
  { name: "purple-phantom", prompt: "Purple luxury GT car, tinted windows, low profile" },
  { name: "orange-blaze", prompt: "Orange drift car, wide fenders, exhaust flames" },
  { name: "white-ghost", prompt: "White Formula 1 style open-wheel racer" },
  { name: "black-shadow", prompt: "Black stealth car, angular design, matte finish" },
  { name: "cyan-surge", prompt: "Cyan electric hypercar, glowing accents, futuristic" },
  { name: "silver-bullet", prompt: "Silver vintage hot rod, chrome details, long hood" },
];

async function main() {
  const outDir = resolve(__dirname, "../public/cars");

  const skipExisting = process.argv.includes("--new-only");
  for (const car of CARS) {
    if (skipExisting) {
      const filePath = resolve(outDir, `${car.name}.png`);
      try { require("fs").accessSync(filePath); console.log(`Skipping ${car.name} (exists)`); continue; } catch {}
    }
    console.log(`Generating ${car.name}...`);
    try {
      const imageBuffer = await generateCarImage(car.prompt);
      const filePath = resolve(outDir, `${car.name}.png`);
      writeFileSync(filePath, imageBuffer);
      console.log(`  Saved ${filePath}`);
    } catch (err) {
      console.error(`  Failed to generate ${car.name}:`, err);
    }
  }

  console.log("Done!");
}

main();
