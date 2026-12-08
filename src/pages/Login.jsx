import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  MapPinIcon,
} from "../components/Icons";
import { loginAdmin } from "../services/auth";
import "../styles/login.css";

const DEFAULT_TITLE =
  "Camp J Homes — Cabins, Camping & Day Tours in Malaybalay";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showRecoveryNote, setShowRecoveryNote] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Administrator sign in — Camp J Homes";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage("Enter your email address and password.");
      return;
    }

    setIsSubmitting(true);

    try {
      await loginAdmin({ email: email.trim(), password });
      navigate("/admin", { replace: true });
    } catch (error) {
      setErrorMessage(error.message || "Unable to sign in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-page">
      <aside className="login-visual" aria-label="Camp J Homes overview">
        <div className="login-visual-header">
          <Link to="/" className="login-brand" aria-label="Camp J Homes home">
            <img src={logo} alt="Camp J Homes" width="152" height="85" />
          </Link>
        </div>

        <div className="login-visual-body">
          <p className="login-location">
            <MapPinIcon size={15} />
            Malaybalay City, Bukidnon
          </p>
          <h2>Camp J Homes administration</h2>
          <p>
            Sign in with your administrator account to manage the Camp J Homes
            booking system.
          </p>

          <dl className="login-facts">
            <div>
              <dt className="login-fact-label">Administrator access</dt>
              <dd className="login-fact-value">Authorized accounts only</dd>
            </div>
            <div>
              <dt className="login-fact-label">Want an Access?</dt>
              <dd className="login-fact-value">Contact administrator</dd>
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
            <h1 id="login-heading">Sign in to the admin panel</h1>
            <p>
              Enter the email address and password assigned to your
              administrator account.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="login-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="username"
                placeholder="admin@example.com"
                value={email}
                aria-invalid={Boolean(errorMessage && !email.trim())}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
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
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  aria-invalid={Boolean(errorMessage && !password)}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOffIcon size={18} />
                  ) : (
                    <EyeIcon size={18} />
                  )}
                </button>
              </div>
            </div>

            {errorMessage && (
              <div className="login-notice" role="alert">
                <strong>Sign-in unsuccessful</strong>
                <p>{errorMessage}</p>
              </div>
            )}

            {showRecoveryNote && (
              <div className="login-notice" role="status">
                <strong>Password recovery</strong>
                <p>
                  Administrator password recovery is not available yet. The
                  account password must be reset through the server-side admin
                  process.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
              {!isSubmitting && <ArrowRightIcon size={16} />}
            </button>

            <p className="login-helper-note">
              This area is restricted to administrator accounts.
            </p>
          </form>

          <div className="login-footer">
            <p>Need to view the public website?</p>
            <Link to="/">
              Return to Camp J Homes
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
