import React from 'react';
import { Eye, EyeOff, KeyRound, X } from 'lucide-react';

// =========================================================================
// AUTH MODAL — Role PIN / Guardian Phone Sign-In Gate
// =========================================================================
export default function AuthModal({
  authModalRole,
  authInput,
  setAuthInput,
  authPinInput,
  setAuthPinInput,
  authError,
  showAuthInput,
  setShowAuthInput,
  lockoutSeconds,
  isDirectorPhoneLogin,
  onClose,
  onSubmit,
}) {
  if (!authModalRole) return null;

  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-40 flex items-center justify-center p-4">
      <div className="bg-white w-full rounded-3xl p-5 shadow-2xl space-y-3.5 border border-purple-200">
        <div className="flex items-center justify-between border-b border-purple-100 pb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#5C00DF] flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-[#5C00DF]">
                Sekani Security Gate
              </span>
              <h3 className="font-extrabold text-stone-900 text-sm">
                {authModalRole === 'parent'
                  ? 'Parent Guardian Sign-In'
                  : authModalRole === 'teacher'
                  ? 'Teacher Classroom PIN'
                  : authModalRole === 'finance'
                  ? 'Finance & Bursar PIN'
                  : 'Director Admin PIN'}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-600"
            aria-label="Close sign-in modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3 text-xs">
          <div>
            <label className="text-[10px] font-bold uppercase text-stone-500 block mb-1">
              {authModalRole === 'parent'
                ? 'Registered Guardian Phone Number'
                : 'Enter School PIN'}
            </label>
            <div className="relative">
              <input
                type={
                  authModalRole === 'parent'
                    ? 'tel'
                    : showAuthInput
                    ? 'text'
                    : 'password'
                }
                maxLength={authModalRole === 'parent' ? 15 : 12}
                required
                disabled={lockoutSeconds > 0}
                value={authInput}
                onChange={(e) => setAuthInput(e.target.value)}
                placeholder={
                  authModalRole === 'parent' ? 'e.g. 0999 412 880' : '••••'
                }
                className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2.5 pr-10 text-sm font-bold tracking-widest focus:outline-none focus:border-[#5C00DF] disabled:opacity-60"
              />
              {authModalRole !== 'parent' && (
                <button
                  type="button"
                  onClick={() => setShowAuthInput((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#5C00DF] p-1"
                  aria-label={showAuthInput ? 'Hide PIN' : 'Show PIN'}
                >
                  {showAuthInput ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>

            {authModalRole === 'parent' && (
              <div className="mt-2.5">
                <label className="text-[10px] font-bold uppercase text-stone-500 block mb-1">
                  Private 4-Digit Parent PIN
                </label>
                <div className="relative">
                  <input
                    type={showAuthInput ? 'text' : 'password'}
                    maxLength={4}
                    required={!isDirectorPhoneLogin(authInput)}
                    disabled={lockoutSeconds > 0}
                    value={authPinInput}
                    onChange={(e) => setAuthPinInput(e.target.value)}
                    placeholder="••••"
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2.5 pr-10 text-sm font-bold tracking-widest focus:outline-none focus:border-[#5C00DF] disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAuthInput((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#5C00DF] p-1"
                    aria-label={showAuthInput ? 'Hide PIN' : 'Show PIN'}
                  >
                    {showAuthInput ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            <p className="text-[10px] text-stone-500 mt-1">
              {authModalRole === 'parent' &&
                'Enter your phone number and the private 4-digit PIN sent to you via WhatsApp.'}
              {authModalRole === 'teacher' &&
                'Enter your personal Staff PIN sent via WhatsApp. Contact Administration if locked.'}
              {authModalRole === 'finance' &&
                'Authorized Finance Officer & Bursar access only.'}
              {authModalRole === 'admin' &&
                'Restricted to Sekani Kindergarten Director & Office.'}
            </p>
          </div>

          {authError && (
            <p className="text-[11px] font-bold text-[#C40911] bg-red-50 px-3 py-1.5 rounded-xl">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={lockoutSeconds > 0}
            className="w-full bg-[#5C00DF] hover:bg-[#4A00B5] disabled:bg-stone-400 text-white py-2.5 rounded-xl font-bold shadow-sm transition"
          >
            {lockoutSeconds > 0 ? `Locked (${lockoutSeconds}s)` : 'Unlock Portal'}
          </button>
        </form>
      </div>
    </div>
  );
}
