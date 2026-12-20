import { BusFront } from "lucide-react";

function Temple() {
  return (
    <g>
      <path d="M-50 0v-46h12v-16h14v-13h6l-4-5h5l-2-6h5l-2-5h4l-1-5h4l-1-5h4l6-19 6 19h4l-1 5h4l-1 5h4l-2 5h5l-2 6h5l-4 5h6v13h14v16h12V0" />
      <path d="M0-114v-27l23 8-21 3v16M-34-61l4-19 5 19M26-61l5-19 5 19" />
    </g>
  );
}
function Arch() {
  return (
    <g fillRule="evenodd">
      <path d="M0 0v-67h-4v-6h5v-14h8v-5h60v5h8v14h5v6h-4V0H58v-36a19 19 0 0 0-38 0V0zM9-79h60v-3H9z" />
    </g>
  );
}
function Tree() {
  return (
    <g>
      <path d="M-3 0l2-48 4 48M0-19l-16-19 16 15 15-19z" />
      {[-1, 1, 0].map((n) => (
        <circle key={n} cx={n * 11} cy={-44 + Math.abs(n) * 8} r={11 + n} />
      ))}
    </g>
  );
}
export function City() {
  return (
    <svg
      className="city"
      viewBox="0 0 1500 350"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {[0, 1, 2].map((j) => (
        <g
          key={j}
          transform={`translate(0 ${282 + j * 31})`}
          fill={["#ffa321", "#ef831b", "#c95720"][j]}
          opacity={0.48 + j * 0.18}
        >
          {Array.from({ length: 62 }, (_, i) => {
            const h =
              12 + (Math.sin(i * 36 + j * 42) + 1) * 24 * (i < 10 ? 0.47 : 1);
            return (
              <g key={i} transform={`translate(${i * 25} ${-h})`}>
                <path d={`M0 120V0h6v-5h9v5h${10 + (i % 13)}v120`} />
                {i % 4 === 0 && <path d="M5 0v-16h8V0M4-14h10v-3H4" />}
                {i % 3 === 1 && <Tree />}
              </g>
            );
          })}
          {!j && (
            <>
              <g transform="translate(686 0) scale(1.66)">
                <Temple />
              </g>
              <g transform="translate(1380 0) scale(1.6)">
                <Temple />
              </g>
            </>
          )}
          {j === 1 && (
            <>
              <g transform="translate(558 0) scale(1.37)">
                <Arch />
              </g>
              <g transform="translate(67 0) scale(.85)">
                <Temple />
              </g>
              <g transform="translate(1440 0) scale(1.22)">
                <Arch />
              </g>
            </>
          )}
        </g>
      ))}
      <g stroke="#793e29" fill="none" opacity=".85">
        {[0, 1, 2].map((n) => (
          <g
            key={n}
            transform={`translate(${1460 - n * 102} ${276 - n * 8}) scale(${1 - n * 0.29}) rotate(3)`}
          >
            <path strokeWidth="6" d="M0 0v-247" />
            <path
              strokeWidth="4"
              d="M-30-218h60m-50-17h40M-26-218v-9m52 9v-9m-42-8v-9m32 9v-9"
            />
          </g>
        ))}
        {[-25, 0, 25].map((x, i) => (
          <path
            key={x}
            strokeWidth="1.5"
            transform={`translate(${x},${i === 1 ? -16 : 0})`}
            d="M1560 10Q1502 85 1472 86Q1320 230 1110 178"
          />
        ))}
      </g>
    </svg>
  );
}
export function Sky() {
  return (
    <>
      <div className="sun" />
      <svg
        className="clouds"
        viewBox="0 0 1500 650"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[
          [5, 187, 1],
          [400, 90, 0.6],
          [1270, 185, 1.3],
          [662, 347, 0.9],
          [1350, 360, 0.8],
          [170, 500, 0.6],
        ].map(([x, y, s]) => (
          <g
            key={x}
            transform={`translate(${x} ${y}) scale(${s})`}
            fill="#fff9db"
          >
            <path d="M-200 0l92-5q23-18 47-13 24-44 60-29 46-90 119-10 32-9 48 20 37-3 54 22L361-7 50-5zM-98 12l190-5 83 4zM205 3l200-2-84 6z" />
          </g>
        ))}
      </svg>
      <svg className="birds" viewBox="0 0 320 160" aria-hidden="true">
        {[
          [15, 96, 0.7],
          [56, 54, 1],
          [105, 80, 0.58],
          [147, 24, 1.25],
          [189, 60, 0.65],
          [252, 12, 0.48],
          [228, 90, 0.4],
          [72, 140, 0.4],
        ].map(([x, y, s]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${s}) rotate(${(x % 30) - 16})`}
            fill="currentColor"
            d="M-20-6Q-8-6 0 1Q8-7 21-6Q6-3 0 6Q-6-2-20-6"
          />
        ))}
      </svg>
      <City />
    </>
  );
}
export function Road() {
  return (
    <svg
      aria-hidden="true"
      className="road"
      viewBox="0 0 1500 240"
      preserveAspectRatio="none"
    >
      <path fill="#f49623" d="M0 118Q300 63 700 63L1500 10V240H0" />
      <path fill="#111e49" d="M0 140C435 19 970 81 1500 14V240H0" />
      <path
        stroke="#ffe098"
        strokeWidth="5"
        fill="none"
        d="M0 147C435 24 970 86 1500 20"
      />
      <path
        fill="#263768"
        d="M98 240Q380 122 990 101Q444 143 213 240M410 240Q790 150 1500 119V240"
      />
      <path
        fill="#ffefc9"
        d="M464 240Q540 218 620 204L702 204L575 240M739 183l110-13 71-1-111 15M978 155l119-11 62 1-113 11M1220 135l115-8 46 1-108 8M1441 120l59-4v5z"
      />
      <path fill="#ffb41b" d="M965 240L1500 177V186L1090 240" />
    </svg>
  );
}
export function Coach({ eta = 4 }: { eta?: number }) {
  return (
    <div className="coach">
      <img src="/bus.webp" alt="Red and cream city bus" />
      <span className="led">{eta ? `${eta} MIN` : "NOW"}</span>
      <i />
      <i />
    </div>
  );
}
export function Arrival({ eta }: { eta: number }) {
  return (
    <div className="arrival">
      <span>
        <BusFront strokeWidth={2.3} />
      </span>
      <div>
        <b>Bus 204</b> <small>Live now</small>
        <p>
          {eta ? (
            <>
              Arriving in <strong>{eta} min</strong>
            </>
          ) : (
            "Arriving now"
          )}
        </p>
      </div>
    </div>
  );
}
