import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import type { PortfolioSkill, SkillCategory } from '../types/portfolio';
import { skillsData } from '../data/skills';

const COLLECTION_NAME = 'skills';

function mapSkillDoc(id: string, data: Record<string, unknown>, fallbackOrder: number): PortfolioSkill {
  const order = typeof data.order === 'number' ? data.order : fallbackOrder;
  return {
    id,
    number: String(data.number ?? String(order).padStart(2, '0')),
    name: String(data.name ?? ''),
    description: String(data.description ?? ''),
    category: (data.category as SkillCategory) || 'frontend',
    iconColor: String(data.iconColor ?? '#F97316'),
    badge: String(data.badge ?? 'TECH'),
    progress: typeof data.progress === 'number' ? data.progress : 80,
    order,
    enabled: data.enabled !== false,
    iconUrl: data.iconUrl ? String(data.iconUrl) : undefined,
  };
}

export function subscribeEnabledSkills(
  onData: (skills: PortfolioSkill[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, COLLECTION_NAME), where('enabled', '==', true));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d, idx) => mapSkillDoc(d.id, d.data(), idx + 1))
        .sort((a, b) => a.order - b.order);
      onData(items);
    },
    (err) => onError?.(err)
  );
}

export function subscribeAllSkills(
  onData: (skills: PortfolioSkill[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COLLECTION_NAME),
    (snapshot) => {
      const items = snapshot.docs
        .map((d, idx) => mapSkillDoc(d.id, d.data(), idx + 1))
        .sort((a, b) => a.order - b.order);
      onData(items);
    },
    (err) => onError?.(err)
  );
}

export type SkillInput = Omit<PortfolioSkill, 'id'>;

export async function createSkill(data: SkillInput): Promise<string> {
  const newRef = doc(collection(db, COLLECTION_NAME));
  await setDoc(newRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return newRef.id;
}

export async function updateSkill(id: string, data: Partial<SkillInput>): Promise<void> {
  await setDoc(
    doc(db, COLLECTION_NAME, id),
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function deleteSkill(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION_NAME, id));
}

export async function seedDefaultSkills(): Promise<number> {
  const batch = writeBatch(db);
  skillsData.forEach((s, index) => {
    const refDoc = doc(db, COLLECTION_NAME, s.id);
    batch.set(refDoc, {
      number: s.number,
      name: s.name,
      description: s.description,
      category: s.category,
      iconColor: s.iconColor,
      badge: s.badge,
      progress: s.progress,
      order: index + 1,
      enabled: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });
  await batch.commit();
  return skillsData.length;
}
