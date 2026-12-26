const css = `
.bl{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px;font-family:Inter,system-ui,sans-serif;color:#2e7d32;font-weight:600}
.bl svg{width:220px;max-width:100%}
.bl-bounce{animation:bl-bounce .5s ease-in-out infinite alternate}
.bl-wheel{transform-box:fill-box;transform-origin:center;animation:bl-spin .8s linear infinite}
.bl-road{stroke-dasharray:20 14;animation:bl-road .5s linear infinite}
.bl-travel{animation:bl-travel 2.4s ease-in-out infinite alternate}
.bl-stop{animation:bl-pulse 1.2s ease-in-out infinite}
@keyframes bl-bounce{to{transform:translateY(-3px)}}
@keyframes bl-spin{to{transform:rotate(360deg)}}
@keyframes bl-road{to{stroke-dashoffset:34}}
@keyframes bl-travel{to{transform:translateX(160px)}}
@keyframes bl-pulse{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.bl *{animation:none!important}}
.bl-ping{transform-box:fill-box;transform-origin:center;animation:bl-ping 1.5s ease-out infinite}
.bl-pin{animation:bl-pin .7s ease-in-out infinite alternate}
.bl-seat{animation:bl-seat 1.6s ease-in-out infinite}
.bl-light{animation:bl-light 1.5s linear infinite}
@keyframes bl-ping{from{transform:scale(.3);opacity:1}to{transform:scale(1.6);opacity:0}}
@keyframes bl-pin{to{transform:translateY(-10px)}}
@keyframes bl-seat{0%,100%{fill:#c8e6c9}40%{fill:#2e7d32}}
@keyframes bl-light{0%,33%{opacity:1}34%,100%{opacity:.2}}
.bl-scan{animation:bl-scan 1.2s ease-in-out infinite alternate}
.bl-swing{transform-box:fill-box;transform-origin:50% 0;animation:bl-swing .6s ease-in-out infinite alternate}
.bl-turn{transform-box:fill-box;transform-origin:center;animation:bl-spin 1s linear infinite}
@keyframes bl-scan{to{transform:translateY(62px)}}
@keyframes bl-swing{from{transform:rotate(18deg)}to{transform:rotate(-18deg)}}
`;

const Loader = ({ text, children }) => (
  <div className="bl" role="status">
    <style>{css}</style>
    {children}
    <span>{text}</span>
  </div>
);

const Wheel = ({ x, y }) => (
  <g className="bl-wheel">
    <circle cx={x} cy={y} r="11" fill="#1b2e1b" />
    <path d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} stroke="#fff" strokeWidth="2" />
  </g>
);

const Bus = () => (
  <g>
    <g className="bl-bounce">
      <rect x="50" y="20" width="120" height="58" rx="12" fill="#43a047" />
      {[60, 86, 112].map((x) => (
        <rect key={x} x={x} y="30" width="20" height="18" rx="3" fill="#e8f5e9" />
      ))}
      <rect x="140" y="30" width="22" height="30" rx="3" fill="#e8f5e9" />
      <rect x="164" y="64" width="6" height="7" fill="#ffca28" />
    </g>
    <Wheel x={78} y={80} />
    <Wheel x={142} y={80} />
  </g>
);

export function DrivingBus({ text = "Loading your dashboard…" }) {
  return (
    <Loader text={text}>
      <svg viewBox="0 0 220 100" aria-hidden="true">
        <Bus />
        <path className="bl-road" d="M10 95H210" stroke="#94a3b8" strokeWidth="3" />
      </svg>
    </Loader>
  );
}

export function RouteProgress({ text = "Finding your route…" }) {
  return (
    <Loader text={text}>
      <svg viewBox="0 0 220 60" aria-hidden="true">
        <path d="M30 42H190" stroke="#c8e6c9" strokeWidth="6" strokeLinecap="round" />
        {[30, 83, 136, 190].map((x, i) => (
          <circle key={x} className="bl-stop" style={{ animationDelay: `${i * 0.3}s` }} cx={x} cy="42" r="7" fill="#2e7d32" />
        ))}
        <g className="bl-travel">
          <rect x="14" y="8" width="32" height="20" rx="5" fill="#43a047" />
          <path d="M19 14h22" stroke="#fff" strokeWidth="5" strokeDasharray="6 2" />
          <circle cx="22" cy="29" r="4" fill="#1b2e1b" />
          <circle cx="38" cy="29" r="4" fill="#1b2e1b" />
        </g>
      </svg>
    </Loader>
  );
}

export function SpinningWheel({ text = "Saving your changes…" }) {
  return (
    <Loader text={text}>
      <svg viewBox="0 0 80 80" style={{ width: 80 }} aria-hidden="true">
        <g className="bl-wheel">
          <circle cx="40" cy="40" r="32" fill="none" stroke="#1b2e1b" strokeWidth="10" />
          <path d="M40 12v56M12 40h56M20 20l40 40M60 20L20 60" stroke="#43a047" strokeWidth="4" />
          <circle cx="40" cy="40" r="8" fill="#2e7d32" />
        </g>
      </svg>
    </Loader>
  );
}

export function LiveLocation({ text = "Locating your bus…" }) {
  return (
    <Loader text={text}>
      <svg viewBox="0 0 220 110" aria-hidden="true">
        <ellipse className="bl-ping" cx="110" cy="90" rx="34" ry="12" fill="none" stroke="#43a047" strokeWidth="3" />
        <g className="bl-pin">
          <path d="M110 90C95 72 84 60 84 44a26 26 0 0 1 52 0c0 16-11 28-26 46z" fill="#2e7d32" />
          <rect x="97" y="32" width="26" height="22" rx="5" fill="#fff" />
          <path d="M101 40h18" stroke="#2e7d32" strokeWidth="6" />
        </g>
      </svg>
    </Loader>
  );
}

export function SeatFill({ text = "Checking available seats…" }) {
  return (
    <Loader text={text}>
      <svg viewBox="0 0 220 80" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} className="bl-seat" style={{ animationDelay: `${i * 0.15}s` }}
            x={47 + Math.floor(i / 2) * 34} y={8 + (i % 2) * 38} width="24" height="26" rx="7" fill="#c8e6c9" />
        ))}
      </svg>
    </Loader>
  );
}

export function TrafficSignal({ text = "Signing you in…" }) {
  return (
    <Loader text={text}>
      <svg viewBox="0 0 60 140" style={{ width: 60 }} aria-hidden="true">
        <rect x="8" y="4" width="44" height="132" rx="22" fill="#1b2e1b" />
        {["#ef4444", "#facc15", "#22c55e"].map((c, i) => (
          <circle key={c} className="bl-light" style={{ animationDelay: `${i * 0.5 - 1.5}s` }} cx="30" cy={30 + i * 40} r="15" fill={c} />
        ))}
      </svg>
    </Loader>
  );
}

const Icon = ({ text, children }) => (
  <Loader text={text}>
    <svg viewBox="0 0 100 100" style={{ width: 100 }} aria-hidden="true">{children}</svg>
  </Loader>
);

export const PaymentCard = ({ text = "Loading payments…" }) => (
  <Icon text={text}>
    <rect x="8" y="22" width="84" height="56" rx="10" fill="#2e7d32" />
    <path d="M8 40h84" stroke="#1b2e1b" strokeWidth="10" />
    <path className="bl-road" d="M18 64h60" stroke="#fff" strokeWidth="5" />
  </Icon>
);

export const PassScan = ({ text = "Loading your pass…" }) => (
  <Icon text={text}>
    <path d="M14 14h28v28H14zM58 14h28v28H58zM14 58h28v28H14zM58 58h12v12H58zM74 74h12v12H74z" fill="#1b2e1b" />
    <path className="bl-scan" d="M6 19h88" stroke="#43a047" strokeWidth="5" />
  </Icon>
);

export const StatusSteps = ({ text = "Checking your application status…" }) => (
  <Icon text={text}>
    {[20, 50, 80].map((y, i) => (
      <g key={y} className="bl-stop" style={{ animationDelay: `${i * 0.3}s` }}>
        <circle cx="18" cy={y} r="10" fill="#2e7d32" />
        <path d={`M13 ${y}l4 4 7-8`} fill="none" stroke="#fff" strokeWidth="3" />
        <path d={`M36 ${y}h50`} stroke="#81c784" strokeWidth="8" strokeLinecap="round" />
      </g>
    ))}
  </Icon>
);

export const RingingPhone = ({ text = "Loading contacts…" }) => (
  <Icon text={text}>
    <g className="bl-swing">
      <rect x="32" y="12" width="36" height="72" rx="9" fill="#2e7d32" />
      <rect x="38" y="22" width="24" height="46" fill="#e8f5e9" />
      <circle cx="50" cy="76" r="4" fill="#fff" />
    </g>
  </Icon>
);

export const RingingBell = ({ text = "Loading notifications…" }) => (
  <Icon text={text}>
    <g className="bl-swing">
      <path d="M24 66c8-8 4-40 26-44 22 4 18 36 26 44z" fill="#2e7d32" />
      <circle cx="50" cy="76" r="8" fill="#ffca28" />
      <circle cx="50" cy="18" r="6" fill="#2e7d32" />
    </g>
  </Icon>
);

export const ProfileRing = ({ text = "Loading your profile…" }) => (
  <Icon text={text}>
    <circle cx="50" cy="40" r="14" fill="#2e7d32" />
    <path d="M24 78c4-28 48-28 52 0z" fill="#2e7d32" />
    <circle className="bl-turn" cx="50" cy="50" r="46" fill="none" stroke="#43a047" strokeWidth="5" strokeDasharray="70 220" />
  </Icon>
);

const pages = [
  ["Dashboard", DrivingBus],
  ["Where Is My Bus", RouteProgress],
  ["Live Tracking", LiveLocation],
  ["Book Seat", SeatFill],
  ["Payments", PaymentCard],
  ["My Pass", PassScan],
  ["Application Status", StatusSteps],
  ["Contacts", RingingPhone],
  ["Notifications", RingingBell],
  ["Profile", ProfileRing],
  ["Login", TrafficSignal],
  ["Saving changes", SpinningWheel],
];

export default function AllLoaders() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, padding: 16, background: "#f8fafc", color: "#0f172a", fontFamily: "Inter, system-ui, sans-serif" }}>
      {pages.map(([page, Animation]) => (
        <section key={page} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 16, textAlign: "center" }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>{page}</h2>
          <Animation />
        </section>
      ))}
    </div>
  );
}
