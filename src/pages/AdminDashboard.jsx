import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkAdminAccess, logoutAdmin } from '../services/auth';
import '../styles/admin.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [accessState, setAccessState] = useState('checking');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    checkAdminAccess()
      .then(() => {
        if (isMounted) {
          setAccessState('authorized');
        }
      })
      .catch((error) => {
        if (!isMounted) return;

        if (error.message === 'Authentication required.' ||
            error.message === 'Session is invalid or expired.') {
          navigate('/login', { replace: true });
          return;
        }

        setErrorMessage(error.message);
        setAccessState('denied');
      });

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  async function handleLogout() {
    try {
      await logoutAdmin();
      navigate('/login', { replace: true });
    } catch (error) {
      setErrorMessage(error.message || 'Unable to sign out.');
    }
  }

  if (accessState === 'checking') {
    return (
      <main className="admin-page">
        <p>Checking administrator access...</p>
      </main>
    );
  }

  if (accessState === 'denied') {
    return (
      <main className="admin-page">
        <section className="admin-message">
          <h1>Access denied</h1>
          <p>{errorMessage || 'Administrator access is required.'}</p>
          <button type="button" onClick={() => navigate('/login')}>
            Return to sign in
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <section className="admin-message">
        <p className="admin-eyebrow">Camp J Homes</p>
        <h1>Administrator access verified</h1>
        <p>
          Your account is authenticated and has the administrator role. The
          dashboard interface and management features will be built in the
          next phase.
        </p>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        <button type="button" onClick={handleLogout}>
          Sign out
        </button>
      </section>
    </main>
  );
}

export default AdminDashboard;
