import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();
const db = admin.firestore();

interface Units {
  chickens: number;
  dogs: number;
}

exports.calculateEnergy = functions.https.onCall(async (data, context) => {
  const uid = context.auth?.uid;
  if (!uid) throw new functions.https.HttpsError('unauthenticated', 'Not logged in');
  
  const userRef = db.collection('users').doc(uid);
  const doc = await userRef.get();
  if (!doc.exists) throw new functions.https.HttpsError('not-found', 'User not found');
  
  const user = doc.data()!;
  const now = Date.now();
  const elapsed = now - user.energyLastUpdate;
  const restored = Math.floor(elapsed / 60000); // 1 энергия в 60 сек
  const newEnergy = Math.min(user.energy + restored, 100);
  
  await userRef.update({
    energy: newEnergy,
    energyLastUpdate: now
  });
  
  return { energy: newEnergy };
});

exports.executeRaid = functions.https.onCall(async (data, context) => {
  const attackerId = context.auth?.uid;
  if (!attackerId) throw new functions.https.HttpsError('unauthenticated', 'Not logged in');
  
  const { defenderId, units } = data as { defenderId: string; units: Units };
  if (!defenderId || !units) throw new functions.https.HttpsError('invalid-argument', 'Missing params');
  
  const attackerRef = db.collection('users').doc(attackerId);
  const defenderRef = db.collection('users').doc(defenderId);
  
  const [attackerDoc, defenderDoc] = await Promise.all([attackerRef.get(), defenderRef.get()]);
  if (!attackerDoc.exists || !defenderDoc.exists) {
    throw new functions.https.HttpsError('not-found', 'User not found');
  }
  
  const attacker = attackerDoc.data()!;
  const defender = defenderDoc.data()!;
  
  const attackPower = units.chickens * 2 + units.dogs * 5;
  const defensePower = defender.defenseLevel * 3;
  
  let result: 'success' | 'fail';
  let lootCoins = 0;
  
  if (attackPower > defensePower) {
    result = 'success';
    lootCoins = Math.floor(defender.coins * 0.1);
    await attackerRef.update({ coins: admin.firestore.FieldValue.increment(lootCoins) });
    await defenderRef.update({ coins: admin.firestore.FieldValue.increment(-lootCoins) });
  } else {
    result = 'fail';
  }
  
  // запись рейда
  await db.collection('raids').add({
    attackerId: Number(attackerId),
    defenderId: Number(defenderId),
    attackerUnits: units,
    result,
    lootCoins,
    timestamp: Date.now()
  });
  
  // изменение репутации
  if (result === 'success') {
    await attackerRef.update({ reputation: admin.firestore.FieldValue.increment(1) });
    await defenderRef.update({ reputation: admin.firestore.FieldValue.increment(-1) });
  }
  
  return { result, lootCoins };
});