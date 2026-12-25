import React from "react";
import './index.css';

const Dashboard = () =>{
 return (<>
    {/* CSS-Only Sidebar State Checkboxes */}
  <input type="checkbox" id="tjd-sidebar-toggle" className="tjd-toggle-input" aria-label="Toggle sidebar navigation" />
  <input type="checkbox" id="tjd-sidebar-compact" className="tjd-toggle-input" aria-label="Toggle compact sidebar" />

  <div className="tjd-dashboard">
    {/* Backdrop for Mobile / Tablet Off-Canvas Drawer */}
    <label for="tjd-sidebar-toggle" className="tjd-sidebar-backdrop" aria-hidden="true"></label>

    {/* A. LEFT SIDEBAR */}
    <aside className="tjd-sidebar" aria-label="Primary Sidebar Navigation">
      <div className="tjd-sidebar-header">
        <a href="#dashboard" className="tjd-brand">
          <span className="tjd-brand-emblem" aria-hidden="true">
            <i className="bi bi-flower1"></i>
          </span>
          <span className="tjd-brand-text">
            <span className="tjd-brand-title">Telangana Jagruthi</span>
            <span className="tjd-brand-subtitle">Admin Portal</span>
          </span>
        </a>
        <label for="tjd-sidebar-toggle" className="tjd-sidebar-close" aria-label="Close sidebar">
          <i className="bi bi-x-lg"></i>
        </label>
      </div>

      <nav className="tjd-sidebar-menu">
        <div className="tjd-nav-group">
          <div className="tjd-nav-group-label">OVERVIEW</div>
          <ul className="tjd-nav-list">
            <li className="tjd-sidebar-item">
              <a href="#dashboard" className="tjd-nav-link tjd-active" aria-current="page">
                <i className="bi bi-speedometer2"></i>
                <span>Dashboard</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="tjd-nav-group">
          <div className="tjd-nav-group-label">ORGANIZATION</div>
          <ul className="tjd-nav-list">
            <li className="tjd-sidebar-item">
              <a href="#members" className="tjd-nav-link">
                <i className="bi bi-people"></i>
                <span>Members</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#volunteers" className="tjd-nav-link">
                <i className="bi bi-person-hearts"></i>
                <span>Volunteers</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#committees" className="tjd-nav-link">
                <i className="bi bi-diagram-3"></i>
                <span>Committees</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#districts" className="tjd-nav-link">
                <i className="bi bi-map"></i>
                <span>Districts</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#mandals" className="tjd-nav-link">
                <i className="bi bi-pin-map"></i>
                <span>Mandals</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="tjd-nav-group">
          <div className="tjd-nav-group-label">ACTIVITIES</div>
          <ul className="tjd-nav-list">
            <li className="tjd-sidebar-item">
              <a href="#events" className="tjd-nav-link">
                <i className="bi bi-calendar-event"></i>
                <span>Events</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#campaigns" className="tjd-nav-link">
                <i className="bi bi-megaphone"></i>
                <span>Campaigns</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#programs" className="tjd-nav-link">
                <i className="bi bi-collection"></i>
                <span>Programs</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#news" className="tjd-nav-link">
                <i className="bi bi-newspaper"></i>
                <span>News &amp; Updates</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="tjd-nav-group">
          <div className="tjd-nav-group-label">COMMUNITY</div>
          <ul className="tjd-nav-list">
            <li className="tjd-sidebar-item">
              <a href="#grievances" className="tjd-nav-link">
                <i className="bi bi-chat-square-text"></i>
                <span>Grievances</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#suggestions" className="tjd-nav-link">
                <i className="bi bi-lightbulb"></i>
                <span>Suggestions</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#announcements" className="tjd-nav-link">
                <i className="bi bi-broadcast"></i>
                <span>Announcements</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="tjd-nav-group">
          <div className="tjd-nav-group-label">ADMINISTRATION</div>
          <ul className="tjd-nav-list">
            <li className="tjd-sidebar-item">
              <a href="#reports" className="tjd-nav-link">
                <i className="bi bi-bar-chart-line"></i>
                <span>Reports</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#users" className="tjd-nav-link">
                <i className="bi bi-shield-lock"></i>
                <span>User Management</span>
              </a>
            </li>
            <li className="tjd-sidebar-item">
              <a href="#settings" className="tjd-nav-link">
                <i className="bi bi-gear"></i>
                <span>Settings</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Sidebar Footer: User Profile & Logout */}
      <div className="tjd-sidebar-footer">
        <div className="tjd-sidebar-user">
          <div className="tjd-avatar" aria-hidden="true">NL</div>
          <div className="tjd-sidebar-user-meta">
            <span className="tjd-sidebar-user-name">Nellutla L N Rao</span>
            <span className="tjd-sidebar-user-role">Administrator</span>
          </div>
        </div>
        <a href="#logout" className="tjd-logout-btn" aria-label="Logout">
          <i className="bi bi-box-arrow-right"></i>
          <span>Logout</span>
        </a>
      </div>
    </aside>

    {/* MAIN CONTENT SHELL */}
    <div className="tjd-main-content" id="dashboard">
      {/* B. TOP NAVIGATION */}
      <header className="tjd-topbar">
        <div className="tjd-topbar-left">
          <label for="tjd-sidebar-toggle" className="tjd-icon-btn tjd-mobile-trigger" aria-label="Open navigation menu">
            <i className="bi bi-list"></i>
          </label>
          <label for="tjd-sidebar-compact" className="tjd-icon-btn tjd-desktop-compact-btn" aria-label="Toggle compact sidebar">
            <i className="bi bi-layout-sidebar-inset"></i>
          </label>

          <div className="tjd-title-stack">
            <nav aria-label="Breadcrumb">
              <ol className="tjd-breadcrumb">
                <li className="tjd-breadcrumb-item"><a href="#dashboard">Home</a></li>
                <li className="tjd-breadcrumb-item"><a href="#dashboard">Overview</a></li>
                <li className="tjd-breadcrumb-item tjd-active" aria-current="page">Dashboard</li>
              </ol>
            </nav>
            <h1 className="tjd-page-title">Dashboard Overview</h1>
          </div>
        </div>

        <div className="tjd-topbar-right">
          {/* Search Field */}
          <form className="tjd-search-box" role="search" action="#search" method="get">
            <i className="bi bi-search" aria-hidden="true"></i>
            <input type="search" className="tjd-search-input" placeholder="Search members, districts, events..." 
                aria-label="Search dashboard" />
          </form>

          {/* Language Selector (CSS-Only Dropdown) */}
          <div className="tjd-dropdown">
            <input type="checkbox" id="tjd-lang-toggle" className="tjd-dropdown-toggle" />
            <label for="tjd-lang-toggle" className="tjd-lang-btn" aria-label="Select language">
              <i className="bi bi-translate"></i>
              <span className="tjd-lang-label">EN</span>
              <i className="bi bi-chevron-down tjd-chevron"></i>
            </label>
            <div className="tjd-dropdown-menu tjd-dropdown-menu-sm" role="menu">
              <a href="#lang-en" className="tjd-dropdown-item tjd-selected">English</a>
              <a href="#lang-te" className="tjd-dropdown-item">తెలుగు</a>
              <a href="#lang-ur" className="tjd-dropdown-item">اردو</a>
            </div>
          </div>

          {/* Notifications Dropdown (CSS-Only) */}
          <div className="tjd-dropdown">
            <input type="checkbox" id="tjd-notif-toggle" className="tjd-dropdown-toggle" />
            <label for="tjd-notif-toggle" className="tjd-icon-btn tjd-notif-btn" aria-label="Notifications">
              <i className="bi bi-bell"></i>
              <span className="tjd-notif-badge">4</span>
            </label>
            <div className="tjd-dropdown-menu tjd-dropdown-menu-lg" role="menu">
              <div className="tjd-dropdown-header">
                <span>Notifications</span>
                <span className="tjd-badge-gold">4 New</span>
              </div>
              <a href="#members" className="tjd-notif-item">
                <i className="bi bi-person-plus-fill text-success"></i>
                <div>
                  <div className="tjd-notif-title">142 new member approvals pending</div>
                  <div className="tjd-notif-time">18 mins ago • Rangareddy</div>
                </div>
              </a>
              <a href="#grievances" className="tjd-notif-item">
                <i className="bi bi-exclamation-circle-fill text-warning"></i>
                <div>
                  <div className="tjd-notif-title">Youth grievance escalated for review</div>
                  <div className="tjd-notif-time">1 hour ago • Warangal</div>
                </div>
              </a>
              <a href="#events" className="tjd-notif-item">
                <i className="bi bi-calendar-check-fill text-primary"></i>
                <div>
                  <div className="tjd-notif-title">Cultural conclave venue confirmed</div>
                  <div className="tjd-notif-time">3 hours ago • Hyderabad</div>
                </div>
              </a>
            </div>
          </div>

          {/* User Profile Dropdown (CSS-Only) */}
          <div className="tjd-dropdown">
            <input type="checkbox" id="tjd-profile-toggle" className="tjd-dropdown-toggle" />
            <label for="tjd-profile-toggle" className="tjd-profile-trigger" aria-label="User profile menu">
              <span className="tjd-avatar tjd-avatar-sm" aria-hidden="true">NL</span>
              <span className="tjd-profile-info">
                <span className="tjd-profile-name">Nellutla L N Rao</span>
                <span className="tjd-profile-sub">Admin</span>
              </span>
              <i className="bi bi-chevron-down tjd-chevron"></i>
            </label>
            <div className="tjd-dropdown-menu tjd-dropdown-menu-sm" role="menu">
              <div className="tjd-dropdown-header">
                <span>Account</span>
              </div>
              <a href="#profile" className="tjd-dropdown-item"><i className="bi bi-person"></i> Profile</a>
              <a href="#settings" className="tjd-dropdown-item"><i className="bi bi-gear"></i> Preferences</a>
              <div className="tjd-dropdown-divider"></div>
              <a href="#logout" className="tjd-dropdown-item tjd-danger-text"><i className="bi bi-box-arrow-right"></i> Logout</a>
            </div>
          </div>
        </div>
      </header>

      {/* C. MAIN CONTENT */}
      <main className="tjd-content-section">
        {/* Welcome Banner & Quick Actions */}
        <section className="tjd-page-header" aria-label="Welcome and Quick Actions">
          <div className="tjd-welcome-copy">
            <h2 className="tjd-welcome-title">Welcome back, Telangana Jagruthi Secretariat</h2>
            <p className="tjd-date-info">
              <i className="bi bi-calendar3" aria-hidden="true"></i>
              <span>Friday, December 25, 2026 • State Operations Summary</span>
            </p>
          </div>
          <div className="tjd-quick-actions" role="group" aria-label="Quick Actions">
            <a href="#add-member" className="tjd-btn tjd-btn-primary">
              <i className="bi bi-person-plus"></i>
              <span>Add Member</span>
            </a>
            <a href="#create-event" className="tjd-btn tjd-btn-accent">
              <i className="bi bi-calendar-plus"></i>
              <span>Create Event</span>
            </a>
            <a href="#add-announcement" className="tjd-btn tjd-btn-outline">
              <i className="bi bi-megaphone"></i>
              <span>Add Announcement</span>
            </a>
            <a href="#reports" className="tjd-btn tjd-btn-outline">
              <i className="bi bi-file-earmark-bar-graph"></i>
              <span>View Reports</span>
            </a>
          </div>
        </section>

        {/* KPI Statistics Cards */}
        <section aria-label="Key Performance Indicators" className="mb-4">
          <div className="row g-3 g-lg-4">
            <div className="col-12 col-sm-6 col-xl-3">
              <article className="tjd-card tjd-stat-card">
                <div className="tjd-stat-top">
                  <span className="tjd-stat-label">Total Members</span>
                  <span className="tjd-stat-icon tjd-icon-green" aria-hidden="true">
                    <i className="bi bi-people-fill"></i>
                  </span>
                </div>
                <div className="tjd-stat-value">25,840</div>
                <div className="tjd-stat-footer">
                  <span className="tjd-trend tjd-trend-up"><i className="bi bi-arrow-up-right"></i> +6.4%</span>
                  <span className="tjd-stat-period">vs last month</span>
                </div>
              </article>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <article className="tjd-card tjd-stat-card">
                <div className="tjd-stat-top">
                  <span className="tjd-stat-label">Active Volunteers</span>
                  <span className="tjd-stat-icon tjd-icon-gold" aria-hidden="true">
                    <i className="bi bi-person-hearts"></i>
                  </span>
                </div>
                <div className="tjd-stat-value">4,250</div>
                <div className="tjd-stat-footer">
                  <span className="tjd-trend tjd-trend-up"><i className="bi bi-arrow-up-right"></i> +4.1%</span>
                  <span className="tjd-stat-period">across 590 mandals</span>
                </div>
              </article>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <article className="tjd-card tjd-stat-card">
                <div className="tjd-stat-top">
                  <span className="tjd-stat-label">Events Conducted</span>
                  <span className="tjd-stat-icon tjd-icon-emerald" aria-hidden="true">
                    <i className="bi bi-calendar-event"></i>
                  </span>
                </div>
                <div className="tjd-stat-value">128</div>
                <div className="tjd-stat-footer">
                  <span className="tjd-trend tjd-trend-up"><i className="bi bi-arrow-up-right"></i> +12</span>
                  <span className="tjd-stat-period">this quarter</span>
                </div>
              </article>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <article className="tjd-card tjd-stat-card">
                <div className="tjd-stat-top">
                  <span className="tjd-stat-label">District Coverage</span>
                  <span className="tjd-stat-icon tjd-icon-slate" aria-hidden="true">
                    <i className="bi bi-geo-alt-fill"></i>
                  </span>
                </div>
                <div className="tjd-stat-value">33</div>
                <div className="tjd-stat-footer">
                  <span className="tjd-trend tjd-trend-gold"><i className="bi bi-check-circle-fill"></i> 100%</span>
                  <span className="tjd-stat-period">Telangana districts</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Primary Grid: Recent Registrations & Recent Activities */}
        <div className="row g-4 mb-4">
          {/* Recent Registrations Table */}
          <div className="col-12 col-xl-8" id="members">
            <section className="tjd-card h-100" aria-label="Recent Member Registrations">
              <div className="tjd-card-header">
                <div>
                  <h3 className="tjd-section-heading">Recent Member Registrations</h3>
                  <p className="tjd-card-subtitle">Latest verification requests across district units</p>
                </div>
                <a href="#all-members" className="tjd-link-action">View All <i className="bi bi-arrow-right"></i></a>
              </div>

              <div className="tjd-table-wrapper">
                <table className="table tjd-table align-middle mb-0">
                  <thead>
                    <tr>
                      <th scope="col">Member Name</th>
                      <th scope="col">Member ID</th>
                      <th scope="col">District</th>
                      <th scope="col">Registration Date</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="tjd-fw-medium">Srinivas Reddy</td>
                      <td><code>TJ-2026-8491</code></td>
                      <td>Hyderabad</td>
                      <td>24 Dec 2026</td>
                      <td><span className="tjd-status tjd-status-approved">Verified</span></td>
                    </tr>
                    <tr>
                      <td className="tjd-fw-medium">Anitha Devi</td>
                      <td><code>TJ-2026-8490</code></td>
                      <td>Warangal</td>
                      <td>24 Dec 2026</td>
                      <td><span className="tjd-status tjd-status-pending">Pending</span></td>
                    </tr>
                    <tr>
                      <td className="tjd-fw-medium">Mohammed Rafi</td>
                      <td><code>TJ-2026-8489</code></td>
                      <td>Nizamabad</td>
                      <td>23 Dec 2026</td>
                      <td><span className="tjd-status tjd-status-approved">Verified</span></td>
                    </tr>
                    <tr>
                      <td className="tjd-fw-medium">Prashanth Goud</td>
                      <td><code>TJ-2026-8488</code></td>
                      <td>Karimnagar</td>
                      <td>23 Dec 2026</td>
                      <td><span className="tjd-status tjd-status-review">In Review</span></td>
                    </tr>
                    <tr>
                      <td className="tjd-fw-medium">Padmavathi Naik</td>
                      <td><code>TJ-2026-8487</code></td>
                      <td>Khammam</td>
                      <td>22 Dec 2026</td>
                      <td><span className="tjd-status tjd-status-approved">Verified</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Recent Activities Timeline */}
          <div className="col-12 col-xl-4">
            <section className="tjd-card h-100" aria-label="Recent Organizational Activities">
              <div className="tjd-card-header">
                <div>
                  <h3 className="tjd-section-heading">Recent Activities</h3>
                  <p className="tjd-card-subtitle">Field updates &amp; secretariat logs</p>
                </div>
              </div>

              <ol className="tjd-timeline">
                <li className="tjd-timeline-item">
                  <span className="tjd-timeline-dot tjd-dot-primary"></span>
                  <div className="tjd-timeline-content">
                    <div className="tjd-timeline-title">Handloom Artisans Roundtable</div>
                    <p className="tjd-timeline-desc">Completed attendance audit for 180 participants in Karimnagar.</p>
                    <span className="tjd-timeline-time">2 hours ago</span>
                  </div>
                </li>
                <li className="tjd-timeline-item">
                  <span className="tjd-timeline-dot tjd-dot-gold"></span>
                  <div className="tjd-timeline-content">
                    <div className="tjd-timeline-title">Mandal Committee Ratification</div>
                    <p className="tjd-timeline-desc">Approved 14 new youth coordinator nominations in Rangareddy.</p>
                    <span className="tjd-timeline-time">5 hours ago</span>
                  </div>
                </li>
                <li className="tjd-timeline-item">
                  <span className="tjd-timeline-dot tjd-dot-info"></span>
                  <div className="tjd-timeline-content">
                    <div className="tjd-timeline-title">Digital Library Drive</div>
                    <p className="tjd-timeline-desc">Dispatched 600 Telugu &amp; English reference kits to Adilabad.</p>
                    <span className="tjd-timeline-time">Yesterday, 4:30 PM</span>
                  </div>
                </li>
                <li className="tjd-timeline-item">
                  <span className="tjd-timeline-dot tjd-dot-success"></span>
                  <div className="tjd-timeline-content">
                    <div className="tjd-timeline-title">Grievance Resolution Batch</div>
                    <p className="tjd-timeline-desc">Closed 39 civic scholarship tickets across Nalgonda.</p>
                    <span className="tjd-timeline-time">23 Dec 2026</span>
                  </div>
                </li>
              </ol>
            </section>
          </div>
        </div>

        {/* Secondary Grid: Upcoming Events & Recent Announcements */}
        <div className="row g-4">
          {/* Upcoming Events */}
          <div className="col-12 col-lg-7" id="events">
            <section className="tjd-card h-100" aria-label="Upcoming Events">
              <div className="tjd-card-header">
                <div>
                  <h3 className="tjd-section-heading">Upcoming Events</h3>
                  <p className="tjd-card-subtitle">Scheduled conventions, camps, and dialogues</p>
                </div>
                <a href="#events" className="tjd-link-action">Calendar <i className="bi bi-arrow-right"></i></a>
              </div>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <article className="tjd-event-card">
                    <div className="tjd-event-top">
                      <span className="tjd-status tjd-status-approved">Confirmed</span>
                      <span className="tjd-event-date"><i className="bi bi-calendar2"></i> 04 Jan 2027</span>
                    </div>
                    <h4 className="tjd-event-title">State Heritage &amp; Youth Conclave</h4>
                    <p className="tjd-event-location"><i className="bi bi-geo-alt"></i> Shilpakala Vedika, Hyderabad</p>
                  </article>
                </div>

                <div className="col-12 col-md-6">
                  <article className="tjd-event-card">
                    <div className="tjd-event-top">
                      <span className="tjd-status tjd-status-pending">Registrations Open</span>
                      <span className="tjd-event-date"><i className="bi bi-calendar2"></i> 12 Jan 2027</span>
                    </div>
                    <h4 className="tjd-event-title">Women Entrepreneurs Summit</h4>
                    <p className="tjd-event-location"><i className="bi bi-geo-alt"></i> Kakatiya Hall, Warangal</p>
                  </article>
                </div>

                <div className="col-12 col-md-6">
                  <article className="tjd-event-card">
                    <div className="tjd-event-top">
                      <span className="tjd-status tjd-status-review">Planning</span>
                      <span className="tjd-event-date"><i className="bi bi-calendar2"></i> 21 Jan 2027</span>
                    </div>
                    <h4 className="tjd-event-title">Rural Health &amp; Eye Screening Camp</h4>
                    <p className="tjd-event-location"><i className="bi bi-geo-alt"></i> Collectorate Grounds, Khammam</p>
                  </article>
                </div>

                <div className="col-12 col-md-6">
                  <article className="tjd-event-card">
                    <div className="tjd-event-top">
                      <span className="tjd-status tjd-status-approved">Confirmed</span>
                      <span className="tjd-event-date"><i className="bi bi-calendar2"></i> 29 Jan 2027</span>
                    </div>
                    <h4 className="tjd-event-title">District Coordinators Workshop</h4>
                    <p className="tjd-event-location"><i className="bi bi-geo-alt"></i> Telangana Bhavan, Nizamabad</p>
                  </article>
                </div>
              </div>
            </section>
          </div>

          {/* Recent Announcements */}
          <div className="col-12 col-lg-5" id="announcements">
            <section className="tjd-card h-100" aria-label="Recent Announcements">
              <div className="tjd-card-header">
                <div>
                  <h3 className="tjd-section-heading">Recent Announcements</h3>
                  <p className="tjd-card-subtitle">Official notices &amp; circulars</p>
                </div>
                <span className="tjd-badge-gold">Circulars</span>
              </div>

              <div className="tjd-announcement-list">
                <article className="tjd-announcement-item tjd-announcement-featured">
                  <div className="tjd-announcement-meta">
                    <span className="tjd-tag-gold">Priority</span>
                    <time datetime="2026-12-24">24 Dec 2026</time>
                  </div>
                  <h4 className="tjd-announcement-title">Annual Membership Renewal Window Extended</h4>
                  <p className="tjd-announcement-body">District committees may submit verified renewal rosters through 15 January 2027.</p>
                </article>

                <article className="tjd-announcement-item">
                  <div className="tjd-announcement-meta">
                    <span className="tjd-tag-green">Policy</span>
                    <time datetime="2026-12-20">20 Dec 2026</time>
                  </div>
                  <h4 className="tjd-announcement-title">Multilingual Portal Reporting Guidelines</h4>
                  <p className="tjd-announcement-body">Standardized templates are now available for English, Telugu, and Urdu bulletins.</p>
                </article>

                <article className="tjd-announcement-item">
                  <div className="tjd-announcement-meta">
                    <span className="tjd-tag-green">Volunteering</span>
                    <time datetime="2026-12-18">18 Dec 2026</time>
                  </div>
                  <h4 className="tjd-announcement-title">Winter Relief Desk Coordinators</h4>
                  <p className="tjd-announcement-body">Mandal leads are requested to update emergency contact rosters before year-end.</p>
                </article>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="tjd-footer">
        <span>© 2026 Telangana Jagruthi. All rights reserved.</span>
        <span className="tjd-footer-meta">Design System v1.0 • Responsive CSS-Only Admin Interface</span>
      </footer>
    </div>
  </div>

 </>);
};

export default Dashboard;