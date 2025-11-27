import React from 'react';

interface CardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  badgeText: string;
  colorVariant?: 'default' | 'purple' | 'cyan';
}

const AuroraCard: React.FC<CardProps> = ({
  title,
  description,
  icon,
  badgeText,
  colorVariant = 'default',
}) => {
  // Color variations for dynamic grid
  const getBlobColors = () => {
    switch (colorVariant) {
      case 'purple':
        return {
          blob1: 'bg-[hsl(270,98%,64%)]', // Purple-tinted lime
          blob2: 'bg-[hsl(235,100%,57%)]', // Blue
        };
      case 'cyan':
        return {
          blob1: 'bg-[hsl(84,98%,64%)]', // Lime
          blob2: 'bg-[hsl(200,100%,57%)]', // Cyan-tinted blue
        };
      default:
        return {
          blob1: 'bg-[hsl(84,98%,64%)]', // Lime
          blob2: 'bg-[hsl(235,100%,57%)]', // Blue
        };
    }
  };

  const colors = getBlobColors();

  return (
    <div className="relative overflow-hidden bg-[#172533] rounded-3xl h-full min-h-[400px]">
      {/* Aurora Glow - Blob 1 (Lime/Purple) - Bottom Left */}
      <div
        className={`absolute -bottom-24 -left-20 w-64 h-64 ${colors.blob1} blur-[90px] opacity-50`}
      />

      {/* Aurora Glow - Blob 2 (Blue/Cyan) - Bottom Right */}
      <div
        className={`absolute -bottom-24 -right-20 w-64 h-64 ${colors.blob2} blur-[90px] opacity-50`}
      />

      {/* Content Container - Above the glow */}
      <div className="relative z-10 p-8 h-full flex flex-col">
        {/* Icon */}
        <div className="mb-6">
          <div className="w-14 h-14 rounded-full flex items-center justify-center border border-white/20 bg-white/5">
            <div className="text-white w-6 h-6 flex items-center justify-center">
              {icon}
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-300 text-base leading-relaxed flex-grow mb-6">
          {description}
        </p>

        {/* Badge - Glassmorphism (Refined) */}
        {badgeText && (
          <div className="mt-auto">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 text-white/90 text-sm font-medium inline-flex items-center gap-2">
              <span>{badgeText}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white/90"
                style={{
                  transform: 'rotate(45deg)',
                }}
              >
                <path d="M7 17L17 7"></path>
                <path d="M7 7h10v10"></path>
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuroraCard;

