export const FPS = 24;

export const Control = ({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" aria-label={label} onClick={onClick} className="grid size-11 shrink-0 place-content-center text-paper transition-colors duration-200 hover:text-brass">
    {children}
  </button>
);
