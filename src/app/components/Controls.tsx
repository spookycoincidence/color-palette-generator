"use client";

import { RefreshCw } from "lucide-react";

interface Props {
  onGenerate: () => void;
}

export default function Controls({ onGenerate }: Props) {
  return (
    <div className="flex justify-center gap-4 mb-10">
      <button
        onClick={onGenerate}
        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-6 py-3 rounded-xl text-white font-medium shadow-lg transition-colors active:scale-95"
      >
        <RefreshCw size={18} />
        Generar Paleta
      </button>
    </div>
  );
}
