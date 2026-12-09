import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  signOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  addDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  onSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import {
  OperationType,
  type FirestoreErrorInfo,
  type UserAccountDoc,
  type ActivityRecord,
  type Language,
} from './types';

const app = initializeApp(firebaseConfig);
const databaseId =
  (firebaseConfig as Record<string, string>).firestoreDatabaseId ||
  'ai-studio-3f879316-ffdb-4ca8-a73f-02065b21cdc0';

export const db = getFirestore(app, databaseId);
export const auth = getAuth(app);

// Google Auth Provider configured with Gmail send scope (per workspace-integration skill)
const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('https://www.googleapis.com/auth/gmail.send');

// In-memory access token cache (never localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function initAuth(
  onUserChanged: (user: User | null, accessToken: string | null) => void
): Unsubscribe {
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      onUserChanged(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onUserChanged(null, null);
    }
  });
}

export async function googleSignIn(): Promise<{ user: User; accessToken: string | null }> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, googleProvider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    cachedAccessToken = credential?.accessToken ?? null;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export function getAccessToken(): string | null {
  return cachedAccessToken;
}

export async function registerWithEmail(params: {
  fullName: string;
  username: string;
  email: string;
  password: string;
  preferredLanguage: Language;
}): Promise<User> {
  const cred = await createUserWithEmailAndPassword(auth, params.email, params.password);
  await updateProfile(cred.user, { displayName: params.fullName });
  try {
    await sendEmailVerification(cred.user);
  } catch {
    // Verification email send may be rate-limited; user can resend from Account page
  }
  return cred.user;
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

export async function resendVerification(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
  cachedAccessToken = null;
}

export function sanitizeUsername(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-zA-Z0-9_.-]/g, '');
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 40);
  }
  return `mango_${Math.floor(1000 + Math.random() * 9000)}`;
}

export async function ensureUserDocument(
  user: User,
  defaults: { fullName?: string; username?: string; preferredLanguage: Language }
): Promise<UserAccountDoc | null> {
  if (!user.emailVerified) {
    return null;
  }
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserAccountDoc;
    }

    const fullName = (defaults.fullName || user.displayName || user.email?.split('@')[0] || 'Mango Learner')
      .trim()
      .slice(0, 120);
    const username = sanitizeUsername(
      defaults.username || user.displayName || user.email?.split('@')[0] || 'mango_user'
    );
    const email = (user.email || 'user@mangoworld.app').slice(0, 160);
    const photoDataUrl = (user.photoURL || '').slice(0, 250000);

    const payload: UserAccountDoc = {
      uid: user.uid,
      fullName,
      username,
      email,
      photoDataUrl,
      preferredLanguage: defaults.preferredLanguage,
      points: 0,
      correctAnswers: 0,
      completedGamesCount: 0,
      completedQuizzesCount: 0,
      discoveredVarieties: [],
      completedActivityKeys: [],
      unlockedBadges: [],
      certificateUnlocked: false,
      certificateDate: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, payload);
    const createdSnap = await getDoc(ref);
    return (createdSnap.data() as UserAccountDoc) ?? payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeToUserAccount(
  userId: string,
  onData: (account: UserAccountDoc | null) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const path = `users/${userId}`;
  return onSnapshot(
    doc(db, 'users', userId),
    (snap) => {
      onData(snap.exists() ? (snap.data() as UserAccountDoc) : null);
    },
    (error) => {
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeToUserActivities(
  userId: string,
  onData: (items: ActivityRecord[]) => void
): Unsubscribe {
  const path = 'activities';
  const q = query(
    collection(db, 'activities'),
    where('userId', '==', userId),
    orderBy('completionDate', 'desc'),
    limit(20)
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as ActivityRecord) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function updateUserProfile(
  userId: string,
  updates: {
    fullName: string;
    username: string;
    photoDataUrl: string;
    preferredLanguage: Language;
  }
): Promise<void> {
  const path = `users/${userId}`;
  try {
    await updateDoc(doc(db, 'users', userId), {
      fullName: updates.fullName.trim().slice(0, 120),
      username: sanitizeUsername(updates.username),
      photoDataUrl: updates.photoDataUrl.slice(0, 250000),
      preferredLanguage: updates.preferredLanguage,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateVarietyDiscovery(
  userId: string,
  discoveredVarieties: string[],
  unlockedBadges: string[]
): Promise<void> {
  const path = `users/${userId}`;
  try {
    await updateDoc(doc(db, 'users', userId), {
      discoveredVarieties: discoveredVarieties.slice(0, 20),
      unlockedBadges: unlockedBadges.slice(0, 10),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveGamificationProgress(
  userId: string,
  progress: {
    points: number;
    correctAnswers: number;
    completedGamesCount: number;
    completedQuizzesCount: number;
    completedActivityKeys: string[];
    unlockedBadges: string[];
    certificateUnlocked: boolean;
    certificateDate: string;
  },
  activity: Omit<ActivityRecord, 'id' | 'completionDate'>
): Promise<void> {
  const userPath = `users/${userId}`;
  try {
    await updateDoc(doc(db, 'users', userId), {
      points: progress.points,
      correctAnswers: progress.correctAnswers,
      completedGamesCount: progress.completedGamesCount,
      completedQuizzesCount: progress.completedQuizzesCount,
      completedActivityKeys: progress.completedActivityKeys.slice(0, 100),
      unlockedBadges: progress.unlockedBadges.slice(0, 10),
      certificateUnlocked: progress.certificateUnlocked,
      certificateDate: progress.certificateDate.slice(0, 40),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }

  const activityPath = 'activities';
  try {
    await addDoc(collection(db, 'activities'), {
      ...activity,
      completionDate: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, activityPath);
  }
}
