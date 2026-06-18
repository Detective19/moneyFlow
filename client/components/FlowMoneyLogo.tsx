interface FlowMoneyLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function FlowMoneyLogo({ size = 'md', showText = true }: FlowMoneyLogoProps) {
  const sizeMap = {
    sm: 24,
    md: 40,
    lg: 64,
  };

  const fontSize = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-2xl',
  };

  const dimension = sizeMap[size];

  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main wallet container with rounded corners */}
        <rect
          x="10"
          y="22"
          width="44"
          height="30"
          rx="8"
          ry="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary"
        />

        {/* Upward trending curve - financial growth */}
        <path
          d="M20 40C24 34 28 30 32 24C36 18 40 20 46 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary"
        />

        {/* Subtle F monogram in negative space */}
        <path
          d="M32 28V40M32 32H28"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          className="text-primary opacity-50"
        />
      </svg>

      {showText && (
        <span className={`font-700 text-foreground tracking-tight ${fontSize[size]}`}>
          Flow
        </span>
      )}
    </div>
  );
}
