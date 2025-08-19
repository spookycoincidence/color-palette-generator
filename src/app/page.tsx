"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Controls from "./components/Controls";
import ColorCard from "./components/ColorCard";
import { generateComplementaryPalette } from "./utils/colorUtils";

const PALETTE_SIZE = 5;

export default function Home() {
  const [colors, setColors] = useState<string[]>([]);

  useEffect(() => {
    setColors(generateComplementaryPalette());
  }, []);

  const regeneratePalette = () => {
    setColors(generateComplementaryPalette());
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black p-8">
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-2 text-center text-white tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Generador de Paletas
      </motion.h1>
      <motion.p
        className="text-base text-gray-500 mb-10 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Paletas armónicas y complementarias, listas para usar
      </motion.p>

      <Controls onGenerate={regeneratePalette} />

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 w-full max-w-5xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {colors.map((color, index) => (
          <ColorCard key={index} color={color} />
        ))}
      </motion.div>
    </main>
  );
}
