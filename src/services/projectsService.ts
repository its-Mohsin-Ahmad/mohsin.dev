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
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import type { PortfolioProject } from '../types/portfolio';
import { projectsData } from '../data/projects';

const COLLECTION_NAME = 'projects';
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif', 'image/svg+xml'];

function mapProjectDoc(id: string, data: Record<string, unknown>, fallbackOrder: number): PortfolioProject {
  const order = typeof data.order === 'number' ? data.order : fallbackOrder;
  return {
    id,
    number: String(data.number ?? String(order).padStart(2, '0')),
    title: String(data.title ?? ''),
    subtitle: String(data.subtitle ?? ''),
    category: String(data.category ?? 'WEB APP'),
    description: String(data.description ?? ''),
    liveUrl: String(data.liveUrl ?? ''),
    githubUrl: data.githubUrl ? String(data.githubUrl) : '',
    image: String(data.image ?? ''),
    galleryImages: Array.isArray(data.galleryImages) ? data.galleryImages.map(String) : [],
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    published: data.published !== false,
    order,
    createdAt: (data.createdAt as PortfolioProject['createdAt']) ?? null,
    updatedAt: (data.updatedAt as PortfolioProject['updatedAt']) ?? null,
  };
}

export function subscribePublishedProjects(
  onData: (projects: PortfolioProject[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, COLLECTION_NAME), where('published', '==', true));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d, idx) => mapProjectDoc(d.id, d.data(), idx + 1))
        .sort((a, b) => a.order - b.order);
      onData(items);
    },
    (err) => onError?.(err)
  );
}

export function subscribeAllProjects(
  onData: (projects: PortfolioProject[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COLLECTION_NAME),
    (snapshot) => {
      const items = snapshot.docs
        .map((d, idx) => mapProjectDoc(d.id, d.data(), idx + 1))
        .sort((a, b) => a.order - b.order);
      onData(items);
    },
    (err) => onError?.(err)
  );
}

export type ProjectInput = Omit<PortfolioProject, 'id' | 'createdAt' | 'updatedAt'>;

export async function createProject(data: ProjectInput): Promise<string> {
  const newRef = doc(collection(db, COLLECTION_NAME));
  await setDoc(newRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return newRef.id;
}

export async function updateProject(id: string, data: Partial<ProjectInput>): Promise<void> {
  await setDoc(
    doc(db, COLLECTION_NAME, id),
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function deleteProject(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION_NAME, id));
}

export async function uploadProjectImage(file: File, folder = 'thumbnails'): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Invalid image format. Allowed: PNG, JPG, WEBP, GIF, SVG.');
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Image size must be 5 MB or less.');
  }

  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const storageRef = ref(storage, `projects/${folder}/${safeName}`);
  await uploadBytes(storageRef, file, { contentType: file.type });
  return getDownloadURL(storageRef);
}

export async function seedDefaultProjects(): Promise<number> {
  const batch = writeBatch(db);
  projectsData.forEach((p, index) => {
    const refDoc = doc(db, COLLECTION_NAME, p.id);
    batch.set(refDoc, {
      number: p.number,
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      description: p.description,
      liveUrl: p.liveUrl,
      githubUrl: '',
      image: p.image,
      galleryImages: [],
      tags: p.tags,
      featured: Boolean(p.featured),
      published: true,
      order: index + 1,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });
  await batch.commit();
  return projectsData.length;
}
