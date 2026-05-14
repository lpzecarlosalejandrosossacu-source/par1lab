import React, { useState, useEffect } from 'react';
import '../styles/ColorHarmonies.scss';

const ColorHarmonies: React.FC = () => {
  const [hue, setHue] = useState(120); // Default to green like in photo
  const [colors, setColors] = useState({
    base: '',
    complementary: '',
    triadA: '',
    triadB: ''
  });

  const [isAuto, setIsAuto] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isAuto) {
      interval = setInterval(() => {
        setHue((prev) => (prev + 1) % 360);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isAuto]);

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

  useEffect(() => {
    setColors({
      base: hslToHex(hue, 70, 50),
      complementary: hslToHex((hue + 180) % 360, 70, 50),
      triadA: hslToHex((hue + 120) % 360, 70, 50),
      triadB: hslToHex((hue + 240) % 360, 70, 50)
    });
  }, [hue]);

  return (
    <div className="harmonies-container-photo">
      <div className="controls-row">
        <div className="slider-container">
          <input
            type="range"
            min="0"
            max="360"
            value={hue}
            onChange={(e) => setHue(parseInt(e.target.value))}
            className="hue-slider"
          />
        </div>
        
        <button 
          className={`auto-button ${isAuto ? 'active' : ''}`}
          onClick={() => setIsAuto(!isAuto)}
        >
          <div className="spinner"></div>
          <span>AUTOMÁTICO</span>
        </button>
      </div>

      <div className="cube-viewport">
        <div className="cube">
          <div className="face front" style={{ backgroundColor: colors.base }}>
            <span>Base</span>
          </div>
          <div className="face back" style={{ backgroundColor: colors.complementary }}>
            <span>Complementario</span>
          </div>
          <div className="face right" style={{ backgroundColor: colors.triadA }}>
            <span>Tríada A</span>
          </div>
          <div className="face left" style={{ backgroundColor: colors.triadB }}>
            <span>Tríada B</span>
          </div>
          <div className="face top" style={{ backgroundColor: colors.base }}>
            <span>Color Theory</span>
          </div>
          <div className="face bottom" style={{ backgroundColor: colors.complementary }}>
            <span>React 3D</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorHarmonies;

