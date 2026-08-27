import React from 'react';
import logoImg from '../assets/images/animara_logo_1787511722402.jpg';

export { logoImg };

interface AnimaLogoProps {
  className?: string;
  iconOnly?: boolean;
  light?: boolean;
  showTagline?: boolean;
}

export const AnimaLogo: React.FC<AnimaLogoProps> = ({
  className = 'h-10',
  iconOnly = false,
  light = false,
  showTagline = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official Emblem */}
      <div className="relative w-10 h-10 md:w-11 md:h-11 flex items-center justify-center shrink-0">
        <img
          src={logoImg}
          alt="Logo Anima'ra"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>

      {!iconOnly && (
        <div className="flex flex-col justify-center leading-tight">
          <div className="flex items-center">
            <span
              className={`font-serif tracking-wide text-2xl font-bold ${
                light ? 'text-white' : 'text-[#1B2A4A]'
              }`}
            >
              ANIMA&apos;RA
            </span>
          </div>
          <span
            className={`text-[10px] uppercase font-semibold tracking-[0.18em] ${
              light ? 'text-[#3DBDBB]' : 'text-[#3DBDBB]'
            }`}
          >
            {showTagline ? 'Accompagner le lien, guider le pas' : 'Éducation & Comportement'}
          </span>
        </div>
      )}
    </div>
  );
};
