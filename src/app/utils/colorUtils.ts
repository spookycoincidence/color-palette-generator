function randomHex(): string {
  return `#${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0")}`;
}

export function generateComplementaryPalette(): string[] {
  const hue = Math.floor(Math.random() * 360);
  const comp = (hue + 180) % 360;

  return [
    `hsl(${hue}, 70%, 50%)`,       // base
    `hsl(${hue}, 70%, 65%)`,       // más claro que la base
    `hsl(${comp}, 70%, 50%)`,      // complementario
    `hsl(${comp}, 70%, 65%)`,      // más claro que el color complementario
    `hsl(${hue}, 70%, 35%)`,       // más oscuro que la base
  ];
}
