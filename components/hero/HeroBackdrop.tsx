const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

export const HeroBackdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <span className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_24%,rgba(200,150,62,0.14),transparent_72%)] md:bg-[radial-gradient(46%_62%_at_74%_42%,rgba(200,150,62,0.14),transparent_74%)]" />
    <svg viewBox="-500 -500 1000 1000" className="absolute left-1/2 top-[250px] w-[640px] -translate-x-1/2 -translate-y-1/2 text-brass opacity-30 md:left-[74%] md:top-[42%] md:w-[min(76vw,1150px)]">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle r="490" strokeOpacity="0.5" />
        <circle r="380" />
        <circle r="366" strokeOpacity="0.4" />
        <path d="M-500 0H500M0 -500V500" strokeOpacity="0.4" />
        {ticks.map((a) => (
          <path key={a} d={`M0 -490V${a % 30 ? -474 : -456}`} transform={`rotate(${a})`} />
        ))}
      </g>
    </svg>
  </div>
);
