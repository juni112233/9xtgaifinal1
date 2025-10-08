"use client";

import React from 'react';

interface Props {
  className?: string;
}

const LightWaterfall: React.FC<Props> = ({ className = '' }) => {
  return (
    <div
      className={`light-waterfall absolute inset-0 pointer-events-none ${className}`}
      aria-hidden
    />
  );
};

export default LightWaterfall;

