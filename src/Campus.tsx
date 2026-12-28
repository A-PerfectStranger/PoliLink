const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function Tree({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path
        d="M-21-16Q-49-24-34-54Q-44-78-23-91Q-12-147 12-118Q34-109 31-74Q61-31 19-19Z"
        fill="#257f7d"
      />
      <path
        d="M2-123Q-25-118-24-93Q-46-73-33-56Q-51-30-19-18L5-24C-15-58 11-93 2-123Z"
        fill="#4fb68b"
      />
      <path
        d="M0 0L1-90M1-54L-15-73M1-38L21-62"
        fill="none"
        stroke="#13586b"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}
function Windows({
  x,
  y,
  rows,
  cols,
}: {
  x: number;
  y: number;
  rows: number;
  cols: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {range(rows).map((i) => (
        <g key={i} transform={`translate(0 ${i * 29})`}>
          {range(cols).map((j) => (
            <path
              key={j}
              fill={(i + j) % 3 ? "#396796" : "#6e9fc3"}
              d={`M${j * 24} 0h18v17h-18z`}
            />
          ))}
        </g>
      ))}
    </g>
  );
}
function Students() {
  return (
    <g>
      {/* Dos estudiantes vistos desde el mirador */}
      <path
        fill="#152850"
        d="M166 678l16-107 94-4 27 111zm147 0 2-106 113 3 22 103Z"
      />
      <path fill="#ba6540" d="M205 435l5-34h42l4 39-24 22Z" />
      <path
        fill="#fab087"
        d="M196 368q-1-40 40-39 35-2 32 43l5 7q4 7-5 9l-3 13q-4 19-24 11l-36-13Z"
      />
      <path
        fill="#102752"
        d="M202 408q-21-12-20-47-13-26 16-31 13-21 38-12 25-9 38 11 8 18-17 23l-2 21-6-2q-12-7-9 8l6 9-10 20-26-5Z"
      />
      <path
        fill="#294677"
        d="M183 352q-5-22 20-21 9-16 29-11-14 2-17 12 13-2 22 6-31-4-54 14Z"
      />
      <path
        fill="#ffad31"
        d="M154 594q-6-49-4-102t54-63l45 1q40 9 46 46l7 61-27 48Z"
      />
      <path fill="#ffcd58" d="M145 571q-12-8-7-34l9-56q8-38 43-37l-8 119Z" />
      <path fill="#e88a28" d="M267 458q25 13 30 52l-13 49-37 3Z" />
      <path
        d="M170 455q-17-9-6-23 28-29 97-8 19 8 6 25l-16 16-48-8-21 3Z"
        fill="#ffce62"
      />
      <path
        d="M161 445q42-18 93 3"
        stroke="#e5952c"
        strokeWidth="5"
        fill="none"
      />
      <path
        d="M176 477q12-47 43-39m45 43q6-33-12-39"
        fill="none"
        stroke="#12294e"
        strokeWidth="12"
      />
      <path
        fill="#102954"
        d="M151 587l8-76q6-60 53-60 48 0 54 53l-2 61 8 29-18 17H161Z"
      />
      <path
        fill="#275496"
        d="M156 585l4-76q3-50 48-51 37 3 37 47l-8 94-77 2Z"
      />
      <path fill="#193f76" d="M158 551q3-24 23-24l33 2q21 2 18 23l-2 43h-75Z" />
      <path stroke="#85acd4" strokeWidth="3" d="m167 545 56 3" />
      <path fill="#ffbe48" d="m203 478 10 11-11 11-10-11Z" />
      <path fill="#c97047" d="M350 432l5-44 38-7 4 54Z" />
      <path
        fill="#ef9c72"
        d="M335 361q14-39 51-24l26 41-34 33-31 2q-11-6-11-19l-7-6Z"
      />
      <path
        fill="#212348"
        d="M339 358q-15-14 26-29 32-11 47 16l8 34-17 38-19 4q-24-18-19-35-15-17-23-30Z"
      />
      <path
        fill="#ed573d"
        d="M307 615l5-48q-32-13-22-65 7-62 53-78l56-8q45 14 47 63l15 111Z"
      />
      <path fill="#ff7851" d="M285 535q5-88 56-100l-17 122Z" />
      <path
        d="M338 449q-19 15-19 86"
        fill="none"
        stroke="#14284f"
        strokeWidth="11"
      />
      <path
        fill="#fcbb45"
        d="M337 582l6-82q4-41 52-43 38-1 42 40l13 91-90 7Z"
      />
      <path fill="#e89438" d="M380 516q46-10 57 2l8 54-67 5Z" />
      <path d="m384 531 49-4" fill="none" stroke="#fff3cc" strokeWidth="4" />
      <path
        fill="#202346"
        d="M381 375q7-41 39-38 28 4 26 36-4 39 14 61 22 30-3 49 5-27-21-41 24 30 9 51-21-26-35-39-27-30-29-79Z"
      />
      <path
        d="M409 361q13-4 21 3"
        stroke="#ffcc55"
        strokeWidth="8"
        fill="none"
      />
      <path fill="#473453" d="M415 371q19-8 17 24-2 21 11 36-30-19-28-60Z" />
      <path d="M0 593h665v28H0Z" fill="#feceb0" />
      <path d="M0 610h665v69H0Z" fill="#ba6f56" />
      <path
        d="M0 621h665M32 621v32m83 0v26m93-58v32m108 0v26m93-58v32m108 0v26m93-58v32M0 653h665"
        stroke="#aa5844"
        strokeWidth="4"
        fill="none"
      />
    </g>
  );
}
export function Campus() {
  return (
    <svg
      className="campus"
      viewBox="0 0 660 664"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#92d5ff" />
          <stop offset=".67" stopColor="#fff5d4" />
        </linearGradient>
        <linearGradient id="hill" x2="0" y2="1">
          <stop stopColor="#4c8cbf" />
          <stop offset="1" stopColor="#a7d6df" />
        </linearGradient>
      </defs>
      <rect width="660" height="664" fill="url(#sky)" />
      <circle cx="438" cy="191" r="91" fill="#ffdb78" />
      <g fill="white" opacity=".9">
        <path d="M-4 168q5-21 53-19 19-58 66-14 27-6 30 13 31-2 49 20Z" />
        <path d="M450 190q15-26 58-23 21-36 52-21 13-49 55-42 44-3 58 65v21Z" />
        <path d="M205 107q10-20 42-12 28-46 70-4 24-2 36 16Z" />
      </g>
      <path
        fill="#98bed5"
        d="m0 291 80-61 39 21 86-36 73 52 93-35 45 15 38-28 52 17 33-23 29 4 92-50v211H0Z"
      />
      <path
        fill="url(#hill)"
        d="m0 322 71-32 94-26 55-36 63-33 38-33 23-8 24 13 49 41 66 41 111 47 66 48v69H0Z"
      />
      <path
        fill="#effaff"
        d="M203 240l78-47 40-33 23-8 24 13 50 43 50 32-67-21-21-22-1 19-30-27-19 32-3-28-46 43 7-23-38 17 13-14Z"
      />
      <path
        fill="#5a9ac1"
        d="m0 251 61 15 71 34 73-14 132 34 64-27 92-6 167-66v218H0Z"
      />
      <g fill="#d7e5e8">
        {range(52).map((i) => (
          <rect
            key={i}
            x={i * 13}
            y={315 + Math.sin(i * 0.3) * 15 - (i % 4) * 9}
            width={9 + (i % 9)}
            height="135"
          />
        ))}
      </g>
      <path
        d="m0 373 137-33 127 27 113-43 85 24 143-62 55 1v237H0Z"
        fill="#659899"
      />
      <path
        d="M-20 35Q80 113 257 190"
        stroke="#38628b"
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(124 124) rotate(-5)">
        <path d="M0-5V9" stroke="#123459" strokeWidth="4" />
        <rect x="-18" y="6" width="36" height="31" rx="8" fill="#ef6344" />
        <path fill="#204169" d="M-15 12H-2v13h-13Zm17 0h13v13H2Z" />
      </g>
      <path
        fill="none"
        stroke="#29577b"
        strokeWidth="3"
        strokeLinecap="round"
        d="M398 79q8-4 14 6 5-12 16-11m5 26q6-4 12 4 3-8 13-9M376 94q5 0 8 5 4-7 9-6"
      />
      <path d="M-1 473h665v132H-1Z" fill="#65b6a3" />
      <path fill="#ffead0" d="M30 339h255v161H30Zm361 12h235v141H391Z" />
      <path fill="#d98155" d="M30 339H0v161h30Zm596 12h51v149h-51Z" />
      <Windows x={47} y={356} rows={5} cols={9} />
      <Windows x={418} y={373} rows={4} cols={8} />
      <path d="M0 338h286m130 13h246" stroke="#16456e" strokeWidth="9" />
      <path d="M260 270h143v235H260Z" fill="#fff4db" />
      <path d="m403 270 41 24v211h-41Z" fill="#d58c64" />
      <path d="M249 267h160l43 26-9 4-42-19H249Z" fill="#193e66" />
      <path d="M275 272v-54" stroke="#123b68" strokeWidth="3" />
      <path d="M276 217q16-7 43 0v26q-27-7-43 0Z" fill="#ffbc27" />
      <path d="M276 230q16-7 43 0v13q-27-7-43 0Z" fill="#0958ae" />
      <path d="M276 237q16-7 43 0v6q-27-7-43 0Z" fill="#e34d39" />
      <text
        x="331"
        y="317"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="39"
        letterSpacing="4"
        fill="#113762"
      >
        EPN
      </text>
      <Windows x={275} y={331} rows={5} cols={5} />
      {[14, 96, 135, 478, 545, 616, 670].map((x, i) => (
        <Tree key={i} x={x} y={510 + (i % 2) * 9} k={i % 2 === 0 ? 1.6 : 1} />
      ))}
      <path d="M0 556q148-76 260-17t400-13v144H0Z" fill="#238673" />
      <Students />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(660 0) scale(-1 1)" : ""}>
          <path
            fill="#164965"
            d="M0 670V392q31 35 29 95 19-29 43-34-1 35-8 59 23-28 54-22-2 48-44 85 47-14 103 10-24 46-72 58l48 27Z"
          />
          <path
            fill="#217d75"
            d="M0 669V482q32 34 34 89 9-25 41-37 7 49-24 84 29-26 90-4-23 41-57 55Z"
          />
          <g fill="#ffc952">
            {range(6).map((j) => (
              <ellipse
                key={j}
                cx={12 + j * 18}
                cy={550 + Math.sin(j * 11) * 16 + j * 12}
                rx="5"
                ry="10"
                transform={`rotate(${j * 48} ${12 + j * 18} ${550 + Math.sin(j * 11) * 16 + j * 12})`}
              />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}
