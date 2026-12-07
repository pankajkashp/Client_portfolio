export const ScreenFx = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
    <span
      className="absolute inset-[-64px] opacity-[0.05] mix-blend-overlay motion-safe:animate-[grain_0.5s_steps(4)_infinite]"
      style={{ backgroundImage: "url(/textures/grain-256.png)" }}
    />
    <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(12,11,10,0.3))]" />
  </div>
);
