import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WebAppProvider, useWebApp } from '@telegram-apps/sdk-react';
import { GameProvider } from './context/GameContext';
import Farm from './pages/Farm';
import Raid from './pages/Raid';
import Shop from './pages/Shop';
import Rating from './pages/Rating';
import Inventory from './pages/Inventory';

const AppContent: React.FC = () => {
  const webApp = useWebApp();
  webApp?.ready?.();

  return (
    <GameProvider>
      <div style={{ minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
        <Routes>
          <Route path="/" element={<Farm />} />
          <Route path="/raid" element={<Raid />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/rating" element={<Rating />} />
          <Route path="/inventory" element={<Inventory />} />
        </Routes>
      </div>
      {/* Навигация (простая) */}
      <nav style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)',
        display: 'flex', justifyContent: 'space-around', padding: '12px 0',
        borderTop: '1px solid rgba(255,255,255,0.1)', zIndex: 10
      }}>
        {['/', '/raid', '/shop', '/rating', '/inventory'].map(path => (
          <a key={path} href={path} style={{ color: 'white', textDecoration: 'none', fontWeight: 600 }}>
            {path === '/' ? '🏠' : path === '/raid' ? '⚔️' : path === '/shop' ? '🛒' : path === '/rating' ? '🏆' : '🎒'}
          </a>
        ))}
      </nav>
    </GameProvider>
  );
};

const App: React.FC = () => (
  <WebAppProvider>
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  </WebAppProvider>
);

export default App;