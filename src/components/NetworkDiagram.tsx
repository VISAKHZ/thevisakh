// Signature visual: an abstracted control-network topology (trunk + nodes),
// standing in for the BACnet/BAS trunks this site's subject actually works with.
const nodes = [
  { x: 60, y: 120 }, { x: 180, y: 60 }, { x: 300, y: 140 },
  { x: 420, y: 50 }, { x: 540, y: 130 }, { x: 660, y: 70 },
  { x: 760, y: 150 }, { x: 200, y: 220 }, { x: 460, y: 230 },
  { x: 660, y: 210 },
];

export function NetworkDiagram() {
  return (
    <svg
      viewBox="0 0 820 280"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* trunk line */}
      <path
        d="M20 150 C 200 90, 620 190, 800 110"
        stroke="#1F2A38"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M20 150 C 200 90, 620 190, 800 110"
        stroke="#4FD1C5"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        fill="none"
        className="animate-pulse-line"
        opacity="0.6"
      />

      {/* branch stubs */}
      {nodes.map((n, i) => (
        <line
          key={`stub-${i}`}
          x1={n.x}
          y1={n.y}
          x2={n.x}
          y2={i % 2 === 0 ? n.y - 22 : n.y + 22}
          stroke="#1F2A38"
          strokeWidth="1"
        />
      ))}

      {nodes.map((n, i) => (
        <g key={i} style={{ animationDelay: `${i * 0.35}s` }} className="animate-node-blink">
          <circle cx={n.x} cy={i % 2 === 0 ? n.y - 22 : n.y + 22} r="3.5" fill="#4FD1C5" />
          <circle
            cx={n.x}
            cy={i % 2 === 0 ? n.y - 22 : n.y + 22}
            r="7"
            stroke="#4FD1C5"
            strokeOpacity="0.35"
            fill="none"
          />
        </g>
      ))}
    </svg>
  );
}
