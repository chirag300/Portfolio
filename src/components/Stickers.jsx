// Hand-drawn stickers that orbit the portrait: Canada, fresh produce, cold chain, academia.
// Each sits in a white outline (paint-order: stroke) so it reads as a die-cut sticker.

const MAPLE =
  "m-90 2030 45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z";

export function Maple() {
  return (
    <svg viewBox="-2250 -2400 4500 4800" aria-hidden="true">
      <path d={MAPLE} className="stk-outline" strokeWidth="360" />
      <path d={MAPLE} fill="var(--stk-red)" />
    </svg>
  );
}

export function Strawberry() {
  const body = "M60 112C30 100 12 70 16 48 20 30 38 26 60 32 82 26 100 30 104 48 108 70 90 100 60 112Z";
  const leaf = "M60 36 46 22 34 30 44 16 30 10 52 12 60 2 68 12 90 10 76 16 86 30 74 22Z";
  const seeds = [
    [42, 50], [60, 46], [78, 50], [34, 66], [52, 64], [70, 64], [86, 66], [44, 82], [62, 80], [78, 82], [54, 96], [68, 96],
  ];
  return (
    <svg viewBox="0 -6 120 126" aria-hidden="true">
      <g className="stk-outline" strokeWidth="10">
        <path d={body} />
        <path d={leaf} />
      </g>
      <path d={body} fill="var(--stk-berry)" />
      <path d="M60 112C30 100 12 70 16 48 18 40 24 35 32 33 26 52 34 86 60 112Z" fill="var(--stk-berry-shade)" />
      {seeds.map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2.4" ry="3.6" fill="var(--stk-seed)" />
      ))}
      <path d={leaf} fill="var(--stk-leaf)" />
    </svg>
  );
}

export function Snowflake() {
  const arms = [0, 60, 120, 180, 240, 300];
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" className="stk-outline" strokeWidth="10" />
      <circle cx="60" cy="60" r="54" fill="var(--stk-ice)" />
      <g stroke="var(--color-white)" strokeWidth="5.5" strokeLinecap="round" fill="none">
        {arms.map((a) => (
          <g key={a} transform={`rotate(${a} 60 60)`}>
            <path d="M60 60V22" />
            <path d="M60 36 50 28M60 36 70 28" />
            <path d="M60 48 53 43M60 48 67 43" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Mortarboard() {
  return (
    <svg viewBox="0 0 140 110" aria-hidden="true">
      <g className="stk-outline" strokeWidth="10">
        <path d="M70 12 132 38 70 64 8 38Z" />
        <path d="M34 50V78C34 90 106 90 106 78V50L70 64Z" />
      </g>
      <path d="M34 50V78C34 90 106 90 106 78V50L70 64Z" fill="var(--stk-cap-side)" />
      <path d="M70 12 132 38 70 64 8 38Z" fill="var(--stk-cap)" />
      <path d="M70 38 118 46V80" stroke="var(--stk-gold)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M112 78h12l-3 18h-6Z" fill="var(--stk-gold)" />
      <circle cx="70" cy="38" r="5" fill="var(--stk-gold)" />
    </svg>
  );
}
