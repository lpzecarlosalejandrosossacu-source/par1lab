import React, { useState, useEffect } from 'react';
import '../styles/ContrastChecker.scss';

const ContrastChecker: React.FC = () => {
  const [hue, setHue] = useState(220); // Default blue
  const [isAuto, setIsAuto] = useState(false);

  const hslToHex = (h: number, s: number, l: number) => {
    h /= 360; s /= 100; l /= 100;
    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    const toHex = (x: number) => {
      const hex = Math.round(x * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const [color, setColor] = useState('#2563eb');

  useEffect(() => {
    let interval: any;
    if (isAuto) {
      interval = setInterval(() => {
        setHue((prev) => (prev + 1) % 360);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isAuto]);

  useEffect(() => {
    setColor(hslToHex(hue, 70, 50));
  }, [hue]);

  return (
    <div className="contrast-checker-photo">
      <div className="checker-header-row">
        <h2>Prueba de Contraste</h2>
        <button 
          className={`auto-button ${isAuto ? 'active' : ''}`}
          onClick={() => setIsAuto(!isAuto)}
        >
          <div className="spinner"></div>
          <span>AUTOMÁTICO</span>
        </button>
      </div>
      
      <div className="color-input-section">
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)} 
          className="color-rect-input"
        />
        <div className="preview-square" style={{ backgroundColor: color }}></div>
      </div>

      <div className="legibility-banner" style={{ backgroundColor: color }}>
        <p className="text-white">TEXTO BLANCO: ¿ES LEGIBLE?</p>
        <p className="text-black">TEXTO NEGRO: ¿ES LEGIBLE?</p>
      </div>
    </div>
  );
};

export default ContrastChecker;
