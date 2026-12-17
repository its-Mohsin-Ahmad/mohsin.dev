import { doc, onSnapshot, serverTimestamp, setDoc, type Unsubscribe } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import type { PortfolioProfile } from '../types/portfolio';
import { contactInfo } from '../data/navigation';

const PROFILE_DOC = doc(db, 'profile', 'main');

export const DEFAULT_PROFILE: PortfolioProfile = {
  fullName: contactInfo.name,
  professionalTitle: contactInfo.role,
  shortBio: contactInfo.tagline,
  aboutBio: contactInfo.aboutBio,
  avatarUrl: `${import.meta.env.BASE_URL}assets/anime/home.png`,
  email: contactInfo.email.address,
  phone: contactInfo.whatsapp.intl,
  whatsappUrl: contactInfo.whatsapp.url,
  githubUrl: contactInfo.github,
  linkedinUrl: contactInfo.linkedin,
  facebookUrl: contactInfo.facebook,
  cvUrl: contactInfo.cvUrl,
  institution: contactInfo.institution,
  cgpa: contactInfo.cgpa,
  session: contactInfo.session,
  semester: contactInfo.semester,
  availableForHire: contactInfo.availableForHire,
};

export function subscribeProfile(
  onData: (profile: PortfolioProfile) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    PROFILE_DOC,
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(DEFAULT_PROFILE);
        return;
      }
      const d = snapshot.data();
      onData({
        fullName: String(d.fullName ?? DEFAULT_PROFILE.fullName),
        professionalTitle: String(d.professionalTitle ?? DEFAULT_PROFILE.professionalTitle),
        shortBio: String(d.shortBio ?? DEFAULT_PROFILE.shortBio),
        aboutBio: String(d.aboutBio ?? DEFAULT_PROFILE.aboutBio),
        avatarUrl: String(d.avatarUrl ?? DEFAULT_PROFILE.avatarUrl),
        email: String(d.email ?? DEFAULT_PROFILE.email),
        phone: String(d.phone ?? DEFAULT_PROFILE.phone),
        whatsappUrl: String(d.whatsappUrl ?? DEFAULT_PROFILE.whatsappUrl),
        githubUrl: String(d.githubUrl ?? DEFAULT_PROFILE.githubUrl),
        linkedinUrl: String(d.linkedinUrl ?? DEFAULT_PROFILE.linkedinUrl),
        facebookUrl: String(d.facebookUrl ?? DEFAULT_PROFILE.facebookUrl),
        cvUrl: String(d.cvUrl ?? DEFAULT_PROFILE.cvUrl),
        institution: String(d.institution ?? DEFAULT_PROFILE.institution),
        cgpa: String(d.cgpa ?? DEFAULT_PROFILE.cgpa),
        session: String(d.session ?? DEFAULT_PROFILE.session),
        semester: String(d.semester ?? DEFAULT_PROFILE.semester),
        availableForHire: d.availableForHire !== false,
        updatedAt: d.updatedAt ?? null,
      });
    },
    (err) => onError?.(err)
  );
}

export async function saveProfile(data: Partial<PortfolioProfile>): Promise<void> {
  await setDoc(
    PROFILE_DOC,
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function uploadProfileAvatar(file: File): Promise<string> {
  const allowed = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
  if (!allowed.includes(file.type)) {
    throw new Error('Avatar must be PNG, JPG, or WEBP.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Avatar image must be 5 MB or less.');
  }
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const storageRef = ref(storage, `profile/avatar/${safeName}`);
  await uploadBytes(storageRef, file, { contentType: file.type });
  return getDownloadURL(storageRef);
}

export async function uploadProfileCv(file: File): Promise<string> {
  if (file.type !== 'application/pdf') {
    throw new Error('CV / Resume must be a PDF file.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('CV PDF must be 10 MB or less.');
  }
  const safeName = `${Date.now()}-Mohsin-Ahmad-CV.pdf`;
  const storageRef = ref(storage, `profile/cv/${safeName}`);
  await uploadBytes(storageRef, file, { contentType: 'application/pdf' });
  return getDownloadURL(storageRef);
}
