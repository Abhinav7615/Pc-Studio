'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import TechLoading from '@/components/TechLoading';
import AuthShowcase from '@/components/AuthShowcase';

export default function Register() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialReferral = searchParams?.get('ref')?.toUpperCase() || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    passwordHint: '',
    invitationCode: initialReferral,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [verificationMessage, setVerificationMessage] = useState('');
  const [userReferralCode, setUserReferralCode] = useState('');
  const [inviteeCouponCode, setInviteeCouponCode] = useState('');
  const [inviteeCouponAmount, setInviteeCouponAmount] = useState(0);
  const [inviteeDiscountReceived, setInviteeDiscountReceived] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [registerToken, setRegisterToken] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const isLoading = isSendingOtp || isVerifyingOtp || isRegistering;

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSendEmailOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setVerificationMessage('');

    if (!form.name || !form.email || !form.mobile || !form.password || !form.passwordHint) {
      setError('All fields are required before sending the OTP.');
      return;
    }

    if (!isValidEmail(form.email)) {
      setError('Invalid email format');
      return;
    }

    setIsSendingOtp(true);

    try {
      const res = await fetch('/api/otp/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', email: form.email }),
      });
      const data = await res.json();
      if (res.ok) {
        setVerificationMessage(data.message || 'OTP sent to your email address.');
      } else {
        setError(data.error || 'Failed to send OTP.');
      }
    } catch (err) {
      console.error('Error sending email OTP:', err);
      setError('Failed to send OTP. Please try again.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyEmailOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setVerificationMessage('');

    if (!emailOtp.trim() || emailOtp.trim().length !== 6) {
      setError('Enter the 6-digit OTP.');
      return;
    }

    setIsVerifyingOtp(true);

    try {
      const res = await fetch('/api/otp/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify', email: form.email, otp: emailOtp.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setEmailVerified(true);
        setRegisterToken(data.registerToken || '');
        setVerificationMessage('Email verified successfully. You can now complete registration.');
      } else {
        setError(data.error || 'Invalid OTP.');
      }
    } catch (err) {
      console.error('Error verifying email OTP:', err);
      setError('Failed to verify OTP. Please try again.');
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleCompleteRegistration = async () => {
    setError('');
    setSuccessMessage('');

    if (!emailVerified || !registerToken) {
      setError('Verify your email with OTP before registering.');
      return;
    }

    setIsRegistering(true);

    try {
      const payload = {
        ...form,
        registerToken,
      };

      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Registration failed.');
        return;
      }

      setUserReferralCode(data.referralCode);
      if (data.inviteeCouponCode) {
        setInviteeCouponCode(data.inviteeCouponCode);
        setInviteeCouponAmount(data.inviteeCouponAmount || 0);
        setInviteeDiscountReceived(true);
      }
      setSuccessMessage('Registration successful! Here is your referral code:');
      setRegistrationComplete(true);
      setForm({ name: '', email: '', mobile: '', password: '', passwordHint: '', invitationCode: '' });
      setEmailOtp('');
      setRegisterToken('');
      setEmailVerified(false);
    } catch (err) {
      console.error('Registration error:', err);
      setError('Registration error. Please try again.');
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell auth-shell--register">
        <AuthShowcase mode="register" />
        <section className="auth-card auth-card--register">
          <div id="recaptcha-container" className="hidden" />
          <div className="auth-card-heading">
            <span className="auth-card-eyebrow">GET STARTED</span>
            <h1>Create your account</h1>
            <p>A few details and you&apos;ll be ready to go.</p>
          </div>
        {error && <div className="auth-alert auth-alert--error" role="alert">{error}</div>}
        {verificationMessage && !registrationComplete && (
          <div className="auth-alert auth-alert--info" role="status">
            {verificationMessage}
          </div>
        )}
        {successMessage && !registrationComplete && (
          <div className="auth-alert auth-alert--success" role="status">
            <p className="font-semibold text-sm">{successMessage}</p>
          </div>
        )}

        {registrationComplete ? (
          <div className="auth-registration-success">
            <div className="auth-success-icon" aria-hidden="true">✓</div>
            <p className="auth-success-title">{successMessage}</p>
            {inviteeDiscountReceived && inviteeCouponCode && (
              <div className="auth-coupon">
                <p className="auth-coupon-title">🎉 Welcome bonus</p>
                <p>You received a discount coupon from your friend&apos;s referral.</p>
                <p className="auth-coupon-amount">Discount: ₹{inviteeCouponAmount}</p>
                <div className="auth-coupon-code">
                  <span>Coupon code</span>
                  <code>
                    {inviteeCouponCode}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(inviteeCouponCode);
                      alert('Coupon code copied!');
                    }}
                    className="auth-secondary-button"
                  >
                    Copy
                  </button>
                </div>
                <p>Use this coupon when placing your first order.</p>
              </div>
            )}
            <div className="auth-referral-code">
              <span>Your referral code</span>
              <code>
                {userReferralCode}
              </code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(userReferralCode);
                  alert('Referral code copied!');
                }}
                className="auth-secondary-button"
              >
                Copy
              </button>
            </div>
            <p className="auth-success-note">Share this code with friends to earn rewards when they shop.</p>
            <button
              type="button"
              onClick={() => router.push('/login')}
              className="auth-submit"
            >
              <span>Continue to login</span><span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <>
            <form onSubmit={handleSendEmailOtp} className="auth-form">
              <div className="auth-field">
                <label htmlFor="register-name">Name <span aria-hidden="true">*</span></label>
                <input
                  id="register-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="auth-input"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                />
              </div>
              <div className="auth-field">
                <label htmlFor="register-email">Email <span aria-hidden="true">*</span></label>
                <input
                  id="register-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="auth-input"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
              <div className="auth-field">
                <label htmlFor="register-mobile">Mobile <span className="auth-label-note">(required)</span></label>
                <input
                  id="register-mobile"
                  type="text"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  className="auth-input"
                  placeholder="10-digit mobile number"
                  required
                  autoComplete="tel"
                />
              </div>
              <div className="auth-field">
                <label htmlFor="register-password">Password <span aria-hidden="true">*</span></label>
                <div className="auth-password-field">
                  <input
                    id="register-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className="auth-input"
                    required
                    aria-label="Password"
                    placeholder="Choose a strong password"
                    autoComplete="new-password"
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
              <div className="auth-field">
                <label htmlFor="register-password-hint">Password hint <span aria-hidden="true">*</span></label>
                <input
                  id="register-password-hint"
                  type="text"
                  name="passwordHint"
                  value={form.passwordHint}
                  onChange={handleChange}
                  className="auth-input"
                  required
                  placeholder="A hint to help you remember"
                />
              </div>
              <div className="auth-field">
                <label htmlFor="register-invitation">Invitation code <span className="auth-label-note">(optional)</span></label>
                <input
                  id="register-invitation"
                  type="text"
                  name="invitationCode"
                  value={form.invitationCode}
                  onChange={handleChange}
                  className="auth-input"
                  placeholder="Enter friend's referral code"
                />
                <p className="auth-field-hint">Use a referral code to get a discount on your first order.</p>
              </div>
              <button
                type="submit"
                disabled={isSendingOtp}
                className="auth-submit"
              >
                <span>{isSendingOtp ? 'Sending OTP...' : 'Send verification code'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>

            {verificationMessage && !emailVerified && (
              <form onSubmit={handleVerifyEmailOtp} className="auth-form auth-form--otp">
                <div className="auth-field">
                  <label htmlFor="register-email-otp">Email verification code</label>
                  <input
                    id="register-email-otp"
                    type="text"
                    value={emailOtp}
                    onChange={(e) => setEmailOtp(e.target.value)}
                    className="auth-input"
                    placeholder="6-digit OTP"
                    maxLength={6}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isVerifyingOtp}
                  className="auth-submit"
                >
                  <span>{isVerifyingOtp ? 'Verifying...' : 'Verify email'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}

            {emailVerified && (
              <div className="auth-verified-section">
                <div className="auth-alert auth-alert--success" role="status">
                  Email verified successfully. Complete registration to create your account.
                </div>
                <button
                  type="button"
                  onClick={handleCompleteRegistration}
                  disabled={isRegistering}
                  className="auth-submit"
                >
                  <span>{isRegistering ? 'Registering...' : 'Complete registration'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            )}

            <p className="auth-card-links auth-card-links--register">
              Already have an account?{' '}
              <Link href="/login" className="auth-text-link auth-text-link--strong">Sign in</Link>
            </p>
          </>
        )}
        </section>
      </div>
      {isLoading && <TechLoading compact message="Completing your request..." />}
    </main>
  );
}

