import React from 'react';

interface RotatingBadgeProps {
  text: string;
  onClick?: () => void;
  showIcon?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export const RotatingBadge: React.FC<RotatingBadgeProps> = ({
  text,
  onClick,
  showIcon = false,
  icon,
  className = "fixed top-4 right-4 md:top-8 md:right-8"
}) => {
  const getTextRepetitions = (text: string) => {
    const baseRepetitions = 5;
    const textLength = text.length;
    
    if (textLength <= 4) return 8;
    if (textLength <= 6) return 6;
    return baseRepetitions;
  };

  const repetitions = getTextRepetitions(text);
  const offsetIncrement = 100 / repetitions;

  // Generate jagged circle points (starburst shape)
  const generateStarburstPath = () => {
    const cx = 100;
    const cy = 100;
    const outerRadius = 98;
    const innerRadius = 88;
    const points = 24;
    
    let path = '';
    for (let i = 0; i < points * 2; i++) {
      const angle = (i * Math.PI) / points - Math.PI / 2;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      path += (i === 0 ? 'M' : 'L') + `${x},${y}`;
    }
    path += 'Z';
    return path;
  };

  return (
    <div 
      className={`${className} w-[60px] h-[60px] md:w-[72px] md:h-[72px] lg:w-[154px] lg:h-[154px] ${onClick ? 'cursor-pointer' : ''} z-40 animate-fade-in`}
      style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
      onClick={onClick}
    >
      {/* Rotating badge */}
      <div className="w-full h-full animate-[spin_20s_linear_infinite]">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Starburst background */}
          <path 
            d={generateStarburstPath()} 
            className="fill-volt stroke-foreground"
            strokeWidth="2"
          />
          
          {/* Circular text path */}
          <defs>
            <path id="circlePath" d="M 100, 32 a 68,68 0 1,1 0,136 a 68,68 0 1,1 0,-136" />
          </defs>
          
          {/* Text around the circle */}
          {Array.from({ length: repetitions }).map((_, index) => (
            <text key={index} className="text-[15px] font-bold uppercase" fill="hsl(222.2 84% 4.9%)">
              <textPath href="#circlePath" startOffset={`${index * offsetIncrement}%`}>
                {text}
              </textPath>
            </text>
          ))}
        </svg>
      </div>
      
      {/* Static icon in center */}
      {showIcon && icon && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {icon}
        </div>
      )}
    </div>
  );
};
