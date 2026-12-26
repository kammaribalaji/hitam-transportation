export function SpinningWheel({ text = "Saving your changes…" }) {
  return (
    <div className="bl" role="status">
      <style>{`
        .bl{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px;font-family:Inter,system-ui,sans-serif;color:#2e7d32;font-weight:600}
        .bl svg{width:220px;max-width:100%}
        .bl-wheel{transform-box:fill-box;transform-origin:center;animation:bl-spin .8s linear infinite}
        @keyframes bl-spin{to{transform:rotate(360deg)}}
        @media (prefers-reduced-motion:reduce){.bl *{animation:none!important}}
      `}</style>
      <svg viewBox="0 0 80 80" style={{ width: 80 }} aria-hidden="true">
        <g className="bl-wheel">
          <circle cx="40" cy="40" r="32" fill="none" stroke="#1b2e1b" strokeWidth="10" />
          <path d="M40 12v56M12 40h56M20 20l40 40M60 20L20 60" stroke="#43a047" strokeWidth="4" />
          <circle cx="40" cy="40" r="8" fill="#2e7d32" />
        </g>
      </svg>
      <span>{text}</span>
    </div>
  )
}
