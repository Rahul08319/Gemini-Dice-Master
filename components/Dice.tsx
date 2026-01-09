
import React from 'react';
import { DiceType } from '../types';

interface DiceProps {
  type: DiceType;
  value: number | null;
  isRolling: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

const Dice: React.FC<DiceProps> = ({ type, value, isRolling, size = 'md', color = '#e11d48' }) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
  };

  // Rotation logic for the d6 faces
  const getD6Rotation = (val: number | null) => {
    if (isRolling) return ''; // Handled by CSS animation
    switch (val) {
      case 1: return 'rotateX(0deg) rotateY(0deg)';
      case 2: return 'rotateX(-90deg) rotateY(0deg)';
      case 3: return 'rotateX(0deg) rotateY(-90deg)';
      case 4: return 'rotateX(0deg) rotateY(90deg)';
      case 5: return 'rotateX(90deg) rotateY(0deg)';
      case 6: return 'rotateX(180deg) rotateY(0deg)';
      default: return 'rotateX(20deg) rotateY(20deg)';
    }
  };

  const renderD6 = () => (
    <div 
      className={`relative w-full h-full transition-transform duration-700 ease-out`}
      style={{ 
        transformStyle: 'preserve-3d',
        transform: getD6Rotation(value),
        animation: isRolling ? 'roll3d 0.6s infinite linear, wobble 0.12s infinite linear' : 'none'
      }}
    >
      {[
        { transform: 'translateZ(calc(var(--size)/2))', val: 1 },
        { transform: 'rotateX(90deg) translateZ(calc(var(--size)/2))', val: 2 },
        { transform: 'rotateY(90deg) translateZ(calc(var(--size)/2))', val: 3 },
        { transform: 'rotateY(-90deg) translateZ(calc(var(--size)/2))', val: 4 },
        { transform: 'rotateX(-90deg) translateZ(calc(var(--size)/2))', val: 5 },
        { transform: 'rotateX(180deg) translateZ(calc(var(--size)/2))', val: 6 },
      ].map((face, i) => (
        <div 
          key={i}
          className="absolute inset-0 border-2 flex items-center justify-center text-white font-bold rounded-sm shadow-inner" 
          style={{ 
            transform: face.transform, 
            backgroundColor: color, 
            borderColor: 'rgba(255,255,255,0.3)',
            filter: `brightness(${1 - i * 0.05})`
          }}
        >
          {/* Simple pips or numbers for D6 */}
          {face.val === 1 && <div className="w-4 h-4 bg-white rounded-full shadow-lg"></div>}
          {face.val > 1 && <span className="text-3xl drop-shadow-md">{face.val}</span>}
        </div>
      ))}
    </div>
  );

  const renderFaceted = () => {
    const polygonClass = type === 4 ? 'clip-path-triangle' : 'rounded-full';
    return (
      <div 
        className={`
          relative w-full h-full flex items-center justify-center font-bold transition-all duration-500
          ${isRolling ? 'dice-rolling' : 'animate-none'}
          border-4 border-white/20 shadow-[inset_0_0_20px_rgba(255,255,255,0.2)]
          ${polygonClass}
        `}
        style={{ backgroundColor: color }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/30"></div>
        <span className="relative z-10 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] text-4xl">
          {isRolling ? '?' : (value ?? type)}
        </span>
        <div className="absolute bottom-2 text-[10px] opacity-40 font-mono tracking-tighter uppercase">D{type}</div>
      </div>
    );
  };

  return (
    <div 
      className={`${sizeClasses[size]} perspective-1000 relative ${isRolling ? 'dice-container-shake' : ''}`}
      style={{ '--size': size === 'lg' ? '9rem' : size === 'md' ? '6rem' : '3rem' } as any}
    >
      <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-black/40 blur-xl rounded-full transition-opacity duration-300 ${isRolling ? 'opacity-30 scale-125' : 'opacity-60 scale-100'}`}></div>
      {type === 6 ? renderD6() : renderFaceted()}
    </div>
  );
};

export default Dice;