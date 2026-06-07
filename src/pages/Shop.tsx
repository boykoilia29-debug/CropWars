import { useGame } from '../context/GameContext';
import { useWebApp } from '@telegram-apps/sdk-react';

const items = [
  { id: 'chickens_1', name: '🐔 Петух', cost: 50, currency: 'coins' as const },
  { id: 'dogs_1', name: '🐶 Собака', cost: 100, currency: 'coins' as const },
  { id: 'defense', name: '🛡 Усиление защиты', cost: 200, currency: 'coins' as const },
  { id: 'energy_pack', name: '⚡ Бустер энергии', cost: 1, currency: 'stars' as const },
];

const Shop: React.FC = () => {
  const { user, buyItem } = useGame();
  const webApp = useWebApp();

  const handleBuy = (item: typeof items[0]) => {
    if (item.currency === 'coins') {
      buyItem(item.id, item.cost, 'coins');
    } else {
      // Здесь упрощённая покупка за Stars
      webApp?.openInvoice?.(`https://t.me/${webApp.botUsername}?start=stars_${item.id}`);
    }
  };

  if (!user) return null;

  return (
    <div style={{ padding: 16, color: 'white' }}>
      <h2 style={{ fontWeight: 900, marginBottom: 20 }}>Магазин</h2>
      {items.map(item => (
        <div key={item.id} style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(12px)',
          borderRadius: 16,
          padding: 16,
          marginBottom: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>{item.name} — {item.cost} {item.currency}</span>
          <button
            onClick={() => handleBuy(item)}
            disabled={item.currency === 'coins' && user.coins < item.cost}
            style={{
              background: item.currency === 'stars' ? 'linear-gradient(135deg, #FFD700, #FF8C00)' : '#4CAF50',
              border: 'none',
              borderRadius: 20,
              padding: '8px 20px',
              fontWeight: 600,
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Купить
          </button>
        </div>
      ))}
    </div>
  );
};

export default Shop;