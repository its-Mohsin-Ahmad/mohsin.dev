import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import type { ContactMessage } from '../types/portfolio';

const COLLECTION_NAME = 'contactMessages';

export interface SubmitContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  projectType?: string;
  budget?: string;
}

export async function submitContactMessage(payload: SubmitContactPayload): Promise<string> {
  const newRef = doc(collection(db, COLLECTION_NAME));
  await setDoc(newRef, {
    id: newRef.id,
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    ...(payload.projectType ? { projectType: payload.projectType.trim() } : {}),
    ...(payload.budget ? { budget: payload.budget.trim() } : {}),
    createdAt: serverTimestamp(),
    isRead: false,
    status: 'unread',
  });
  return newRef.id;
}

export function subscribeContactMessages(
  onData: (messages: ContactMessage[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ContactMessage[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          subject: String(data.subject ?? ''),
          message: String(data.message ?? ''),
          projectType: data.projectType ? String(data.projectType) : undefined,
          budget: data.budget ? String(data.budget) : undefined,
          createdAt: data.createdAt ?? null,
          isRead: Boolean(data.isRead),
          status: data.isRead ? 'read' : 'unread',
        };
      });
      onData(items);
    },
    (err) => {
      onError?.(err);
    }
  );
}

export async function markMessageReadStatus(id: string, isRead: boolean): Promise<void> {
  await updateDoc(doc(db, COLLECTION_NAME, id), {
    isRead,
    status: isRead ? 'read' : 'unread',
  });
}

export async function deleteContactMessage(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION_NAME, id));
}
