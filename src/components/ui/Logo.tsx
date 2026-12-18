interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <div className="logo">
      <span className="logo-mark" aria-hidden="true">
        <span />
      </span>
      {!compact && <span>LifePass</span>}
    </div>
  );
}
