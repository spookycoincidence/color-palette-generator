"use client";

interface Props {
  colors: string[];
}

export default function PreviewMockup({ colors }: Props) {
  return (
    <div className="rounded-xl p-6 bg-gray-800 mt-6">
      <h2 className="text-lg font-semibold mb-4">Vista Previa</h2>
      <div className="flex gap-2">
        {colors.map((c, i) => (
          <div
            key={i}
            className="flex-1 h-12 rounded-md"
            style={{ backgroundColor: c }}
          ></div>
        ))}
      </div>
    </div>
  );
}
