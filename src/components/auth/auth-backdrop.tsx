export function AuthBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#0b1220_0%,#101f3d_45%,#0b1220_100%)]"
    >
      <div className="absolute -top-44 -left-32 size-160 rounded-full bg-brand/45 blur-[150px]" />
      <div className="absolute -right-40 -bottom-48 size-144 rounded-full bg-brand-accent/22 blur-[160px]" />
      <div className="absolute top-1/3 left-1/2 size-104 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[140px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_58%)]" />
      <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-size-[22px_22px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(2,6,23,0.6)_100%)]" />
    </div>
  );
}
