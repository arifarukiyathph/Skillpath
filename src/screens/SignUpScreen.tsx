import React, { useState, useEffect, useRef } from 'react';
import { useSkillPath } from '../context/SkillPathContext';
import { SkillPathLogo } from '../components/SkillPathLogo';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SignUpScreen: React.FC = () => {
  const { navigate } = useSkillPath();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const triggerComingSoonAndRedirect = () => {
    setError('');
    setNotice('Account feature coming soon');
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
    }
    redirectTimerRef.current = window.setTimeout(() => {
      navigate('home');
    }, 1400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedEmail) {
      setError('Please enter your email address.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid email address (for example, ananya@example.com).');
      return;
    }
    if (!password.trim()) {
      setError('Please enter a password.');
      return;
    }
    triggerComingSoonAndRedirect();
  };

  const handleGoogleSignUp = () => {
    triggerComingSoonAndRedirect();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-gutter-xl">
      <main className="w-full max-w-md flex flex-col items-center gap-gutter-lg">
        {/* Centered Auth Card */}
        <section className="w-full rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          {/* Logo & Heading */}
          <header className="flex flex-col items-center text-center gap-gutter-md">
            <SkillPathLogo onClick={() => navigate('home')} />
            <h1 className="font-display text-headline-md text-dark-on-surface text-balance">
              Create your account
            </h1>
          </header>

          {notice && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-md bg-dark-secondary-container/40 border border-dark-secondary/40 px-gutter-md py-3 flex items-center gap-gutter-sm text-dark-on-secondary-container"
            >
              <span className="material-symbols-outlined text-title-md text-dark-secondary shrink-0" aria-hidden="true">
                info
              </span>
              <span className="font-label text-label-lg">{notice}</span>
            </div>
          )}

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="signup-name" className="font-label text-label-lg text-dark-on-surface">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                name="fullName"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Ananya Sharma"
                autoComplete="name"
                className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline font-body text-body-md px-gutter-md py-3 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="signup-email" className="font-label text-label-lg text-dark-on-surface">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="ananya@example.com"
                autoComplete="email"
                className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline font-body text-body-md px-gutter-md py-3 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="signup-password" className="font-label text-label-lg text-dark-on-surface">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline font-body text-body-md pl-gutter-md pr-11 py-3 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-dark-on-surface-variant hover:text-dark-on-surface focus-visible:outline-none cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="font-body text-body-md text-dark-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-1 w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-state-change ease-state-change cursor-pointer"
            >
              <span>Sign Up</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-gutter-md">
            <div className="h-px flex-1 bg-dark-outline-variant/40" />
            <span className="font-label text-label-md text-dark-on-surface-variant">or</span>
            <div className="h-px flex-1 bg-dark-outline-variant/40" />
          </div>

          {/* Continue with Google */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-surface-container-high border border-dark-outline-variant/60 text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.58-5.17 3.58-8.97z"
              />
              <path
                fill="#34A853"
                d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96h-4.01v3.14C3.515 21.3 7.565 24 12.255 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.535 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62h-4.01a11.99 11.99 0 0 0 0 10.76l4.01-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0 7.565 0 3.515 2.7 1.525 6.62l4.01 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Bottom Switch Link */}
          <p className="text-center font-body text-body-md text-dark-on-surface-variant">
            Already have an account?
            <button
              type="button"
              onClick={() => navigate('login')}
              className="font-label text-label-lg text-dark-primary hover:underline ml-1 cursor-pointer"
            >
              Log in
            </button>
          </p>
        </section>

        {/* Continue as Guest */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          <span>Continue as guest</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </main>
    </div>
  );
};
