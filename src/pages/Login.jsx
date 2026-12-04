import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  MapPinIcon,
} from '../components/Icons';
import '../styles/login.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_TITLE =
  'Camp J Homes — Cabins, Camping & Day Tours in Malaybalay';

function validateFields({ email, password }) {
  const nextErrors = {};
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    nextErrors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    nextErrors.email = 'Enter a valid email address.';
  }

  if (!password) {
    nextErrors.password = 'Enter your password.';
  } else if (password.length < 6) {
    nextErrors.password = 'Password must be at least 6 characters.';
  }

  return nextErrors;
}

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [showRecoveryNote, setShowRecoveryNote] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  useEffect(() => {
    document.title = 'Sign in — Camp J Homes';
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  function handleEmailChange(event) {
    const value = event.target.value;
    setEmail(value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  }

  function handlePasswordChange(event) {
    const value = event.target.value;
    setPassword(value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateFields({ email, password });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Frontend preview until authentication backend is connected.
    setErrors({});
    setShowRecoveryNote(false);
    setSubmittedEmail(email.trim());
  }

  function handleResetPreview() {
    setSubmittedEmail('');
    setPassword('');
    setShowPassword(false);
  }

  return (
    <main className="login-page">
      <aside className="login-visual" aria-label="Camp J Homes overview">
        <div className="login-visual-header">
          <Link
            to="/"
            className="login-brand"
            aria-label="Camp J Homes home"
          >
            <img src={logo} alt="Camp J Homes" width="152" height="85" />
          </Link>
        </div>

        <div className="login-visual-body">
          <p className="login-location">
            <MapPinIcon size={15} />
            Malaybalay City, Bukidnon
          </p>
          <h2>Manage your stays and day visits</h2>
          <p>
            Sign in to view reservation details, check cabin and tent pitches,
            or follow up on your group booking.
          </p>

          <dl className="login-facts">
            <div>
              <dt className="login-fact-label">Overnight stays</dt>
              <dd className="login-fact-value tabular-nums">
                From ₱300 – ₱4,500
              </dd>
            </div>
            <div>
              <dt className="login-fact-label">Day visits</dt>
              <dd className="login-fact-value tabular-nums">₱50 – ₱100</dd>
            </div>
          </dl>
        </div>
      </aside>

      <section className="login-panel" aria-labelledby="login-heading">
        <div className="login-topbar">
          <Link to="/" className="login-mobile-brand">
            Camp J Homes
          </Link>
          <Link to="/" className="login-back-link">
            <ArrowLeftIcon size={16} />
            Back to home
          </Link>
        </div>

        <div className="login-form-wrap">
          <div className="login-heading">
            <span className="login-eyebrow">Account access</span>
            <h1 id="login-heading">Sign in to Camp J Homes</h1>
            <p>
              Enter your email address and password to continue to your booking
              account.
            </p>
          </div>

          {submittedEmail ? (
            <div className="login-notice" role="status">
              <strong>Sign-in preview received</strong>
              <p>
                Authentication is currently a frontend preview for{' '}
                <span>{submittedEmail}</span> and is not connected to live
                account verification yet. To confirm or follow up on a stay,
                please reach out through the inquiry section or Facebook
                Messenger.
              </p>
              <div className="login-notice-actions">
                <button
                  type="button"
                  className="login-secondary-button"
                  onClick={handleResetPreview}
                >
                  Use a different account
                </button>
                <Link to="/" className="login-secondary-button">
                  Return to home
                </Link>
              </div>
            </div>
          ) : (
            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="login-field">
                <label htmlFor="login-email">Email address</label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={handleEmailChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'login-email-error' : undefined
                  }
                  required
                />
                {errors.email && (
                  <p
                    id="login-email-error"
                    className="login-field-error"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="login-field">
                <div className="login-label-row">
                  <label htmlFor="login-password">Password</label>
                  <button
                    type="button"
                    className="login-inline-action"
                    onClick={() => setShowRecoveryNote((open) => !open)}
                    aria-expanded={showRecoveryNote}
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="login-input-wrap">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={handlePasswordChange}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'login-password-error' : undefined
                    }
                    required
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    aria-pressed={showPassword}
                  >
                    {showPassword ? (
                      <EyeOffIcon size={18} />
                    ) : (
                      <EyeIcon size={18} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p
                    id="login-password-error"
                    className="login-field-error"
                    role="alert"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {showRecoveryNote && (
                <div className="login-notice" role="status">
                  <strong>Password recovery</strong>
                  <p>
                    Self-service password resets will be enabled once account
                    authentication is connected. For active bookings, contact
                    Camp J Homes on Facebook Messenger.
                  </p>
                </div>
              )}

              <label className="login-checkbox-row">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Keep me signed in on this device</span>
              </label>

              <button type="submit" className="login-submit">
                Sign in
                <ArrowRightIcon size={16} />
              </button>

              <p className="login-helper-note">
                Frontend preview — live account authentication will be enabled
                when the booking backend is connected.
              </p>
            </form>
          )}

          <div className="login-footer">
            <p>Planning a stay or day tour?</p>
            <a href="/#contact">
              Send a booking inquiry
              <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
