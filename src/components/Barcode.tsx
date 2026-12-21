export function Barcode({ seed, className = "" }: { seed: string; className?: string }) {
  let state = [...seed].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
  const next = () => {
    state = (state * 1103515245 + 12345) >>> 0;
    return state >>> 16;
  };

  const bars: { x: number; width: number; faded: boolean }[] = [];
  let x = 0;
  while (x < 98) {
    const width = 1 + (next() % 3);
    bars.push({ x, width, faded: next() % 4 === 0 });
    x += width + 1 + (next() % 2);
  }

  return (
    <svg
      viewBox="0 0 100 34"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      {bars.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={0}
          width={bar.width}
          height={34}
          className={bar.faded ? "fill-ink/45" : "fill-ink"}
        />
      ))}
    </svg>
  );
}
