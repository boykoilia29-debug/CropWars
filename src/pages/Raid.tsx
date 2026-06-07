import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { UserData } from '../types';
import { SwordIcon } from '../assets/Icons';

const Raid: React.FC = () => {
  const { user, executeRaid } = useGame();
  const [enemies, setEnemies] = useState<UserData[]>([]);
  const [selectedEnemy, setSelectedEnemy] = useState<UserData | null>(null);
  const [chickens, setChickens] = useState(0);
  const [dogs, setDogs] = useState(0);

  useEffect(() => {
    const fetchEnemies = async () => {
      if (!user) return;
      const q = query(collection(db, 'users'), where('telegramId', '!=', user.telegramId), limit(10));
      const snapshot = await getDocs(q);
      const list: UserData[] = [];
      snapshot.forEach(doc => list.push(doc.data() as UserData));
      setEnemies(list);
    };
    fetchEnemies();
  }, [user]);

  const handleRaid = async () => {
    if (!selectedEnemy) return;
    const result = await executeRaid(selectedEnemy.telegramId, { chickens, dogs });
    alert(result.result === 'success' ? `Победа! Вы украли ${result.lootCoins} монет.` : 'Поражение...');
  };

  return (
    <div style={{ padding: 16, color: 'white' }}>
      <h2 style={{ fontWeight: 900, marginBottom: 20 }}>⚔️ Рейды</h2>
      <div style={{ marginBottom: 20 }}>
        <h3>Ваша армия:</h3>
        <div>Петухи: {user?.units.chickens} | Собаки: {user?.units.dogs}</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
          <label>Куриц: <input type="number" min={0} max={user?.units.chickens} value={chickens} onChange={e => setChickens(+e.target.value)} style={{ width: 60 }} /></label>
          <label>Собак: <input type="number" min={0} max={user?.units.dogs} value={dogs} onChange={e => setDogs(+e.target.value)} style={{ width: 60 }} /></label>
        </div>
      </div>

      <h3>Соперники:</h3>
      {enemies.map(e => (
        <div
          key={e.telegramId}
          onClick={() => setSelectedEnemy(e)}
          style={{
            background: selectedEnemy?.telegramId === e.telegramId ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(12px)',
            borderRadius: 16,
            padding: '12px 18px',
            marginBottom: 8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            border: selectedEnemy?.telegramId === e.telegramId ? '2px solid gold' : '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <span>{e.username} (Ур. защиты {e.defenseLevel})</span>
          <span>🍖 {e.coins.toFixed(0)}</span>
        </div>
      ))}
      <button
        onClick={handleRaid}
        disabled={!selectedEnemy || chickens + dogs === 0}
        style={{
          marginTop: 20,
          width: '100%',
          padding: 16,
          background: disabled => disabled ? '#555' : 'linear-gradient(135deg, #FF5252, #B71C1C)',
          border: 'none',
          borderRadius: 30,
          fontWeight: 700,
          fontSize: 18,
          color: 'white',
          cursor: selectedEnemy && chickens + dogs > 0 ? 'pointer' : 'not-allowed'
        }}
      >
        <SwordIcon /> Атаковать!
      </button>
    </div>
  );
};

export default Raid;