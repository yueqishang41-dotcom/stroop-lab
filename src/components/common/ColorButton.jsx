import React from 'react';

const COLOR_HEX = {
  red: '#E74C3C',
  blue: '#3498DB',
  green: '#2ECC71',
  yellow: '#F1C40F',
  purple: '#9B59B6',
  orange: '#E67E22'
};

export default function ColorButton({ color, onClick }) {
  return (
    <button
      onClick={() => onClick(color)}
      className="color-button"
      style={{ backgroundColor: COLOR_HEX[color] }}
      aria-label={`${color} button`}
    />
  );
}