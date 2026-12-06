import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  BedDoubleIcon,
  CalendarIcon,
  CheckCircleIcon,
  CloseIcon,
  DatabaseIcon,
  ExternalLinkIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MapPinIcon,
  MenuIcon,
  RefreshCwIcon,
  SearchIcon,
  ShieldCheckIcon,
  SunIcon,
} from '../components/Icons';
import { accommodationGroups } from '../data/accommodations';
import { dayTourOptions } from '../data/dayTourOptions';
import { galleryItems } from '../data/galleryItems';
import { getSystemStatus } from '../services/admin';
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
    detail: 'Five overnight/tent stays, two day-tour options, and five gallery slots.',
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

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStay, setSelectedStay] = useState(null);

  const [systemStatus, setSystemStatus] = useState({
    loading: true,
    api: null,
    database: null,
    checkedAt: null,
  });

  const allAccommodations = useMemo(
    () =>
      accommodationGroups.flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          groupId: group.id,
          groupTitle: group.title,
        })),
      ),
    [],
  );

  const filteredAccommodations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allAccommodations.filter((item) => {
      const matchesCategory =
        categoryFilter === 'all' || item.groupId === categoryFilter;
      if (!matchesCategory) return false;
      if (!query) return true;

      const searchable = [
        item.name,
        item.groupTitle,
        item.description,
        item.capacity,
        item.extraCharge,
        item.priceUnit,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [allAccommodations, categoryFilter, searchQuery]);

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

  useEffect(() => {
    if (!selectedStay) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedStay(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStay]);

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
              badgeText = String(dayTourOptions.length);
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
                aria-label="Property and system metrics"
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
                    Across {accommodationGroups.length} published categories
                  </p>
                </article>

                <article className="admin-kpi-card">
                  <div className="admin-kpi-head">
                    <span>Day-Tour Options</span>
                    <SunIcon size={17} />
                  </div>
                  <p className="admin-kpi-value tabular-nums">
                    {dayTourOptions.length}
                  </p>
                  <p className="admin-kpi-meta">
                    From ₱50 photo pass to ₱100 day tour
                  </p>
                </article>

                <article className="admin-kpi-card">
                  <div className="admin-kpi-head">
                    <span>Gallery Showcase Slots</span>
                    <CalendarIcon size={17} />
                  </div>
                  <p className="admin-kpi-value tabular-nums">
                    {galleryItems.length}
                  </p>
                  <p className="admin-kpi-meta">
                    Curated campsite &amp; cabin sections
                  </p>
                </article>

                <article className="admin-kpi-card">
                  <div className="admin-kpi-head">
                    <span>Backend &amp; Database</span>
                    <DatabaseIcon size={17} />
                  </div>
                  <p className="admin-kpi-value">
                    {systemStatus.loading
                      ? 'Checking'
                      : isBackendHealthy
                        ? 'Online'
                        : 'Attention'}
                  </p>
                  <p className="admin-kpi-meta">
                    {systemStatus.loading
                      ? 'Querying /api/health...'
                      : `API: ${systemStatus.api?.detail || 'unknown'} · DB: ${
                          systemStatus.database?.detail || 'unknown'
                        }`}
                  </p>
                </article>
              </section>

              <div className="admin-overview-grid">
                <section className="admin-panel">
                  <div className="admin-panel-header">
                    <div>
                      <h2>Published rate schedule</h2>
                      <p>
                        Live catalog values sourced from{' '}
                        <code>accommodations.js</code> and{' '}
                        <code>dayTourOptions.js</code>.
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
            <div className="admin-stack">
              <section className="admin-panel">
                <div className="admin-toolbar">
                  <div
                    className="admin-filter-group"
                    role="group"
                    aria-label="Filter by accommodation category"
                  >
                    <button
                      type="button"
                      className={`admin-filter-btn ${
                        categoryFilter === 'all' ? 'is-active' : ''
                      }`}
                      onClick={() => setCategoryFilter('all')}
                    >
                      All ({allAccommodations.length})
                    </button>
                    {accommodationGroups.map((group) => (
                      <button
                        key={group.id}
                        type="button"
                        className={`admin-filter-btn ${
                          categoryFilter === group.id ? 'is-active' : ''
                        }`}
                        onClick={() => setCategoryFilter(group.id)}
                      >
                        {group.title} ({group.items.length})
                      </button>
                    ))}
                  </div>

                  <div className="admin-search-box">
                    <SearchIcon size={15} className="admin-search-icon" />
                    <label htmlFor="accommodation-search" className="sr-only">
                      Search accommodations
                    </label>
                    <input
                      id="accommodation-search"
                      type="search"
                      placeholder="Search stays, capacity, or notes..."
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                    />
                  </div>
                </div>

                {filteredAccommodations.length === 0 ? (
                  <div className="admin-empty-state">
                    <p>No accommodations match your current filter.</p>
                    <button
                      type="button"
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                      onClick={() => {
                        setCategoryFilter('all');
                        setSearchQuery('');
                      }}
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Stay</th>
                          <th>Category</th>
                          <th>Rate</th>
                          <th>Capacity &amp; Extras</th>
                          <th className="admin-col-action">Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAccommodations.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="admin-stay-cell">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="admin-stay-thumb"
                                />
                                <div>
                                  <strong className="admin-cell-strong">
                                    {item.name}
                                  </strong>
                                  <p className="admin-stay-desc">
                                    {item.description}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="admin-tag">
                                {item.groupTitle}
                              </span>
                            </td>
                            <td className="tabular-nums admin-cell-rate">
                              {formatPeso(item.price)}{' '}
                              <span className="admin-cell-unit">
                                {item.priceUnit}
                              </span>
                            </td>
                            <td>
                              <div className="admin-chips">
                                {item.capacity && (
                                  <span className="admin-chip">
                                    {item.capacity}
                                  </span>
                                )}
                                {item.extraCharge && (
                                  <span className="admin-chip is-highlight">
                                    {item.extraCharge}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="admin-col-action">
                              <button
                                type="button"
                                className="admin-btn admin-btn-secondary admin-btn-sm"
                                onClick={() => setSelectedStay(item)}
                              >
                                Inspect
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="admin-panel-footer">
                  <p>
                    Read-only catalog preview synced with{' '}
                    <code>src/data/accommodations.js</code>. Database-backed
                    rate editing will connect to the <code>Accommodation</code>{' '}
                    table in a later phase.
                  </p>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'day-tours' && (
            <div className="admin-stack">
              <section className="admin-daytour-grid">
                {dayTourOptions.map((option) => (
                  <article key={option.id} className="admin-panel">
                    <div className="admin-daytour-head">
                      <span className="admin-tag is-ochre">
                        {option.duration}
                      </span>
                      <p className="admin-daytour-price tabular-nums">
                        {formatPeso(option.price)}
                      </p>
                    </div>
                    <h2 className="admin-daytour-title">{option.name}</h2>
                    <p className="admin-daytour-desc">{option.description}</p>
                    <p className="admin-daytour-note">{option.note}</p>
                  </article>
                ))}
              </section>

              <section className="admin-panel">
                <div className="admin-panel-header">
                  <div>
                    <h2>Day-visit catalog notes</h2>
                    <p>
                      Maintained in <code>src/data/dayTourOptions.js</code> and
                      modeled in the <code>DayTourOption</code> PostgreSQL
                      table.
                    </p>
                  </div>
                </div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Option</th>
                        <th>Duration</th>
                        <th>Rate</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dayTourOptions.map((option) => (
                        <tr key={option.id}>
                          <td>
                            <code>{option.id}</code>
                          </td>
                          <td className="admin-cell-strong">{option.name}</td>
                          <td>{option.duration}</td>
                          <td className="tabular-nums admin-cell-rate">
                            {formatPeso(option.price)}
                          </td>
                          <td className="admin-cell-muted">
                            {option.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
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

      {selectedStay && (
        <div
          className="admin-modal-overlay"
          role="presentation"
          onClick={() => setSelectedStay(null)}
        >
          <section
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stay-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <span className="admin-tag">{selectedStay.groupTitle}</span>
                <h2 id="stay-dialog-title">{selectedStay.name}</h2>
              </div>
              <button
                type="button"
                className="admin-modal-close"
                onClick={() => setSelectedStay(null)}
                aria-label="Close details dialog"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="admin-modal-image-wrap">
              <img src={selectedStay.image} alt={selectedStay.name} />
            </div>

            <div className="admin-modal-body">
              <p>{selectedStay.description}</p>

              <dl className="admin-modal-specs">
                <div>
                  <dt>Published rate</dt>
                  <dd className="tabular-nums">
                    {formatPeso(selectedStay.price)} ({selectedStay.priceUnit})
                  </dd>
                </div>
                <div>
                  <dt>Guest capacity</dt>
                  <dd>{selectedStay.capacity || 'Flexible / Bring own tent'}</dd>
                </div>
                <div>
                  <dt>Additional charges</dt>
                  <dd>{selectedStay.extraCharge || 'None specified'}</dd>
                </div>
                <div>
                  <dt>Catalog ID</dt>
                  <dd>
                    <code>{selectedStay.id}</code>
                  </dd>
                </div>
              </dl>

              {selectedStay.id === 'own-tent' && (
                <p className="admin-modal-note">
                  Note: Per product documentation, the ₱300 tent base rate
                  pricing basis (per night vs. per stay) still requires business
                  confirmation.
                </p>
              )}
            </div>

            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                onClick={() => setSelectedStay(null)}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
