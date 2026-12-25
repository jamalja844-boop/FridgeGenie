import React from 'react';

const Wordmark: React.FC = () => (
  <h1 className="wordmark">
    <svg viewBox="0 0 20 26" aria-hidden="true">
      <rect width="20" height="26" rx="5" fill="var(--leaf)" />
      <path d="M0 10h20M5 4.5v2.5M5 13.5v4.5" stroke="var(--panel)" strokeWidth="1.8" />
    </svg>
    FridgeGenie
  </h1>
);

export default Wordmark;
