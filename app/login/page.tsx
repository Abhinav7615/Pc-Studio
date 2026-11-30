'use client';

import { useState, useEffect } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import TechLoading from '@/components/TechLoading';
import AuthShowcase from '@/components/AuthShowcase';
// import { auth, getRecaptchaVerifier } from '@/lib/firebaseClient';
// import { signInWithPhoneNumber } from 'firebase/auth';

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // const [useOtpLogin, setUseOtpLogin] = useState(false);
  // const [otpSent, setOtpSent] = useState(false);
  // const [otpCode, setOtpCode] = useState('');
  // const [otpError, setOtpError] = useState('');
  // const [otpMessage, setOtpMessage] = useState('');
  // const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  // const isDev = process.env.NODE_ENV !== 'production';
  // const useFirebasePhoneAuth = Boolean(
  //   process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
  //   process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
  //   process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
  //   process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  // );
  const [isStaffMode, setIsStaffMode] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [_checkingAdmin, setCheckingAdmin] = useState(false);
  const router = useRouter();

  // Check if entered identifier is an admin or staff email
  useEffect(() => {
    const checkAdminStaffEmail = async () => {
      if (!identifier.trim()) {
        setIsAdminMode(false);
        setIsStaffMode(false);
        return;
      }

      setCheckingAdmin(true);
      try {
        const res = await fetch('/api/auth/check-admin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier }),
        });

        const data = await res.json();
        setIsAdminMode(data.isAdmin);
        setIsStaffMode(data.isStaff);
      } catch (error) {
        console.error('Admin/staff check failed:', error);
        setIsAdminMode(false);
        setIsStaffMode(false);
      }
      setCheckingAdmin(false);
    };

    const timer = setTimeout(checkAdminStaffEmail, 300);
    return () => clearTimeout(timer);
  }, [identifier]);

  // OTP functions temporarily disabled
  /*
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');
    setOtpMessage('');

    const normalizedIdentifier = identifier.trim();
    const mobileDigits = normalizedIdentifier.replace(/\D/g, '');

    if (mobileDigits.length !== 10) {
      setOtpError('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);

    try {
      if (!isDev) {
        const verifier = getRecaptchaVerifier('recaptcha-container');
        const phoneNumber = `+91${mobileDigits}`;
        const confirmation = await signInWithPhoneNumber(auth, phoneNumber, verifier);
        setConfirmationResult(confirmation);
        setOtpMessage('OTP sent by Firebase. Enter the code below.');
        setOtpSent(true);
      } else {
        // Development fallback: use local OTP route instead of Firebase billing-based phone auth
        const res = await fetch('/api/otp/mobile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'send', mobile: mobileDigits }),
        });
        const data = await res.json();
        if (res.ok) {
          if (data.debugOtp) {
            setOtpMessage(`OTP for development: ${data.debugOtp}`);
          } else if (data.debugSms) {
            setOtpMessage(data.message || 'OTP sent to your mobile');
          } else {
            setOtpMessage(data.message || 'OTP sent to your mobile');
          }
          setOtpSent(true);
          setConfirmationResult(null);
        } else {
          throw new Error(data.error || 'Failed to send OTP');
        }
      }
    } catch (err: unknown) {
      console.error('OTP send failed:', err);
      if (!isDev && err instanceof Error && err.message.includes('auth/billing-not-enabled')) {
        setOtpError('Firebase billing is not enabled for phone auth. OTP send is using development fallback.');
      } else {
        setOtpError(err instanceof Error ? err.message : 'Failed to send OTP. Please try again.');
      }

      if (isDev) {
        setOtpMessage('Development fallback enabled. OTP will be logged to the console.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');

    if (!otpCode.trim() || otpCode.trim().length !== 6) {
      setOtpError('Enter the 6-digit OTP');
      return;
    }

    setLoading(true);

    try {
      const normalizedIdentifier = identifier.trim();
      const mobileDigits = normalizedIdentifier.replace(/\D/g, '');

      if (confirmationResult) {
        const credential = await confirmationResult.confirm(otpCode.trim());
        const idToken = await credential.user.getIdToken();

        const result = await signIn('credentials', {
          identifier: mobileDigits,
          firebaseIdToken: idToken,
          redirect: false,
        });

        if (result?.error) {
          setOtpError(result.error || 'OTP verification failed');
          setLoading(false);
          return;
        }

        if (result?.ok) {
          router.push('/');
          return;
        }
      }

      const result = await signIn('credentials', {
        identifier: mobileDigits,
        otp: otpCode.trim(),
        redirect: false,
      });

      if (result?.error) {
        setOtpError(result.error || 'Invalid OTP');
        setLoading(false);
        return;
      }

      if (result?.ok) {
        router.push('/');
      }
    } catch (err) {
      console.error('Error verifying OTP:', err);
      setOtpError('Failed to verify OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setAdminError('');

    const normalizedIdentifier = identifier.trim();
    const mobileDigits = normalizedIdentifier.replace(/\D/g, '');
    const identifierToSend = mobileDigits.length === 10
      ? mobileDigits
      : mobileDigits.length === 12 && mobileDigits.startsWith('91')
        ? mobileDigits.slice(-10)
        : normalizedIdentifier;

    try {
      const result = await signIn('credentials', {
        identifier: identifierToSend,
        password,
        redirect: false,
      });

      if (result?.error) {
        const errorMessage = result.error || 'Invalid credentials';
        if (isAdminMode) {
          setAdminError(errorMessage);
        } else {
          setError(errorMessage);
        }
        return;
      }

      if (result?.ok) {
        if (isAdminMode || isStaffMode) {
          const sessionRes = await fetch('/api/auth/session');
          const session = await sessionRes.json();

          if (session?.user?.role === 'admin' || session?.user?.role === 'staff') {
            router.push('/admin');
          } else {
            setAdminError('You do not have admin/staff access');
          }
        } else {
          router.push('/');
        }
        return;
      }
      if (isAdminMode || isStaffMode) setAdminError('Login failed. Please try again.');
      else setError('Login failed. Please try again.');
    } catch (loginError) {
      console.error('Login failed:', loginError);
      if (isAdminMode || isStaffMode) setAdminError('Login failed. Please try again.');
      else setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell auth-shell--login">
        <AuthShowcase mode="login" />
        <section className="auth-card auth-card--login">
          <div className="auth-card-heading">
            <span className="auth-card-eyebrow">YOUR ACCOUNT</span>
            <h1>Welcome back</h1>
            <p>Sign in to continue to your PC Studio account.</p>
          </div>
        {error && (
          <div className="auth-alert auth-alert--error" role="alert">
            {error}
          </div>
        )}
        {adminError && (
          <div className="auth-alert auth-alert--error" role="alert">
            {adminError}
          </div>
        )}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="login-identifier">Email or mobile</label>
            <input
              id="login-identifier"
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className={`auth-input ${isAdminMode ? 'auth-input--admin' : isStaffMode ? 'auth-input--staff' : ''}`}
              required
              autoComplete="username"
              placeholder="Enter your email or mobile number"
            />
          </div>
          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <div className="auth-password-field">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`auth-input ${isAdminMode ? 'auth-input--admin' : isStaffMode ? 'auth-input--staff' : ''}`}
                required
                placeholder={isAdminMode ? 'Enter admin password' : isStaffMode ? 'Enter staff password' : 'Enter password'}
                aria-label="Password"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="auth-password-toggle"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="auth-submit"
          >
            <span>{loading ? 'Logging in...' : 'Sign in'}</span>
            <span aria-hidden="true">→</span>
          </button>
        </form>

        {!isAdminMode && !isStaffMode && (
          <div className="auth-card-links">
            <Link href="/forgot-password" className="auth-text-link">Forgot password?</Link>
            <p>
              New to PC Studio?{' '}
              <Link href="/register" className="auth-text-link auth-text-link--strong">Create an account</Link>
            </p>
          </div>
        )}

          <Link href="/" className="auth-back-link">← Back to store</Link>
        </section>
      </div>
      {loading && <TechLoading compact message="Signing you in..." />}
    </main>
  );
}