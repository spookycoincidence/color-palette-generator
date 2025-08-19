"use client";

import { motion } from "framer-motion";

export default function PalettePreview({ colors }: { colors: string[] }) {
  return (
    <motion.div
      className="w-full max-w-md rounded-xl shadow-lg p-6"
      style={{ backgroundColor: colors[0] }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2 className="text-white text-xl font-bold mb-4">Vista previa</h2>
      <div
        className="p-4 rounded mb-4"
        style={{ backgroundColor: colors[1], color: colors[4] }}
      >
        <p className="mb-2">Texto de ejemplo</p>
        <button
          className="px-4 py-2 rounded"
          style={{ backgroundColor: colors[2], color: colors[3] }}
        >
          Botón
        </button>
      </div>
    </motion.div>
  );
}
