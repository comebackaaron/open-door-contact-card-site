const BLUE = [
  [1, 0],
  [2, 1],
  [3, 2],
  [2, 2],
  [1, 2],
  [0, 1],
  [0, 3],
];

export default function Logo({ className = "h-8 w-8" }: { className?: string }): React.ReactNode {
  const cells = [];
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      const isBlue = BLUE.some(([c, r]) => c === col && r === row);
      cells.push(
        <rect
          key={`${col}-${row}`}
          x={4 + col * 6.5}
          y={row * 6.5}
          width="4.5"
          height="4.5"
          rx="1.2"
          fill={isBlue ? "#2563EB" : "#C7D4F0"}
        />
      );
    }
  }
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {cells}
    </svg>
  );
}
