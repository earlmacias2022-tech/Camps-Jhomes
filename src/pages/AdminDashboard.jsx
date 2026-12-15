import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  BedDoubleIcon,
  CalendarIcon,
  CheckCircleIcon,
  CloseIcon,
  ExternalLinkIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MapPinIcon,
  MenuIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  SunIcon,
} from '../components/Icons';
import AdminAccommodationManager from '../components/AdminAccommodationManager';
import AdminDayTourManager from '../components/AdminDayTourManager';
import { accommodationCategories } from '../data/accommodationCategories';
import { getSystemStatus } from '../services/admin';
import { getAdminDayTours } from '../services/dayTours';
import { checkAdminAccess, logoutAdmin } from '../services/auth';
import '../styles/admin.css';

const DEFAULT_TITLE =
  'Camp J Homes — Cabins, Camping & Day Tours in Malaybalay';

const NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Dashboard overview',
    subtitle:
      'Summary of Camp J Homes published rates, catalog items, and live server health.',
    icon: LayoutDashboardIcon,
  },
  {
    id: 'accommodations',
    label: 'Accommodations',
    title: 'Overnight & camping catalog',
    subtitle:
      'Published stays, guest capacities, and additional-person charges from the catalog.',
    icon: BedDoubleIcon,
  },
  {
    id: 'day-tours',
    label: 'Day Tours',
    title: 'Day-tour & photo rates',
    subtitle:
      'Daytime visitor passes and short photo-visit options currently offered.',
    icon: SunIcon,
  },
  {
    id: 'bookings',
    label: 'Bookings',
    title: 'Bookings & inquiries',
    subtitle:
      'Reservation workflow status and planned next-phase booking capabilities.',
    icon: CalendarIcon,
  },
  {
    id: 'system',
    label: 'System & Security',
    title: 'System & session status',
    subtitle:
      'Live API and PostgreSQL health checks along with administrator session controls.',
    icon: ShieldCheckIcon,
  },
];

const ROADMAP_ITEMS = [
  {
    title: 'Administrator authentication & RBAC',
    detail: 'Protected server sessions with ADMIN role verification.',
    status: 'active',
    statusLabel: 'Active',
  },
  {
    title: 'PostgreSQL schema & health monitoring',
    detail: 'User, UserSession, Accommodation, and DayTourOption tables defined.',
    status: 'active',
    statusLabel: 'Active',
  },
  {
    title: 'Public showcase & rate catalog',
    detail: 'Accommodation and day-tour catalogs load from PostgreSQL; gallery assets remain frontend data.',
    status: 'active',
    statusLabel: 'Active',
  },
  {
    title: 'Online booking & availability engine',
    detail: 'Date selection, conflict checks, and reservation approvals.',
    status: 'planned',
    statusLabel: 'Planned',
  },
  {
    title: 'Persistent inquiry inbox',
    detail: 'Store and reply to website contact form submissions.',
    status: 'planned',
    statusLabel: 'Planned',
  },
];

function formatPeso(amount) {
  return `₱${Number(amount).toLocaleString('en-PH')}`;
}

function formatCheckedTime(isoString) {
  if (!isoString) return 'Not checked yet';
  try {
    return new Date(isoString).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return 'Just now';
  }
}

function AdminDashboard() {
  const navigate = useNavigate();
  const [accessState, setAccessState] = useState('checking');
  const [errorMessage, setErrorMessage] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [catalogAccommodations, setCatalogAccommodations] = useState([]);
  const [dayTourOptions, setDayTourOptions] = useState([]);


  const [systemStatus, setSystemStatus] = useState({
    loading: true,
    api: null,
    database: null,
    checkedAt: null,
  });

  const allAccommodations = catalogAccommodations;

  const refreshSystemStatus = useCallback(async () => {
    setSystemStatus((prev) => ({ ...prev, loading: true }));
    const result = await getSystemStatus();
    setSystemStatus({
      loading: false,
      api: result.api,
      database: result.database,
      checkedAt: result.checkedAt,
    });
  }, []);

  useEffect(() => {
    document.title = 'Admin dashboard — Camp J Homes';
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    checkAdminAccess()
      .then(async () => {
        if (!isMounted) return;
        setAccessState('authorized');
        getAdminDayTours()
          .then((options) => { if (isMounted) setDayTourOptions(options); })
          .catch(() => {});
        const status = await getSystemStatus();
        if (isMounted) {
          setSystemStatus({
            loading: false,
            api: status.api,
            database: status.database,
            checkedAt: status.checkedAt,
          });
        }
      })
      .catch((error) => {
        if (!isMounted) return;

        if (
          error.message === 'Authentication required.' ||
          error.message === 'Session is invalid or expired.'
        ) {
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
    setErrorMessage('');
    setIsSigningOut(true);
    try {
      await logoutAdmin();
      navigate('/login', { replace: true });
    } catch (error) {
      setErrorMessage(error.message || 'Unable to sign out.');
      setIsSigningOut(false);
    }
  }

  function handleSelectTab(tabId) {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  }

  const currentNav =
    NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  if (accessState === 'checking') {
    return (
      <main className="admin-gate">
        <section className="admin-gate-card" aria-live="polite">
          <span className="admin-eyebrow">Camp J Homes · Administration</span>
          <h1>Checking administrator access</h1>
          <p>
            Verifying your server session and administrator permissions before
            loading the console.
          </p>
          <div className="admin-progress-track" aria-hidden="true">
            <div className="admin-progress-bar" />
          </div>
        </section>
      </main>
    );
  }

  if (accessState === 'denied') {
    return (
      <main className="admin-gate">
        <section className="admin-gate-card" role="alert">
          <span className="admin-eyebrow">Access restricted</span>
          <h1>Administrator access required</h1>
          <p>
            {errorMessage ||
              'Your current session does not have permission to view this dashboard.'}
          </p>
          <div className="admin-gate-actions">
            <button
              type="button"
              className="admin-btn admin-btn-primary"
              onClick={() => navigate('/login')}
            >
              Return to sign in
            </button>
            <Link to="/" className="admin-btn admin-btn-secondary">
              <ArrowLeftIcon size={16} />
              Back to public site
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const isBackendHealthy =
    systemStatus.api?.ok && systemStatus.database?.ok;

  return (
    <div className="admin-shell">
      {mobileMenuOpen && (
        <div
          className="admin-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`admin-sidebar ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Admin navigation"
      >
        <div className="admin-sidebar-top">
          <div className="admin-brand-row">
            <Link
              to="/"
              className="admin-brand"
              aria-label="Camp J Homes public home"
            >
              <img src={logo} alt="Camp J Homes" width="132" height="74" />
            </Link>
            <button
              type="button"
              className="admin-mobile-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <CloseIcon size={18} />
            </button>
          </div>
          <p className="admin-location">
            <MapPinIcon size={14} />
            Malaybalay City, Bukidnon
          </p>
        </div>

        <nav className="admin-nav" aria-label="Dashboard sections">
          <span className="admin-nav-label">Workspace</span>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            let badgeText = null;
            if (item.id === 'accommodations') {
              badgeText = String(allAccommodations.length);
            } else if (item.id === 'day-tours') {
              badgeText = '2';
            } else if (item.id === 'bookings') {
              badgeText = 'Planned';
            }

            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-item ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelectTab(item.id)}
              >
                <span className="admin-nav-item-main">
                  <Icon size={17} />
                  <span>{item.label}</span>
                </span>
                {badgeText && (
                  <span
                    className={`admin-nav-badge ${
                      item.id === 'bookings' ? 'is-muted' : ''
                    }`}
                  >
                    {badgeText}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-session-box">
            <span className="admin-session-dot" aria-hidden="true" />
            <div>
              <strong>Admin role verified</strong>
              <span>Protected server session</span>
            </div>
          </div>

          <Link to="/" className="admin-sidebar-link">
            <ExternalLinkIcon size={15} />
            View public website
          </Link>

          <button
            type="button"
            className="admin-signout-btn"
            onClick={handleLogout}
            disabled={isSigningOut}
          >
            <LogOutIcon size={16} />
            {isSigningOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </aside>

      <div className="admin-main-column">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-trigger"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <MenuIcon size={18} />
            </button>
            <div>
              <p className="admin-breadcrumb">
                Camp J Homes / Admin / {currentNav.label}
              </p>
              <h1 className="admin-page-title">{currentNav.title}</h1>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button
              type="button"
              className={`admin-status-pill ${
                systemStatus.loading
                  ? 'is-checking'
                  : isBackendHealthy
                    ? 'is-ok'
                    : 'is-warn'
              }`}
              onClick={() => handleSelectTab('system')}
              title="View live API and database health"
            >
              <span className="admin-status-indicator" aria-hidden="true" />
              {systemStatus.loading
                ? 'Checking server...'
                : isBackendHealthy
                  ? 'API & DB connected'
                  : 'Check server status'}
            </button>

            <Link to="/" className="admin-btn admin-btn-secondary admin-btn-sm">
              <ExternalLinkIcon size={15} />
              <span className="admin-hide-xs">Public site</span>
            </Link>
          </div>
        </header>

        <main className="admin-content">
          <p className="admin-section-subtitle">{currentNav.subtitle}</p>

          {errorMessage && (
            <div className="admin-alert" role="alert">
              <AlertCircleIcon size={18} />
              <div>
                <strong>Action could not be completed</strong>
                <p>{errorMessage}</p>
              </div>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="admin-stack">
              <section
                className="admin-kpi-grid"
                aria-label="Published Camp J Homes catalog"
              >
                <article className="admin-kpi-card">
                  <div className="admin-kpi-head">
                    <span>Overnight &amp; Tent Stays</span>
                    <BedDoubleIcon size={17} />
                  </div>
                  <p className="admin-kpi-value tabular-nums">
                    {allAccommodations.length}
                  </p>
                  <p className="admin-kpi-meta">
                    Across {accommodationCategories.length} published categories
                  </p>
                </article>

                <article className="admin-kpi-card">
                  <div className="admin-kpi-head">
                    <span>Day-Tour Options</span>
                    <SunIcon size={17} />
                  </div>
                  <p className="admin-kpi-value tabular-nums">
                    2
                  </p>
                  <p className="admin-kpi-meta">
                    {dayTourOptions.length ? `${formatPeso(Math.min(...dayTourOptions.map((option) => option.price)))}–${formatPeso(Math.max(...dayTourOptions.map((option) => option.price)))} current rates` : 'Loading current rates'}
                  </p>
                </article>
              </section>

              <section
                className="admin-booking-notice"
                aria-labelledby="booking-ready-title"
              >
                <div>
                  <span className="admin-badge is-neutral">
                    Booking workflow planned
                  </span>
                  <h2 id="booking-ready-title">
                    Booking requests are not connected yet
                  </h2>
                  <p>
                    There are no guest reservations or inquiries stored in this
                    dashboard. Current booking requests are handled through
                    Camp J Homes Messenger.
                  </p>
                </div>
                <button
                  type="button"
                  className="admin-btn admin-btn-secondary"
                  onClick={() => handleSelectTab('bookings')}
                >
                  View booking status
                </button>
              </section>

              <div className="admin-overview-grid">
                <section className="admin-panel">
                  <div className="admin-panel-header">
                    <div>
                      <h2>Published rate schedule</h2>
                      <p>
                        Accommodation and day-tour rates are loaded from PostgreSQL.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                      onClick={() => handleSelectTab('accommodations')}
                    >
                      Manage view
                    </button>
                  </div>

                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Option</th>
                          <th>Rate</th>
                          <th>Capacity / Terms</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allAccommodations.length === 0 && (
                          <tr>
                            <td className="admin-cell-muted" colSpan={4}>
                              No accommodations have been added yet. Use Manage view to create the first one.
                            </td>
                          </tr>
                        )}
                        {allAccommodations.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <span className="admin-tag">
                                {item.groupTitle}
                              </span>
                            </td>
                            <td className="admin-cell-strong">{item.name}</td>
                            <td className="tabular-nums admin-cell-rate">
                              {formatPeso(item.price)}{' '}
                              <span className="admin-cell-unit">
                                {item.priceUnit}
                              </span>
                            </td>
                            <td className="admin-cell-muted">
                              {[item.capacity, item.extraCharge]
                                .filter(Boolean)
                                .join(' · ') || 'Standard rate'}
                            </td>
                          </tr>
                        ))}
                        {dayTourOptions.map((option) => (
                          <tr key={option.id}>
                            <td>
                              <span className="admin-tag is-ochre">
                                Day Visit
                              </span>
                            </td>
                            <td className="admin-cell-strong">{option.name}</td>
                            <td className="tabular-nums admin-cell-rate">
                              {formatPeso(option.price)}{' '}
                              <span className="admin-cell-unit">
                                {option.duration}
                              </span>
                            </td>
                            <td className="admin-cell-muted">{option.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="admin-panel">
                  <div className="admin-panel-header">
                    <div>
                      <h2>Implementation status</h2>
                      <p>Current capabilities vs. upcoming booking phases.</p>
                    </div>
                  </div>

                  <ul className="admin-checklist">
                    {ROADMAP_ITEMS.map((step) => (
                      <li key={step.title} className="admin-checklist-item">
                        <div className="admin-checklist-top">
                          <strong>{step.title}</strong>
                          <span
                            className={`admin-badge ${
                              step.status === 'active'
                                ? 'is-success'
                                : 'is-neutral'
                            }`}
                          >
                            {step.statusLabel}
                          </span>
                        </div>
                        <p>{step.detail}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          )}

          {activeTab === 'accommodations' && (
            <AdminAccommodationManager onItemsChange={setCatalogAccommodations} />
          )}

          {activeTab === 'day-tours' && (
            <AdminDayTourManager options={dayTourOptions} onOptionsChange={setDayTourOptions} />
          )}

          {activeTab === 'bookings' && (
            <div className="admin-stack">
              <section className="admin-panel admin-roadmap-panel">
                <div className="admin-roadmap-header">
                  <span className="admin-badge is-neutral">
                    Planned Feature · Backend Pending
                  </span>
                  <h2>Online booking &amp; inquiry management</h2>
                  <p>
                    No bookings or guest inquiries are stored in the database
                    yet. Until the booking API and availability tables are
                    implemented, guests are directed to the official Camp J
                    Homes Facebook Messenger channel for reservation requests.
                  </p>
                </div>

                <div className="admin-roadmap-columns">
                  <div className="admin-info-card">
                    <h3>Planned admin capabilities</h3>
                    <ul>
                      <li>
                        Review incoming overnight cabin, house, family package,
                        and tent reservations
                      </li>
                      <li>
                        Verify date availability and prevent overlapping unit
                        bookings
                      </li>
                      <li>
                        Confirm or decline booking requests and update stay
                        status
                      </li>
                      <li>
                        View and respond to inquiries submitted from the public
                        contact section
                      </li>
                    </ul>
                  </div>

                  <div className="admin-info-card">
                    <h3>Current inquiry channel</h3>
                    <p>
                      The public website&apos;s contact section currently shows
                      a local preview confirmation and directs visitors to
                      message Camp J Homes directly on Facebook Messenger.
                    </p>
                    <div className="admin-inline-actions">
                      <Link
                        to="/#contact"
                        className="admin-btn admin-btn-primary admin-btn-sm"
                      >
                        <ExternalLinkIcon size={15} />
                        Open public contact section
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="admin-stack">
              <section className="admin-panel">
                <div className="admin-panel-header">
                  <div>
                    <h2>Live backend diagnostics</h2>
                    <p>
                      Last checked: {formatCheckedTime(systemStatus.checkedAt)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="admin-btn admin-btn-secondary admin-btn-sm"
                    onClick={refreshSystemStatus}
                    disabled={systemStatus.loading}
                  >
                    <RefreshCwIcon size={15} />
                    {systemStatus.loading ? 'Refreshing...' : 'Refresh checks'}
                  </button>
                </div>

                <div className="admin-health-grid">
                  <article className="admin-health-card">
                    <div className="admin-health-title">
                      <strong>Express API</strong>
                      <span
                        className={`admin-badge ${
                          systemStatus.api?.ok ? 'is-success' : 'is-error'
                        }`}
                      >
                        {systemStatus.loading
                          ? 'Checking'
                          : systemStatus.api?.ok
                            ? 'Healthy'
                            : 'Unavailable'}
                      </span>
                    </div>
                    <p className="admin-health-endpoint">
                      <code>GET /api/health</code>
                    </p>
                    <p className="admin-health-detail">
                      Response: {systemStatus.api?.detail || 'pending'}
                    </p>
                  </article>

                  <article className="admin-health-card">
                    <div className="admin-health-title">
                      <strong>PostgreSQL Pool</strong>
                      <span
                        className={`admin-badge ${
                          systemStatus.database?.ok ? 'is-success' : 'is-error'
                        }`}
                      >
                        {systemStatus.loading
                          ? 'Checking'
                          : systemStatus.database?.ok
                            ? 'Connected'
                            : 'Unavailable'}
                      </span>
                    </div>
                    <p className="admin-health-endpoint">
                      <code>GET /api/health/db</code>
                    </p>
                    <p className="admin-health-detail">
                      Status: {systemStatus.database?.detail || 'pending'}
                    </p>
                  </article>

                  <article className="admin-health-card">
                    <div className="admin-health-title">
                      <strong>Admin Role Guard</strong>
                      <span className="admin-badge is-success">
                        <CheckCircleIcon size={13} />
                        Verified
                      </span>
                    </div>
                    <p className="admin-health-endpoint">
                      <code>GET /api/admin/access-check</code>
                    </p>
                    <p className="admin-health-detail">
                      Session authenticated with <code>ADMIN</code> role.
                    </p>
                  </article>
                </div>
              </section>

              <section className="admin-panel">
                <div className="admin-panel-header">
                  <div>
                    <h2>Session &amp; security policy</h2>
                    <p>
                      Administrator access is backed by HTTP-only session
                      cookies and server-side Argon2id password verification.
                    </p>
                  </div>
                </div>
                <div className="admin-security-row">
                  <p className="admin-cell-muted">
                    When you finish reviewing the dashboard, sign out to revoke
                    your active server session token.
                  </p>
                  <button
                    type="button"
                    className="admin-btn admin-btn-primary"
                    onClick={handleLogout}
                    disabled={isSigningOut}
                  >
                    <LogOutIcon size={16} />
                    {isSigningOut ? 'Signing out...' : 'Sign out now'}
                  </button>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>


    </div>
  );
}

export default AdminDashboard;
