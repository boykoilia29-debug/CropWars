import { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { UserData } from '../types';

const Rating: React.FC = () => {
  const [players, setPlayers] = useState<UserData[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const q = query(collection(db, 'users'), orderBy('reputation', 'desc'), limit(100));
      const snapshot = await getDocs(q);
      const list: UserData[] = [];
      snapshot.forEach(doc => list.push(doc.data() as UserData));
      setPlayers(list);
    };
    fetch();
  }, []);

  return (
    <div style={{ padding: 16, color: 'white' }}>
      <h2 style={{ fontWeight: 900, marginBottom: 20 }}>🏆 Рейтинг</h2>
      {players.map((p, i) => (
        <div key={p.telegramId} style={{
          background: i < 3 ? 'rgba(255,215,0,0.15)' : 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(12px)',
          borderRadius: 12,
          padding: '12px 18px',
          marginBottom: 6,
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <span>{i+1}. {p.username}</span>
          <span>Репутация: {p.reputation}</span>
        </div>
      ))}
    </div>
  );
};

export default Rating;