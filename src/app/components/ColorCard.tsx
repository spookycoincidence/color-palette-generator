"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function ColorCard({ color }: { color: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <motion.div
      className="relative rounded-xl h-40 md:h-48 w-full cursor-pointer shadow-lg overflow-hidden"
      style={{ backgroundColor: color }}
      onClick={copyToClipboard}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* icono de copiar */}
      <motion.div
        className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm rounded-full p-2 text-white"
        initial={{ opacity: 0.8 }}
        animate={{ opacity: copied ? 1 : 0.8 }}
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
      </motion.div>
    </motion.div>
  );
}
