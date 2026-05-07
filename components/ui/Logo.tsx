'use client';

interface LogoProps {
  collapsed?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ collapsed = false, size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const fontSize = size === 'sm' ? 16 : size === 'lg' ? 22 : 19;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="flex items-center gap-2.5">
      <div
        className="flex items-center justify-center rounded-xl flex-shrink-0"
        style={{
          width: iconSize,
          height: iconSize,
          background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
          boxShadow: '0 2px 8px rgba(22, 163, 74, 0.35)',
        }}
      >
        <span
          style={{
            color: '#fff',
            fontWeight: 800,
            fontSize: fontSize,
            lineHeight: 1,
            fontFamily: 'Georgia, serif',
            letterSpacing: '-0.5px',
          }}
        >
          K
        </span>
      </div>
      {!collapsed && (
        <span
          className={`${textSize} font-bold tracking-tight`}
          style={{ color: '#0F172A', letterSpacing: '-0.5px' }}
        >
          Kelolaa
        </span>
      )}
    </div>
  );
}
