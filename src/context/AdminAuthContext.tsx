import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

interface AdminAuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  authError: string | null;
  clearError: () => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType>({
  user: null,
  isAdmin: false,
  loading: true,
  authError: null,
  clearError: () => {},
  login: async () => {},
  logout: async () => {},
  resetPassword: async () => {},
});

export const useAdminAuth = () => useContext(AdminAuthContext);

const ADMIN_ALLOWLIST_EMAILS = [
  'mohsinahmaddeveloper@gmail.com',
  'mohsinahamaddeveloper@gmail.com',
];

async function verifyAdminPrivilege(firebaseUser: User): Promise<boolean> {
  try {
    const userEmail = firebaseUser.email?.toLowerCase().trim() ?? '';
    if (!ADMIN_ALLOWLIST_EMAILS.includes(userEmail)) {
      return false;
    }

    const tokenResult = await firebaseUser.getIdTokenResult();
    if (tokenResult.claims?.admin === true) {
      return true;
    }

    try {
      const userDocSnap = await getDoc(doc(db, 'users', firebaseUser.uid));
      if (userDocSnap.exists()) {
        const data = userDocSnap.data();
        if (data?.role === 'admin' && data?.active === false) {
          return false;
        }
      }
    } catch {
      // Allow allowlisted Firebase Auth email when Firestore users doc is not yet created
    }

    return true;
  } catch {
    return false;
  }
}

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      const authorized = await verifyAdminPrivilege(firebaseUser);
      if (!authorized) {
        await signOut(auth);
        setUser(null);
        setIsAdmin(false);
        setAuthError('Unauthorized account: admin privileges are required.');
        setLoading(false);
        return;
      }

      setUser(firebaseUser);
      setIsAdmin(true);
      setAuthError(null);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setAuthError(null);
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      const authorized = await verifyAdminPrivilege(cred.user);
      if (!authorized) {
        await signOut(auth);
        const msg = 'Access denied: this account is not on the administrator allowlist.';
        setAuthError(msg);
        throw new Error(msg);
      }
      setUser(cred.user);
      setIsAdmin(true);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Authentication failed. Check your email and password.';
      setAuthError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setUser(null);
    setIsAdmin(false);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    setAuthError(null);
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const clearError = useCallback(() => setAuthError(null), []);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        authError,
        clearError,
        login,
        logout,
        resetPassword,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};
