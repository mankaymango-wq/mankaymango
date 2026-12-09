import React, { useState, useEffect } from 'react';
import { type User } from 'firebase/auth';
import { Award, Camera, CheckCircle2, AlertCircle, LogOut, MailCheck, RefreshCw } from 'lucide-react';
import { type Language, type PageId, type UserAccountDoc, type ActivityRecord } from '../types';
import { UI_TEXT } from '../data/translations';
import {
  googleSignIn,
  registerWithEmail,
  loginWithEmail,
  resetPassword,
  resendVerification,
  logoutUser,
  updateUserProfile,
  ensureUserDocument,
} from '../firebase';
import { computeLevel } from './RewardsPage';

interface AccountPageProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  firebaseUser: User | null;
  account: UserAccountDoc | null;
  activities: ActivityRecord[];
  onNavigate: (page: PageId) => void;
}

export function AccountPage({
  language,
  onChangeLanguage,
  firebaseUser,
  account,
  activities,
  onNavigate,
}: AccountPageProps) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  const [authTab, setAuthTab] = useState<'login' | 'register' | 'reset'>('login');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Edit Profile state
  const [editFullName, setEditFullName] = useState('');
  const [editUsername, setEditUsername] = useState('');
  const [editPhoto, setEditPhoto] = useState('');
  const [editLang, setEditLang] = useState<Language>(language);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (account) {
      setEditFullName(account.fullName);
      setEditUsername(account.username);
      setEditPhoto(account.photoDataUrl);
      setEditLang(account.preferredLanguage);
    }
  }, [account]);

  const mapAuthError = (err: unknown): string => {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('auth/operation-not-allowed')) {
      return isAr
        ? 'تسجيل الدخول بالبريد الإلكتروني وكلمة المرور غير مفعّل حاليًا في مشروع Firebase. يرجى تفعيله من لوحة Firebase Console أو استخدام تسجيل الدخول عبر Google.'
        : 'Email/Password sign-in is not yet enabled in the Firebase Console for this project. Enable Email/Password under Authentication > Sign-in method, or use Google Sign-In.';
    }
    if (msg.includes('auth/email-already-in-use')) {
      return isAr ? 'هذا البريد الإلكتروني مسجل بالفعل.' : 'This email address is already registered.';
    }
    if (msg.includes('auth/invalid-credential') || msg.includes('auth/wrong-password') || msg.includes('auth/user-not-found')) {
      return isAr ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' : 'Invalid email address or password.';
    }
    if (msg.includes('auth/weak-password')) {
      return isAr ? 'كلمة المرور ضعيفة (يجب أن تكون 6 أحرف على الأقل).' : 'Password must be at least 6 characters.';
    }
    return msg;
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthSuccess(null);
    setAuthLoading(true);
    try {
      const { user } = await googleSignIn();
      await ensureUserDocument(user, { preferredLanguage: language });
      setAuthSuccess(isAr ? 'تم تسجيل الدخول بحساب Google بنجاح.' : 'Signed in with Google successfully.');
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);

    if (!fullName.trim() || fullName.trim().length > 120) {
      setAuthError(isAr ? 'يرجى إدخال الاسم الكامل (1–120 حرفًا).' : 'Please enter a valid full name.');
      return;
    }
    if (!/^[a-zA-Z0-9_.-]{2,40}$/.test(username.trim())) {
      setAuthError(
        isAr
          ? 'اسم المستخدم يجب أن يكون 2–40 حرفًا (أحرف إنجليزية وأرقام و _ . - فقط).'
          : 'Username must be 2–40 characters using letters, numbers, _, ., or -.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAuthError(isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setAuthError(isAr ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.' : 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError(isAr ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      return;
    }

    setAuthLoading(true);
    try {
      await registerWithEmail({
        fullName: fullName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
        preferredLanguage: language,
      });
      setAuthSuccess(
        isAr
          ? 'تم إنشاء الحساب بنجاح! تم إرسال رابط تأكيد إلى بريدك الإلكتروني لتفعيل المزامنة السحابية.'
          : 'Account created! A verification email has been sent to activate cloud profile sync.'
      );
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    if (!email.trim() || !password) {
      setAuthError(isAr ? 'يرجى إدخال البريد الإلكتروني وكلمة المرور.' : 'Please enter your email and password.');
      return;
    }
    setAuthLoading(true);
    try {
      const user = await loginWithEmail(email.trim(), password);
      if (user.emailVerified) {
        await ensureUserDocument(user, { preferredLanguage: language });
      }
      setAuthSuccess(isAr ? 'تم تسجيل الدخول بنجاح.' : 'Signed in successfully.');
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAuthError(isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.');
      return;
    }
    setAuthLoading(true);
    try {
      await resetPassword(email.trim());
      setAuthSuccess(
        isAr
          ? 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.'
          : 'Password reset link sent to your email address.'
      );
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 160;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const minDim = Math.min(img.width, img.height);
        const sx = (img.width - minDim) / 2;
        const sy = (img.height - minDim) / 2;
        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
        setEditPhoto(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    setProfileMsg(null);

    if (!editFullName.trim()) {
      setProfileMsg({ type: 'error', text: isAr ? 'الاسم الكامل مطلوب.' : 'Full name is required.' });
      return;
    }
    if (!/^[a-zA-Z0-9_.-]{2,40}$/.test(editUsername.trim())) {
      setProfileMsg({
        type: 'error',
        text: isAr
          ? 'اسم المستخدم يجب أن يكون 2–40 حرفًا (أحرف إنجليزية وأرقام و _ . -).'
          : 'Username must be 2–40 characters (letters, numbers, _, ., -).',
      });
      return;
    }

    setProfileSaving(true);
    try {
      await updateUserProfile(firebaseUser.uid, {
        fullName: editFullName.trim(),
        username: editUsername.trim(),
        photoDataUrl: editPhoto,
        preferredLanguage: editLang,
      });
      onChangeLanguage(editLang);
      setProfileMsg({
        type: 'success',
        text: isAr ? 'تم حفظ تعديلات الملف الشخصي بنجاح.' : 'Profile updated successfully.',
      });
    } catch (err) {
      setProfileMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update profile.',
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleRefreshVerification = async () => {
    if (!firebaseUser) return;
    await firebaseUser.reload();
    if (firebaseUser.emailVerified) {
      await ensureUserDocument(firebaseUser, {
        fullName: firebaseUser.displayName || undefined,
        preferredLanguage: language,
      });
    } else {
      setAuthError(
        isAr
          ? 'لم يتم تأكيد البريد الإلكتروني بعد. يرجى فتح رابط التأكيد في بريدك ثم المحاولة مجددًا.'
          : 'Email is not verified yet. Please click the verification link in your inbox and try again.'
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="border-b border-[#28543A]/12 pb-6">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.accountTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-2xl">
          {t.accountSubtitle}
        </p>
      </header>

      {/* Signed-in Profile View */}
      {firebaseUser ? (
        <div className="space-y-8">
          {!firebaseUser.emailVerified && (
            <div className="bg-[#FFC928]/25 border border-[#FFC928] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <MailCheck className="w-5 h-5 text-[#28543A] shrink-0 mt-0.5" />
                <div className="text-sm text-[#28543A]">
                  <p className="font-bold">
                    {isAr ? 'مطلوب تأكيد البريد الإلكتروني لحفظ البيانات سحابيًا' : 'Email verification required for cloud sync'}
                  </p>
                  <p className="text-xs mt-0.5">
                    {isAr
                      ? `أرسلنا رسالة تأكيد إلى ${firebaseUser.email}. افتح الرابط ثم اضغط تحديث الحالة.`
                      : `We sent a verification link to ${firebaseUser.email}. Click it, then refresh your status.`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void resendVerification(firebaseUser)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#28543A]/20 text-xs font-semibold text-[#28543A]"
                >
                  {isAr ? 'إعادة الإرسال' : 'Resend Email'}
                </button>
                <button
                  type="button"
                  onClick={() => void handleRefreshVerification()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#28543A] text-white text-xs font-semibold"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تحديث الحالة' : 'Refresh Status'}</span>
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Profile Summary & Edit Form */}
            <form
              onSubmit={handleSaveProfile}
              className="lg:col-span-7 bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#28543A]/10">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    {editPhoto ? (
                      <img
                        src={editPhoto}
                        alt={editFullName || 'Profile'}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-2xl object-cover border border-[#28543A]/15"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-2xl bg-[#FFC928]/30 flex items-center justify-center font-display font-bold text-2xl text-[#28543A]">
                        {(editFullName || firebaseUser.email || 'M').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <label
                      title={isAr ? 'تغيير الصورة الشخصية' : 'Change profile picture'}
                      className="absolute -bottom-1.5 -end-1.5 w-8 h-8 rounded-full bg-[#28543A] text-white flex items-center justify-center cursor-pointer hover:bg-[#1f422d]"
                    >
                      <Camera className="w-4 h-4" />
                      <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
                    </label>
                  </div>

                  <div>
                    <h2 className="font-display font-bold text-xl text-[#28543A]">
                      {account?.fullName || firebaseUser.displayName || firebaseUser.email}
                    </h2>
                    <p className="text-xs text-[#28543A]/70">
                      @{account?.username || 'mango_learner'} · {firebaseUser.email}
                    </p>
                    <p className="text-xs text-[#4F8B45] font-semibold mt-1">
                      {computeLevel(account?.points ?? 0, language)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void logoutUser()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#28543A]/20 text-xs font-semibold text-[#28543A] hover:bg-red-50 hover:text-red-800 hover:border-red-200 transition-colors self-start"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{isAr ? 'تسجيل الخروج' : 'Log Out'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#28543A] mb-1">
                    {isAr ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#28543A] mb-1">
                    {isAr ? 'اسم المستخدم' : 'Username'}
                  </label>
                  <input
                    type="text"
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#28543A] mb-1">
                    {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    disabled
                    value={firebaseUser.email || ''}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-100 border border-[#28543A]/10 text-sm text-[#28543A]/70"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#28543A] mb-1">
                    {isAr ? 'اللغة المفضلة' : 'Preferred Language'}
                  </label>
                  <select
                    value={editLang}
                    onChange={(e) => setEditLang(e.target.value as Language)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                  >
                    <option value="en">English (LTR)</option>
                    <option value="ar">العربية (RTL)</option>
                  </select>
                </div>
              </div>

              {firebaseUser.metadata?.creationTime && (
                <p className="text-xs text-[#28543A]/65">
                  {isAr ? 'تاريخ إنشاء الحساب:' : 'Account Created:'}{' '}
                  <span className="font-mono-num">
                    {new Date(firebaseUser.metadata.creationTime).toLocaleDateString()}
                  </span>
                </p>
              )}

              {profileMsg && (
                <div
                  className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${
                    profileMsg.type === 'success'
                      ? 'bg-[#4F8B45]/12 text-[#28543A]'
                      : 'bg-red-50 text-red-800'
                  }`}
                >
                  {profileMsg.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{profileMsg.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={profileSaving || !firebaseUser.emailVerified}
                className="px-6 py-3 rounded-xl bg-[#28543A] text-white text-sm font-semibold hover:bg-[#1f422d] disabled:opacity-50 transition-colors"
              >
                {profileSaving
                  ? isAr
                    ? 'جارٍ الحفظ...'
                    : 'Saving...'
                  : isAr
                    ? 'حفظ التغييرات'
                    : 'Save Profile'}
              </button>
            </form>

            {/* Achievements & Activity History */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#28543A]/12 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg text-[#28543A]">
                    {isAr ? 'ملخص الإنجازات' : 'Achievements Summary'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('rewards')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F8B45] hover:underline"
                  >
                    <Award className="w-4 h-4" />
                    <span>{isAr ? 'عرض المكافآت' : 'View Achievements'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-3.5 rounded-2xl bg-[#FFF9E9]">
                    <div className="text-xs text-[#28543A]/65">{isAr ? 'النقاط' : 'Points'}</div>
                    <div className="font-mono-num font-bold text-2xl text-[#FF9638]">
                      {account?.points ?? 0}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FFF9E9]">
                    <div className="text-xs text-[#28543A]/65">{isAr ? 'الشارات' : 'Unlocked Badges'}</div>
                    <div className="font-mono-num font-bold text-2xl text-[#28543A]">
                      {account?.unlockedBadges.length ?? 0} / 5
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FFF9E9]">
                    <div className="text-xs text-[#28543A]/65">{isAr ? 'الألعاب' : 'Games'}</div>
                    <div className="font-mono-num font-bold text-2xl text-[#28543A]">
                      {account?.completedGamesCount ?? 0}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FFF9E9]">
                    <div className="text-xs text-[#28543A]/65">{isAr ? 'الاختبارات' : 'Quizzes'}</div>
                    <div className="font-mono-num font-bold text-2xl text-[#28543A]">
                      {account?.completedQuizzesCount ?? 0}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#28543A]/12 rounded-3xl p-6 space-y-3">
                <h3 className="font-display font-bold text-lg text-[#28543A]">
                  {isAr ? 'أحدث الأنشطة' : 'Recent Completed Activities'}
                </h3>
                {activities.length === 0 ? (
                  <p className="text-xs text-[#28543A]/65">
                    {isAr ? 'لم تكمل أي نشاط بعد. ابدأ اللعب لكسب النقاط!' : 'No completed activities yet. Play a game to earn points!'}
                  </p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {activities.slice(0, 6).map((act) => (
                      <li
                        key={act.id || act.activityKey}
                        className="flex items-center justify-between p-3 rounded-xl bg-[#FFF9E9]"
                      >
                        <span className="font-semibold text-[#28543A]">
                          {act.activityType.replace('_', ' ')} · {act.difficulty}
                        </span>
                        <span className="font-mono-num font-bold text-[#4F8B45]">
                          +{act.pointsEarned} {t.pointsUnit}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Authentication Forms (Login / Register / Forgot Password + Google Sign-In) */
        <div className="max-w-xl mx-auto bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col items-center gap-3 pb-5 border-b border-[#28543A]/10">
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void handleGoogleSignIn()}
              className="gsi-material-button w-full"
            >
              <div className="gsi-material-button-content-wrapper">
                <div className="gsi-material-button-icon">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    <path fill="none" d="M0 0h48v48H0z" />
                  </svg>
                </div>
                <span className="gsi-material-button-contents">{t.signInWithGoogle}</span>
              </div>
            </button>
            <p className="text-xs text-[#28543A]/65 text-center">
              {isAr
                ? 'يتيح تسجيل الدخول عبر Google حفظ نقاطك وإرسال رسائل الدعم الفني عبر Gmail.'
                : 'Google Sign-In saves your rewards in the cloud and enables sending support inquiries via Gmail.'}
            </p>
          </div>

          {/* Auth Mode Tabs */}
          <div className="inline-flex w-full p-1 rounded-xl bg-[#FFF9E9] border border-[#28543A]/12">
            <button
              type="button"
              onClick={() => {
                setAuthTab('login');
                setAuthError(null);
                setAuthSuccess(null);
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                authTab === 'login' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
              }`}
            >
              {isAr ? 'تسجيل الدخول' : 'Log In'}
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('register');
                setAuthError(null);
                setAuthSuccess(null);
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                authTab === 'register' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
              }`}
            >
              {isAr ? 'إنشاء حساب' : 'Register'}
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('reset');
                setAuthError(null);
                setAuthSuccess(null);
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                authTab === 'reset' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
              }`}
            >
              {isAr ? 'نسيت كلمة المرور' : 'Forgot Password'}
            </button>
          </div>

          {authError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {authSuccess && (
            <div className="p-3.5 rounded-xl bg-[#4F8B45]/12 border border-[#4F8B45]/30 text-xs text-[#28543A] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#4F8B45]" />
              <span>{authSuccess}</span>
            </div>
          )}

          {authTab === 'login' && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-[#FFC928] text-[#28543A] font-bold text-sm hover:bg-[#f5be18] disabled:opacity-50 transition-colors"
              >
                {authLoading ? t.loading : isAr ? 'دخول' : 'Sign In'}
              </button>
            </form>
          )}

          {authTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'اسم المستخدم' : 'Username'}
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="student_g9"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#28543A] mb-1">
                    {isAr ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#28543A] mb-1">
                    {isAr ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-[#FFC928] text-[#28543A] font-bold text-sm hover:bg-[#f5be18] disabled:opacity-50 transition-colors"
              >
                {authLoading ? t.loading : isAr ? 'إنشاء الحساب' : 'Create Account'}
              </button>
            </form>
          )}

          {authTab === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'البريد الإلكتروني المسجل' : 'Registered Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-[#28543A] text-white font-semibold text-sm hover:bg-[#1f422d] disabled:opacity-50 transition-colors"
              >
                {authLoading ? t.loading : isAr ? 'إرسال رابط الاستعادة' : 'Send Reset Link'}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
