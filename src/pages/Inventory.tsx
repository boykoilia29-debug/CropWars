import { useGame } from '../context/GameContext';

const Inventory: React.FC = () => {
  const { user } = useGame();
  if (!user) return null;

  return (
    <div style={{ padding: 16, color: 'white' }}>
      <h2 style={{ fontWeight: 900, marginBottom: 20 }}>🎒 Инвентарь</h2>
      <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 16, marginBottom: 10 }}>
        <h3>Юниты</h3>
        <p>🐔 Петухи: {user.units.chickens}</p>
        <p>🐶 Собаки: {user.units.dogs}</p>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 16 }}>
        <h3>Реферальный бонус</h3>
        <p>Вы пригласили друзей: пока 0</p>
        <button
          onClick={() => {
            // реферальная ссылка: t.me/your_bot?startapp=ref{userId}
            const refLink = `https://t.me/share/url?url=https://t.me/YOUR_BOT?startapp=ref${user.telegramId}&text=Приходи на мою ферму!`;
            window.open(refLink, '_blank');
          }}
          style={{ background: '#4CAF50', border: 'none', borderRadius: 20, padding: '10px 24px', fontWeight: 600, color: 'white', cursor: 'pointer' }}
        >
          Пригласить друга
        </button>
      </div>
    </div>
  );
};

export default Inventory;