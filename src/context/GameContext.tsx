import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { doc, onSnapshot, setDoc, updateDoc, getDoc, increment } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '../firebase';
import { UserData } from '../types';
import { useInitData } from '@telegram-apps/sdk-react';
import { getAuth, signInAnonymously } from 'firebase/auth';

interface GameContextType {
  user: UserData | null;
  loading: boolean;
  tap: () => Promise<void>;
  upgradeBuilding: (buildingId: string) => Promise<void>;
  executeRaid: (defenderId: number, units: Units) => Promise<{ result: 'success' | 'fail'; lootCoins: number }>;
  buyItem: (itemId: string, cost: number, currency: 'coins' | 'stars') => Promise<void>;
}

const GameContext = createContext<GameContextType>({} as GameContextType);
export const useGame = () => useContext(GameContext);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initData = useInitData();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const userId = initData?.user?.id?.toString() || null;

  useEffect(() => {
    if (!userId) {
        const auth = getAuth();
    signInAnonymously(auth).then(() => {
    // UID теперь совпадает с auth.currentUser.uid, используем его как ID документа
    // Но тогда telegramId будет полем. В нашем текущем коде мы использовали userId = initData.user.id.toString().
    // Нужно переделать: документ называть по auth.uid, а telegramId хранить внутри.
    // Чтобы не усложнять, для демо оставим как есть, но укажем, что для продакшена нужно связать.
    });
      setLoading(false);
      return;
    }
    
    const userRef = doc(db, 'users', userId);
    const unsubscribe = onSnapshot(userRef, (snap) => {
      if (snap.exists()) {
        setUser(snap.data() as UserData);
      } else {
        const newUser: UserData = {
          telegramId: initData!.user!.id,
          username: initData!.user!.username || 'Farmer',
          coins: 100,
          energy: 50,
          energyLastUpdate: Date.now(),
          buildings: {
            coop: { id: 'coop', level: 1 },
            barn: { id: 'barn', level: 1 },
            mill: { id: 'mill', level: 1 },
          },
          units: { chickens: 0, dogs: 0 },
          reputation: 0,
          defenseLevel: 1,
          lastRaidTime: 0,
        };
        setDoc(userRef, newUser);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, [userId, initData]);

  const tap = useCallback(async () => {
    if (!user || !userId || user.energy <= 0) return;
    const calcEnergy = httpsCallable(functions, 'calculateEnergy');
    const res = await calcEnergy();
    const currentEnergy = (res.data as any).energy;
    if (currentEnergy <= 0) return;

    const userRef = doc(db, 'users', userId);
    const coinsEarned = 1 + (user.buildings.coop.level - 1) * 0.5;
    await updateDoc(userRef, {
      coins: increment(coinsEarned),
      energy: increment(-1),
      energyLastUpdate: Date.now(),
    });
  }, [user, userId]);

  const upgradeBuilding = useCallback(async (buildingId: string) => {
    if (!user || !userId) return;
    const building = user.buildings[buildingId];
    if (!building) return;
    const cost = building.level * 10;
    if (user.coins < cost) return;

    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      coins: increment(-cost),
      [`buildings.${buildingId}.level`]: increment(1),
    });
  }, [user, userId]);

  const executeRaid = useCallback(async (defenderId: number, units: Units) => {
    const raidFunc = httpsCallable(functions, 'executeRaid');
    const res = await raidFunc({ defenderId: String(defenderId), units });
    return res.data as { result: 'success' | 'fail'; lootCoins: number };
  }, []);

  const buyItem = useCallback(async (itemId: string, cost: number, currency: 'coins' | 'stars') => {
    if (!user || !userId) return;
    if (currency === 'coins') {
      if (user.coins < cost) return;
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, { coins: increment(-cost) });
      // Здесь можно выдавать предмет, например юнитов
      if (itemId === 'chickens_1') await updateDoc(userRef, { 'units.chickens': increment(1) });
      if (itemId === 'dogs_1') await updateDoc(userRef, { 'units.dogs': increment(1) });
      if (itemId === 'defense') await updateDoc(userRef, { defenseLevel: increment(1) });
    } else {
      // Telegram Stars – вызываем WebApp.openInvoice
      // (упрощено, нужна серверная валидация)
    }
  }, [user, userId]);

  return (
    <GameContext.Provider value={{ user, loading, tap, upgradeBuilding, executeRaid, buyItem }}>
      {children}
    </GameContext.Provider>
  );
};