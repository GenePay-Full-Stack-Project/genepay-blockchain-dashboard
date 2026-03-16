import React from 'react';
import './DataTransferAnimation.css';

export const DataTransferAnimation: React.FC = () => {
  return (
    <div className="transfer-illustration" aria-hidden="true">
      <div className="laptop-node left-node">
        <div className="floating-paper" />
        <div className="folder-shape" />
        <div className="laptop-screen" />
        <div className="laptop-base" />
      </div>

      <div className="transfer-canvas">
        <div className="travel-doc" />
        <div className="travel-shadow" />
      </div>

      <div className="laptop-node right-node">
        <div className="floating-paper" />
        <div className="folder-shape" />
        <div className="laptop-screen" />
        <div className="laptop-base" />
      </div>

      <div className="transfer-caption">
        <span className="caption-dot" />
        <span>Secure Data Transfer</span>
      </div>
    </div>
  );
};
