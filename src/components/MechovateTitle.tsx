import React from 'react';
import './MechovateTitle.css';

interface MechovateTitleProps {
  text?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'neon' | 'solid' | 'metallic';
}

export const MechovateTitle: React.FC<MechovateTitleProps> = ({
  text = 'MECHOVATE 1.0',
  size = 'large',
  variant = 'neon'
}) => {
  return (
    <div className={`mechovate-container mechovate-${size} mechovate-${variant}`}>
      <h1 className="mechovate-title">
        <span className="mechovate-text">{text}</span>
        {/* Shadow layers for 3D effect */}
        <span className="mechovate-shadow"></span>
      </h1>
      {variant === 'neon' && (
        <div className="mechovate-glow-wrapper">
          <div className="mechovate-glow-outer"></div>
          <div className="mechovate-glow-inner"></div>
        </div>
      )}
    </div>
  );
};

export default MechovateTitle;
