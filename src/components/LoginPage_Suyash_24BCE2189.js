/* ============================================
   LoginPage Component - Suyash | 24BCE2189
   ============================================ */

import React, { useMemo, useState } from 'react';
import movieDatabase_24BCE2189 from '../data/movieDatabase_24BCE2189';

const DEFAULT_USERS_24BCE2189 = [
  { username: 'suyash', password: 'suyash123', displayName: 'Suyash', plan: 'premium' },
  { username: 'admin', password: 'admin123', displayName: 'Admin', plan: 'premium' },
  { username: 'guest', password: 'guest123', displayName: 'Guest User', plan: 'free' }
];

function LoginPage_Suyash_24BCE2189({ onLogin }) {
  const [isSignUp_24BCE2189, setIsSignUp_24BCE2189] = useState(false);
  const [username_Suyash, setUsername_Suyash] = useState('');
  const [password_24BCE2189, setPassword_24BCE2189] = useState('');
  const [displayName_Suyash, setDisplayName_Suyash] = useState('');
  const [error_24BCE2189, setError_24BCE2189] = useState('');
  const [showPassword_Suyash, setShowPassword_Suyash] = useState(false);
  const [isLoading_24BCE2189, setIsLoading_24BCE2189] = useState(false);
  const [rememberMe_24BCE2189, setRememberMe_24BCE2189] = useState(true);
  const [isExiting_24BCE2189, setIsExiting_24BCE2189] = useState(false);

  const collageMovies_24BCE2189 = useMemo(() => movieDatabase_24BCE2189.slice(0, 8), []);

  const finishLogin_24BCE2189 = (user) => {
    setIsExiting_24BCE2189(true);
    window.setTimeout(() => {
      onLogin({
        ...user,
        rememberMe: rememberMe_24BCE2189
      });
    }, 520);
  };

  const handleLogin_Suyash_24BCE2189 = (event) => {
    event.preventDefault();
    setError_24BCE2189('');
    setIsLoading_24BCE2189(true);

    window.setTimeout(() => {
      const user = DEFAULT_USERS_24BCE2189.find(
        (entry) => entry.username.toLowerCase() === username_Suyash.toLowerCase() && entry.password === password_24BCE2189
      );

      if (!user) {
        setError_24BCE2189('Invalid username or password');
        setIsLoading_24BCE2189(false);
        return;
      }

      setIsLoading_24BCE2189(false);
      finishLogin_24BCE2189(user);
    }, 900);
  };

  const handleSignUp_Suyash_24BCE2189 = (event) => {
    event.preventDefault();
    setError_24BCE2189('');

    if (!displayName_Suyash.trim()) {
      setError_24BCE2189('Please enter your display name');
      return;
    }
    if (username_Suyash.trim().length < 3) {
      setError_24BCE2189('Username must be at least 3 characters');
      return;
    }
    if (password_24BCE2189.length < 6) {
      setError_24BCE2189('Password must be at least 6 characters');
      return;
    }

    const exists = DEFAULT_USERS_24BCE2189.some((entry) => entry.username.toLowerCase() === username_Suyash.toLowerCase());
    if (exists) {
      setError_24BCE2189('Username already exists');
      return;
    }

    setIsLoading_24BCE2189(true);
    window.setTimeout(() => {
      setIsLoading_24BCE2189(false);
      finishLogin_24BCE2189({
        username: username_Suyash.toLowerCase(),
        displayName: displayName_Suyash,
        plan: 'free'
      });
    }, 900);
  };

  const fillDemo_24BCE2189 = (type) => {
    if (type === 'premium') {
      setUsername_Suyash('suyash');
      setPassword_24BCE2189('suyash123');
    } else {
      setUsername_Suyash('guest');
      setPassword_24BCE2189('guest123');
    }
    setError_24BCE2189('');
  };

  const handleSocialLogin_24BCE2189 = (provider) => {
    setError_24BCE2189('');
    setIsLoading_24BCE2189(true);

    window.setTimeout(() => {
      setIsLoading_24BCE2189(false);
      if (provider === 'google') {
        finishLogin_24BCE2189({
          username: 'google_user',
          displayName: 'Google User',
          plan: 'free',
          provider: 'google'
        });
        return;
      }

    }, 700);
  };

  return (
    <div className={`login-page-24BCE2189 ${isExiting_24BCE2189 ? 'login-page-exit-24BCE2189' : ''}`}>
      <div className="login-bg-24BCE2189">
        <div className="login-orb-suyash login-orb-1" />
        <div className="login-orb-suyash login-orb-2" />
        <div className="login-orb-suyash login-orb-3" />
      </div>

      <div className="login-split-shell-24BCE2189">
        <section className="login-visual-panel-24BCE2189">
          <div className="login-collage-grid-24BCE2189">
            {collageMovies_24BCE2189.map((movie) => (
              <div
                key={movie.id}
                className="login-collage-card-24BCE2189"
                style={{ backgroundImage: `linear-gradient(180deg, transparent, rgba(10,10,18,0.65)), url(${movie.poster})` }}
              >
                <span>{movie.title}</span>
              </div>
            ))}
          </div>
          <div className="login-visual-copy-24BCE2189">
            <span className="hero-badge">Cinematic tracker</span>
            <h1>Every movie night deserves a sharper dashboard.</h1>
            <p>Build a watchlist, sync platforms, collect rewards, and move through your catalog like a premium streaming app.</p>
          </div>
          <div className="login-visual-overlay-24BCE2189" />
        </section>

        <section className="login-container-suyash">
          <div className="login-logo-24BCE2189">
            <div className="login-logo-icon-suyash">WF</div>
            <span className="login-logo-text-24BCE2189">WatchFlix</span>
          </div>

          <h2 className="login-title-suyash">{isSignUp_24BCE2189 ? 'Create your account' : 'Welcome back'}</h2>
          <p className="login-subtitle-24BCE2189">
            {isSignUp_24BCE2189 ? 'Start tracking watch time, streaks, and rewards.' : 'Sign in to continue to your synced dashboard.'}
          </p>

          <form className="login-form-24BCE2189" onSubmit={isSignUp_24BCE2189 ? handleSignUp_Suyash_24BCE2189 : handleLogin_Suyash_24BCE2189}>
            {isSignUp_24BCE2189 && (
              <label className="login-field-suyash">
                <span className="login-label-24BCE2189">Display Name</span>
                <div className="login-input-wrapper-suyash">
                  <span className="login-input-icon-24BCE2189">ID</span>
                  <input
                    className="login-input-24BCE2189"
                    value={displayName_Suyash}
                    onChange={(event) => setDisplayName_Suyash(event.target.value)}
                    placeholder="Your name"
                  />
                </div>
              </label>
            )}

            <label className="login-field-suyash">
              <span className="login-label-24BCE2189">Username</span>
              <div className="login-input-wrapper-suyash">
                <span className="login-input-icon-24BCE2189">@</span>
                <input
                  className="login-input-24BCE2189"
                  value={username_Suyash}
                  onChange={(event) => {
                    setUsername_Suyash(event.target.value);
                    setError_24BCE2189('');
                  }}
                  placeholder="Enter username"
                />
              </div>
            </label>

            <label className="login-field-suyash">
              <span className="login-label-24BCE2189">Password</span>
              <div className="login-input-wrapper-suyash">
                <span className="login-input-icon-24BCE2189">PW</span>
                <input
                  className="login-input-24BCE2189"
                  type={showPassword_Suyash ? 'text' : 'password'}
                  value={password_24BCE2189}
                  onChange={(event) => {
                    setPassword_24BCE2189(event.target.value);
                    setError_24BCE2189('');
                  }}
                  placeholder={isSignUp_24BCE2189 ? 'Minimum 6 characters' : 'Enter password'}
                />
                <button type="button" className="login-toggle-pass-suyash" onClick={() => setShowPassword_Suyash((previous) => !previous)}>
                  {showPassword_Suyash ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            <div className="login-row-24BCE2189">
              <label className="remember-switch-24BCE2189">
                <input
                  type="checkbox"
                  checked={rememberMe_24BCE2189}
                  onChange={() => setRememberMe_24BCE2189((previous) => !previous)}
                />
                <span className="remember-slider-24BCE2189" />
                <span>Remember Me</span>
              </label>
              <span className="login-hint-24BCE2189">{isSignUp_24BCE2189 ? 'Free plan on sign up' : 'Demo auth flow'}</span>
            </div>

            {error_24BCE2189 && (
              <div className="login-error-24BCE2189">
                <span>Alert</span>
                <span>{error_24BCE2189}</span>
              </div>
            )}

            <button type="submit" className={`login-submit-suyash ${isLoading_24BCE2189 ? 'login-loading-24BCE2189' : ''}`} disabled={isLoading_24BCE2189}>
              {isLoading_24BCE2189 ? <span className="login-spinner-suyash" /> : isSignUp_24BCE2189 ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="login-socials-24BCE2189">
            <div className="login-social-divider-24BCE2189">
              <span>or continue with</span>
            </div>
            <button className="google-login-btn-24BCE2189" type="button" onClick={() => handleSocialLogin_24BCE2189('google')}>
              <span className="google-mark-24BCE2189" aria-hidden="true">G</span>
              <span className="google-copy-24BCE2189">
                <strong>Sign in with Google</strong>
                <small>Use your Google account for instant access</small>
              </span>
            </button>
          </div>

          {!isSignUp_24BCE2189 && (
            <div className="login-quick-24BCE2189">
              <span className="login-quick-label-suyash">Quick login</span>
              <button className="login-quick-btn-24BCE2189 login-quick-premium" onClick={() => fillDemo_24BCE2189('premium')}>Premium</button>
              <button className="login-quick-btn-24BCE2189 login-quick-free" onClick={() => fillDemo_24BCE2189('free')}>Guest</button>
            </div>
          )}

          <div className="login-toggle-24BCE2189">
            <span className="login-toggle-text-suyash">
              {isSignUp_24BCE2189 ? 'Already have an account?' : "Don't have an account?"}
            </span>
            <button className="login-toggle-btn-24BCE2189" onClick={() => setIsSignUp_24BCE2189((previous) => !previous)}>
              {isSignUp_24BCE2189 ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LoginPage_Suyash_24BCE2189;
