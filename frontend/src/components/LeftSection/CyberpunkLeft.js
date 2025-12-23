import React from 'react';
import './CyberpunkLeft.css';

const CyberpunkLeft = () => {
  return (
    <div className="cyber-left">
      <div className="cubes-container">
        <div className="cube big"></div>
        <div className="cube small top-right"></div>
        <div className="cube small bottom-left"></div>
        <div className="cube medium bottom-right"></div>
      </div>
      <h1 className="title">zerolayer</h1>
      <p className="subtitle">technology blog</p>
    </div>
  );
};

export default CyberpunkLeft;