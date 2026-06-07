import React from 'react';

interface Props {
  current: number;
  max: number;
}

export const EnergyBar: React.FC<Props> = ({ current, max }) => (
  <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, height: 12, width: '100%' }}>
    <div style={{
      width: `${Math.min((current / max) * 100, 100)}%`,
      height: '100%',
      background: 'linear-gradient(90deg, #FFD700, #FFA000)',
      borderRadius: 10,
      transition: 'width 0.5s'
    }} />
  </div>
);