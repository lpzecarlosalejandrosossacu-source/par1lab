import React from 'react';
import ContrastChecker from './components/ContrastChecker';
import ColorHarmonies from './components/ColorHarmonies';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <main className="main-content">
        <h1 className="main-title">Clase de Teoria del Color con React</h1>
        
        <section id="harmonies" className="tool-section">
          <ColorHarmonies />
        </section>

        <section id="contrast" className="tool-section">
          <ContrastChecker />
        </section>
      </main>
    </div>
  );
}

export default App;
