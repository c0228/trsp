import React from "react";
import './index.css';

const Auth = () =>{
 return (<>
 <div className="tj-login-body">
  <main className="container-fluid tj-login-shell p-0">
    <div className="row g-0 min-vh-100">
      <section className="col-12 col-lg-6 tj-brand-panel d-flex flex-column justify-content-between" aria-label="Telangana Jagruthi branding">
        <div className="tj-brand-decor" aria-hidden="true">
          <span className="tj-decor-ring tj-decor-ring--outer"></span>
          <span className="tj-decor-ring tj-decor-ring--inner"></span>
          <span className="tj-decor-grid"></span>
          <span className="tj-decor-accent-bar"></span>
        </div>

        <header className="tj-brand-header position-relative">
            <a href="index.html" className="tj-brand" aria-label="Telangana Jagruthi Home">
                <img src={"assets/logo/logo-en.png"} alt="Telangana Jagruthi"
                    className="tj-brand__logo img-fluid" width="280" height="44" decoding="async" />
            </a>
          {/*<div className="tj-logo-placeholder" role="img" aria-label="Telangana Jagruthi logo placeholder">
            <span className="tj-logo-emblem">
              <i className="bi bi-shield-check" aria-hidden="true"></i>
            </span>
            <span className="tj-logo-text-group">
              <span className="tj-logo-title">Telangana Jagruthi</span>
              <span className="tj-logo-subtitle">తెలంగాణ జాగృతి</span>
            </span>
          </div>*/}
        </header>

        <div className="tj-brand-content position-relative">
          <div className="tj-brand-badge">
            <i className="bi bi-building-check" aria-hidden="true"></i>
            <span>Authorized Admin Portal</span>
          </div>
          <h1 className="tj-brand-heading">Welcome to Telangana Jagruthi</h1>
          <p className="tj-brand-copy">
            A unified digital platform empowering organizational coordination, administration and public engagement.
          </p>

          <div className="tj-css-illustration" aria-hidden="true">
            <div className="tj-illus-card tj-illus-card--primary">
              <span className="tj-illus-dot"></span>
              <span className="tj-illus-line tj-illus-line--lg"></span>
              <span className="tj-illus-line tj-illus-line--sm"></span>
            </div>
            <div className="tj-illus-card tj-illus-card--gold">
              <span className="tj-illus-metric"></span>
              <span className="tj-illus-line tj-illus-line--md"></span>
            </div>
            <div className="tj-illus-connector"></div>
          </div>
        </div>

        <div className="tj-brand-footer position-relative d-none d-lg-flex align-items-center justify-content-between">
          <span>&copy; 2026 Telangana Jagruthi. All Rights Reserved.</span>
          <span className="tj-gold-rule"></span>
        </div>
      </section>

      <section className="col-12 col-lg-6 tj-auth-panel d-flex flex-column justify-content-center align-items-center" aria-label="Administrator sign in">
        <div className="tj-auth-wrapper w-100">
          <div className="card tj-login-card">
            <div className="tj-card-header">
              <div className="tj-card-icon" aria-hidden="true">
                <i className="bi bi-lock-fill"></i>
              </div>
              <h2 className="tj-card-title">Dashboard Login</h2>
              <p className="tj-card-description">Sign in to access your authorized dashboard.</p>
            </div>

            <form className="tj-login-form" action="#" method="post" novalidate>
              <div className="mb-3">
                <label for="mobileNumber" className="form-label tj-label">
                  Registered Mobile Number <span className="tj-required" aria-hidden="true">*</span>
                </label>
                <div className="tj-phone-group">
                  <span className="tj-phone-prefix" aria-hidden="true">
                    <i className="bi bi-phone"></i>
                    <span>+91</span>
                  </span>
                  <input
                    type="tel"
                    id="mobileNumber"
                    name="mobileNumber"
                    className="form-control tj-input tj-phone-input"
                    placeholder="Enter your registered mobile number"
                    inputmode="tel"
                    autocomplete="tel-national"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label for="password" className="form-label tj-label">
                  Password <span className="tj-required" aria-hidden="true">*</span>
                </label>
                <div className="tj-input-icon-wrap">
                  <i className="bi bi-key tj-input-leading-icon" aria-hidden="true"></i>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="form-control tj-input tj-input--with-icon"
                    placeholder="Enter your password"
                    autocomplete="current-password"
                    required
                  />
                </div>
              </div>

              <div className="tj-form-meta d-flex align-items-center justify-content-between gap-2 mb-4">
                <div className="form-check tj-check m-0">
                  <input type="checkbox" id="rememberMe" name="rememberMe" className="form-check-input tj-checkbox" />
                  <label for="rememberMe" className="form-check-label tj-check-label">Remember Me</label>
                </div>
                <a href="#forgot-password" className="tj-link">Forgot Password?</a>
              </div>

              <button type="submit" className="btn tj-btn tj-btn-primary w-100">
                Sign In
              </button>
            </form>

            <div className="tj-security-note" role="note">
              <i className="bi bi-lock-fill tj-security-icon" aria-hidden="true"></i>
              <span>Authorized access only. Your account is protected.</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  </main>
</div>
 </>);
};

export default Auth;