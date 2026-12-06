type IconName =
  | 'menu'
  | 'close'
  | 'keyboard_arrow_up'
  | 'check_circle'
  | 'error'
  | 'progress_activity'
  | 'send'
  | 'format_quote';

interface IconProps {
  name: IconName;
  size?: number;
  filled?: boolean;
  className?: string;
}

export default function Icon({ name, size = 24, filled = false, className = '' }: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: `inline-block shrink-0 select-none ${className}`,
    'aria-hidden': true as const,
    focusable: false as const,
  };

  switch (name) {
    case 'menu':
      return <svg {...common}><path d="M4 6h16M4 12h16M4 18h16" /></svg>;
    case 'close':
      return <svg {...common}><path d="m18 6-12 12M6 6l12 12" /></svg>;
    case 'keyboard_arrow_up':
      return <svg {...common}><path d="m5 12 7-7 7 7M12 19V5" /></svg>;
    case 'check_circle':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" fill={filled ? 'currentColor' : 'none'} />
          <path d="m8 12 2.5 2.5L16 9" stroke={filled ? 'var(--color-on-primary, #fff)' : 'currentColor'} />
        </svg>
      );
    case 'error':
      return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 8v5m0 3h.01" /></svg>;
    case 'progress_activity':
      return <svg {...common}><circle cx="12" cy="12" r="9" strokeDasharray="42 14" /></svg>;
    case 'send':
      return <svg {...common}><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" /></svg>;
    case 'format_quote':
      return (
        <svg {...common} fill={filled ? 'currentColor' : 'none'} stroke="none">
          <path d="M6.2 7.3A5.3 5.3 0 0 0 2 12.5V20h8v-8H6.1c.2-1.1.8-1.9 1.8-2.5l1.2-.7-1.1-2.1-1.8.6Zm10 0a5.3 5.3 0 0 0-4.2 5.2V20h8v-8h-3.9c.2-1.1.8-1.9 1.8-2.5l1.2-.7L18 6.7l-1.8.6Z" />
        </svg>
      );
  }
}
