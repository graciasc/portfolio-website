export function SignalGraphic() {
  return (
    <div className="signal-frame" data-signal-frame aria-hidden="true">
      <div className="signal-meta"><span>FIG. 01 / SIGNAL STUDY</span><span className="signal-coordinate">40.76° N</span></div>
      <div className="signal-art" data-signal-art>
        <svg viewBox="0 0 440 364" fill="none">
          <defs>
            <pattern id="signal-grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M22 0H0v22" stroke="currentColor" stroke-opacity=".12" />
            </pattern>
            <radialGradient id="signal-center">
              <stop stopColor="currentColor" stopOpacity=".34" />
              <stop offset=".72" stopColor="currentColor" stopOpacity=".08" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill="url(#signal-grid)" d="M22 6h396v352H22z" />
          <path d="M22 28V6h22m352 0h22v22M22 336v22h22m352 0h22v-22" stroke="currentColor" strokeOpacity=".45" />
          <path d="M220 17v330M36 182h368" stroke="currentColor" strokeOpacity=".26" strokeDasharray="3 6" />
          <circle cx="220" cy="182" r="151" fill="url(#signal-center)" />
          <g stroke="currentColor">
            <circle cx="220" cy="182" r="141" strokeOpacity=".37" strokeDasharray="1.4 6.6" />
            <circle cx="220" cy="182" r="127" strokeOpacity=".23" />
            <circle cx="220" cy="182" r="93" strokeOpacity=".17" />
            <ellipse cx="220" cy="182" rx="150" ry="57" transform="rotate(-34 220 182)" strokeOpacity=".76" />
            <ellipse cx="220" cy="182" rx="145" ry="48" transform="rotate(34 220 182)" strokeOpacity=".48" />
            <ellipse cx="220" cy="182" rx="117" ry="44" transform="rotate(88 220 182)" strokeOpacity=".35" />
            <path d="M109 113a130 130 0 0 1 153-54m70 175a125 125 0 0 1-150 67" strokeWidth="2" />
            <path d="M42 182h18m320 0h18M220 21v17m0 288v17" strokeWidth="2" />
            <path d="m198 182 22-22 22 22-22 22z" fill="currentColor" fillOpacity=".12" />
            <path d="m207 182 13-13 13 13-13 13z" fill="currentColor" />
          </g>
          <g fill="currentColor">
            <circle cx="319" cy="94" r="4.5" className="signal-beacon" />
            <circle cx="115" cy="223" r="3.2" className="signal-beacon" />
            <circle cx="275" cy="265" r="2.8" />
            <circle cx="197" cy="77" r="2" />
          </g>
          <path d="M319 94h33l15-15h25M115 223H89l-15 15H48" stroke="currentColor" strokeOpacity=".48" />
        </svg>
      </div>
      <div className="signal-sweep" data-signal-sweep />
      <div className="signal-meta"><span>UTAH, USA</span><span><i className="status-light" /> SYSTEM ONLINE</span></div>
    </div>
  );
}
