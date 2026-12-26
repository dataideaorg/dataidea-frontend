const W = 230;
const H = 170;

/** One side of a piece, drawn from the current point. `bump` 1 sticks out, -1 cuts in, 0 is flat. */
function side(dx: number, dy: number, bump: number) {
  const length = Math.abs(dx + dy);
  const [ux, uy] = [dx / length, dy / length];
  if (!bump) return `l${dx} ${dy}`;
  const run = length / 2 - 13;
  return `l${ux * run} ${uy * run}a21 21 0 1 ${bump > 0 ? 1 : 0} ${ux * 26} ${uy * 26}l${ux * run} ${uy * run}`;
}

/** Sides go top, right, bottom, left, clockwise. Neighbours have opposite bumps. */
const PIECES = [
  { title: ["Python"], weeks: "Weeks 1 to 3", sides: [0, 1, -1, 0] },
  { title: ["Git and", "GitHub"], weeks: "Week 4", sides: [0, 0, 1, -1] },
  { title: ["Data", "and charts"], weeks: "Weeks 5 to 7", sides: [1, -1, 1, 0] },
  { title: ["Building", "with AI"], weeks: "Weeks 8 to 10", sides: [-1, 0, -1, 1] },
  { title: ["Machine", "learning"], weeks: "Weeks 11 and 12", sides: [-1, 1, 0, 0] },
  { title: ["Your", "project"], weeks: "Finished", sides: [1, 0, 0, -1] },
];

/** The hero picture: the brand's jigsaw, with the course as its pieces. The last one is the learner's own. */
export function Puzzle() {
  return (
    <svg
      viewBox="-4 -4 508 590"
      className="mx-auto overflow-visible w-full max-w-[21rem] sm:max-w-md lg:max-w-none"
      role="img"
      aria-label="A jigsaw of the 12 weeks: Python, Git and GitHub, data and charts, building with AI, machine learning. The last piece, your project, drops into place with a click."
    >
      {PIECES.map(({ title, weeks, sides: [top, right, bottom, left] }, i) => {
        const [x, y] = [(i % 2) * W, Math.floor(i / 2) * H];
        const last = i === PIECES.length - 1;
        // Keep the words clear of a cut on the left or right.
        const middle = W / 2 + (left < 0 ? 14 : 0) - (right < 0 ? 14 : 0);
        const first = H / 2 - (title.length - 1) * 14 - 6 + (top < 0 ? 12 : 0) - (bottom < 0 ? 12 : 0);
        return (
          <g key={title.join()} transform={`translate(${x} ${y})`}>
            <g className={last ? "piece piece-last" : "piece"} style={{ animationDelay: `${i * 0.13}s` }}>
              <path
                d={`M0 0${side(W, 0, top)}${side(0, H, right)}${side(-W, 0, bottom)}${side(0, -H, left)}z`}
                className={`stroke-edge ${last ? "fill-ink" : "fill-ground"}`}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <text textAnchor="middle" className={last ? "fill-ground" : "fill-ink"}>
                {title.map((line, n) => (
                  <tspan key={line} x={middle} y={first + n * 29} className="font-black" letterSpacing="-0.8" fontSize="28">{line}</tspan>
                ))}
                <tspan x={middle} y={first + title.length * 29} fontSize="18" className="font-serif italic">{weeks}</tspan>
              </text>
            </g>
          </g>
        );
      })}
      <g className="click">
        <text transform="translate(392 545) rotate(-7)" textAnchor="middle" fontSize="76" letterSpacing="1" strokeWidth="16" strokeLinejoin="round" className="fill-signal stroke-edge font-black [paint-order:stroke]" aria-hidden>CLICK!</text>
      </g>
    </svg>
  );
}
