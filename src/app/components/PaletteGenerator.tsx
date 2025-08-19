"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ColorCard from "./ColorCard";
import { generateComplementaryPalette } from "../utils/colorUtils";

export default function PaletteGenerator() {
  const [palette, setPalette] = useState<string[]>([]);

  useEffect(() => {
    setPalette(generateComplementaryPalette(5));
  }, []);

  const regenerate = () => {
    setPalette(generateComplementaryPalette(5));
  };

  return (
    <section className="w-full">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Paleta actual</h2>
        <button
          onClick={regenerate}
          className="px-4 py-2 rounded-xl font-semibold bg-indigo-600 hover:bg-indigo-700 active:scale-[.98] transition shadow-sm"
        >
          Generar nueva
        </button>
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-5"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
      >
        {palette.map((color, i) => (
          <motion.div key={color + i} layout>
            <ColorCard color={color} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
