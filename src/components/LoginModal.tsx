import { signInWithEmailAndPassword } from 'firebase/auth';
import { AlertCircle, KeyRound, Lock, LogIn, Mail, ShieldAlert, X } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { auth } from '../lib/firebase';
import { Language } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
  isMandatory?: boolean;
  language?: Language;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  isMandatory = false,
  language = 'pl'
}) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError(t('LOGIN.ERRORS.ENTER_EMAIL_PASS'));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setLoading(false);
      setEmail('');
      setPassword('');
      if (onLoginSuccess) onLoginSuccess();
      onClose();
    } catch (err: any) {
      setLoading(false);
      console.error('Firebase Login Error:', err);
      let msg = t('LOGIN.ERRORS.FAILED');
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        msg = t('LOGIN.ERRORS.INVALID_CREDENTIALS');
      } else if (err.code === 'auth/invalid-email') {
        msg = t('LOGIN.ERRORS.INVALID_EMAIL');
      } else if (err.code === 'auth/too-many-requests') {
        msg = t('LOGIN.ERRORS.TOO_MANY_REQUESTS');
      } else if (err.message) {
        msg = err.message;
      }
      setError(msg);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-stone-900 border-2 border-red-600 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative text-stone-100">
        {!isMandatory && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-red-600/20 border border-red-500/40 rounded-2xl text-red-500">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">{t('LOGIN.MODAL.TITLE')}</h2>
            <p className="text-xs text-stone-400 font-medium">
              {isMandatory
                ? t('LOGIN.MODAL.REQUIRED_MSG')
                : t('LOGIN.MODAL.SYNC_MSG')}
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-950/80 border border-red-600/80 rounded-2xl text-red-300 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
              {t('LOGIN.MODAL.EMAIL')}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="detektyw@murdoku.com"
                className="w-full pl-10 pr-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-sm text-white placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
              {t('LOGIN.MODAL.PASSWORD')}
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-sm text-white placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>{t('LOGIN.MODAL.SUBMIT')}</span>
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-5 pt-4 border-t border-stone-800 text-center text-xs text-stone-400 space-y-1">
          <p className="flex items-center justify-center gap-1.5 font-medium">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>
              {t('LOGIN.MODAL.ADMIN_INFO')}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
