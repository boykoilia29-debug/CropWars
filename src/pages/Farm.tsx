import { useGame } from '../context/GameContext';
import { EnergyBar } from '../components/EnergyBar';
import { FloatingCrystals } from '../components/FloatingCrystals';
import { CoinIcon, EnergyIcon, CoopIcon } from '../assets/Icons';
import { useWebApp } from '@telegram-apps/sdk-react';

const Farm: React.FC = () => {
  const { user, tap, upgradeBuilding } = useGame();
  const webApp = useWebApp();

  if (!user) return <div style={{ color: 'white' }}>Загрузка...</div>;

  const handleTap = () => {
    tap();
    webApp?.HapticFeedback?.impactOccurred?.('light');
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, padding: 16 }}>
      <FloatingCrystals />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CoinIcon />
          <span style={{ fontWeight: 600, fontSize: 20 }}>{user.coins.toFixed(1)}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <EnergyIcon />
          <span style={{ fontWeight: 600, fontSize: 16 }}>{user.energy}/{100}</span>
        </div>
      </div>

      <EnergyBar current={user.energy} max={100} />

      <button
        onClick={handleTap}
        style={{
          display: 'block',
          margin: '40px auto',
          background: 'linear-gradient(135deg, #4CAF50, #2E7D32)',
          border: 'none',
          borderRadius: 60,
          padding: '18px 48px',
          fontSize: 20,
          fontWeight: 700,
          color: 'white',
          boxShadow: '0 8px 20px rgba(76,175,80,0.4)',
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
        onTouchStart={(e) => {
          e.currentTarget.style.transform = 'scale(0.94)';
          e.currentTarget.style.boxShadow = '0 4px 10px rgba(76,175,80,0.6)';
        }}
        onTouchEnd={(e) => {
          e.currentTarget.style.transform = '';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(76,175,80,0.4)';
        }}
      >
        🐔 ТАП!
      </button>

      <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 16 }}>Постройки</h2>
      {Object.values(user.buildings).map((b) => (
        <div key={b.id} style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 20,
          padding: '12px 20px',
          marginBottom: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <CoopIcon />
            <div>
              <div style={{ fontWeight: 600 }}>{b.id === 'coop' ? 'Курятник' : b.id === 'barn' ? 'Амбар' : 'Мельница'}</div>
              <div style={{ fontSize: 14, opacity: 0.7 }}>Ур. {b.level}</div>
            </div>
          </div>
          <button
            onClick={() => upgradeBuilding(b.id)}
            disabled={user.coins < b.level * 10}
            style={{
              background: user.coins >= b.level * 10 ? 'linear-gradient(135deg, #FFD700, #FF8C00)' : '#555',
              border: 'none',
              borderRadius: 20,
              padding: '8px 20px',
              fontWeight: 600,
              color: user.coins >= b.level * 10 ? '#000' : '#aaa',
              cursor: user.coins >= b.level * 10 ? 'pointer' : 'not-allowed'
            }}
          >
            {b.level * 10} 💰
          </button>
        </div>
      ))}
    </div>
  );
};

export default Farm;