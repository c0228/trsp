import React from "react";

const NewsLayout = () =>{
 return (<>
  <section className="tj-news-main-section">
      <div className="tj-container">
        <div className="tj-news-layout">

          {/* A. LEFT SIDEBAR: TELANGANA DISTRICTS (33 Districts) */}
          <aside className="tj-news-sidebar" aria-label="Filter News by District">
            {/* Desktop Sidebar View */}
            <div className="tj-sidebar-card d-none d-lg-block">
              <div className="tj-sidebar-header">
                <h2 className="tj-sidebar-title">
                  <i className="bi bi-geo-alt-fill"></i> Explore by District
                </h2>
                <p className="tj-sidebar-desc">Discover news and developments from across Telangana.</p>
              </div>
              <nav className="tj-district-list" aria-label="Telangana Districts">
                <a href="?district=all" className="tj-district-item tj-district-active" aria-current="true">
                  <span className="tj-district-name"><i className="bi bi-grid-fill"></i> All Districts</span>
                  <span className="tj-district-count">148</span>
                </a>
                <a href="?district=adilabad" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Adilabad</span>
                  <span className="tj-district-count">4</span>
                </a>
                <a href="?district=bhadradri-kothagudem" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Bhadradri Kothagudem</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=hanumakonda" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Hanumakonda</span>
                  <span className="tj-district-count">7</span>
                </a>
                <a href="?district=hyderabad" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Hyderabad</span>
                  <span className="tj-district-count">24</span>
                </a>
                <a href="?district=jagtial" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Jagtial</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=jangaon" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Jangaon</span>
                  <span className="tj-district-count">2</span>
                </a>
                <a href="?district=jayashankar-bhupalpally" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Jayashankar Bhupalpally</span>
                  <span className="tj-district-count">2</span>
                </a>
                <a href="?district=jogulamba-gadwal" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Jogulamba Gadwal</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=kamareddy" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Kamareddy</span>
                  <span className="tj-district-count">4</span>
                </a>
                <a href="?district=karimnagar" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Karimnagar</span>
                  <span className="tj-district-count">9</span>
                </a>
                <a href="?district=khammam" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Khammam</span>
                  <span className="tj-district-count">6</span>
                </a>
                <a href="?district=kumuram-bheem-asifabad" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Kumuram Bheem Asifabad</span>
                  <span className="tj-district-count">2</span>
                </a>
                <a href="?district=mahabubabad" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Mahabubabad</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=mahabubnagar" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Mahabubnagar</span>
                  <span className="tj-district-count">5</span>
                </a>
                <a href="?district=mancherial" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Mancherial</span>
                  <span className="tj-district-count">4</span>
                </a>
                <a href="?district=medak" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Medak</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=medchal-malkajgiri" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Medchal-Malkajgiri</span>
                  <span className="tj-district-count">8</span>
                </a>
                <a href="?district=mulugu" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Mulugu</span>
                  <span className="tj-district-count">2</span>
                </a>
                <a href="?district=nagarkurnool" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Nagarkurnool</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=nalgonda" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Nalgonda</span>
                  <span className="tj-district-count">6</span>
                </a>
                <a href="?district=narayanpet" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Narayanpet</span>
                  <span className="tj-district-count">2</span>
                </a>
                <a href="?district=nirmal" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Nirmal</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=nizamabad" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Nizamabad</span>
                  <span className="tj-district-count">7</span>
                </a>
                <a href="?district=peddapalli" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Peddapalli</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=rajanna-sircilla" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Rajanna Sircilla</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=rangareddy" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Rangareddy</span>
                  <span className="tj-district-count">9</span>
                </a>
                <a href="?district=sangareddy" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Sangareddy</span>
                  <span className="tj-district-count">4</span>
                </a>
                <a href="?district=siddipet" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Siddipet</span>
                  <span className="tj-district-count">5</span>
                </a>
                <a href="?district=suryapet" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Suryapet</span>
                  <span className="tj-district-count">3</span>
                </a>
                <a href="?district=vikarabad" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Vikarabad</span>
                  <span className="tj-district-count">2</span>
                </a>
                <a href="?district=wanaparthy" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Wanaparthy</span>
                  <span className="tj-district-count">2</span>
                </a>
                <a href="?district=warangal" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Warangal</span>
                  <span className="tj-district-count">8</span>
                </a>
                <a href="?district=yadadri-bhuvanagiri" className="tj-district-item">
                  <span className="tj-district-name"><i className="bi bi-geo-alt"></i> Yadadri Bhuvanagiri</span>
                  <span className="tj-district-count">4</span>
                </a>
              </nav>
            </div>

            {/* Mobile / Tablet Collapsible <details> District Selector (No JS) */}
            <details className="tj-district-collapse d-lg-none">
              <summary className="tj-district-summary">
                <span className="tj-district-summary-left">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>Explore by District: <strong>All Districts (148)</strong></span>
                </span>
                <i className="bi bi-chevron-down tj-chevron"></i>
              </summary>
              <div className="tj-district-collapse-body">
                <p className="tj-sidebar-desc mb-2">Discover news and developments from across Telangana.</p>
                <div className="tj-district-pills-mobile">
                  <a href="?district=all" className="tj-district-pill tj-district-pill-active">All Districts (148)</a>
                  <a href="?district=adilabad" className="tj-district-pill">Adilabad (4)</a>
                  <a href="?district=bhadradri-kothagudem" className="tj-district-pill">Bhadradri Kothagudem (3)</a>
                  <a href="?district=hanumakonda" className="tj-district-pill">Hanumakonda (7)</a>
                  <a href="?district=hyderabad" className="tj-district-pill">Hyderabad (24)</a>
                  <a href="?district=jagtial" className="tj-district-pill">Jagtial (3)</a>
                  <a href="?district=jangaon" className="tj-district-pill">Jangaon (2)</a>
                  <a href="?district=jayashankar-bhupalpally" className="tj-district-pill">Jayashankar Bhupalpally (2)</a>
                  <a href="?district=jogulamba-gadwal" className="tj-district-pill">Jogulamba Gadwal (3)</a>
                  <a href="?district=kamareddy" className="tj-district-pill">Kamareddy (4)</a>
                  <a href="?district=karimnagar" className="tj-district-pill">Karimnagar (9)</a>
                  <a href="?district=khammam" className="tj-district-pill">Khammam (6)</a>
                  <a href="?district=kumuram-bheem-asifabad" className="tj-district-pill">Kumuram Bheem Asifabad (2)</a>
                  <a href="?district=mahabubabad" className="tj-district-pill">Mahabubabad (3)</a>
                  <a href="?district=mahabubnagar" className="tj-district-pill">Mahabubnagar (5)</a>
                  <a href="?district=mancherial" className="tj-district-pill">Mancherial (4)</a>
                  <a href="?district=medak" className="tj-district-pill">Medak (3)</a>
                  <a href="?district=medchal-malkajgiri" className="tj-district-pill">Medchal-Malkajgiri (8)</a>
                  <a href="?district=mulugu" className="tj-district-pill">Mulugu (2)</a>
                  <a href="?district=nagarkurnool" className="tj-district-pill">Nagarkurnool (3)</a>
                  <a href="?district=nalgonda" className="tj-district-pill">Nalgonda (6)</a>
                  <a href="?district=narayanpet" className="tj-district-pill">Narayanpet (2)</a>
                  <a href="?district=nirmal" className="tj-district-pill">Nirmal (3)</a>
                  <a href="?district=nizamabad" className="tj-district-pill">Nizamabad (7)</a>
                  <a href="?district=peddapalli" className="tj-district-pill">Peddapalli (3)</a>
                  <a href="?district=rajanna-sircilla" className="tj-district-pill">Rajanna Sircilla (3)</a>
                  <a href="?district=rangareddy" className="tj-district-pill">Rangareddy (9)</a>
                  <a href="?district=sangareddy" className="tj-district-pill">Sangareddy (4)</a>
                  <a href="?district=siddipet" className="tj-district-pill">Siddipet (5)</a>
                  <a href="?district=suryapet" className="tj-district-pill">Suryapet (3)</a>
                  <a href="?district=vikarabad" className="tj-district-pill">Vikarabad (2)</a>
                  <a href="?district=wanaparthy" className="tj-district-pill">Wanaparthy (2)</a>
                  <a href="?district=warangal" className="tj-district-pill">Warangal (8)</a>
                  <a href="?district=yadadri-bhuvanagiri" className="tj-district-pill">Yadadri Bhuvanagiri (4)</a>
                </div>
              </div>
            </details>
          </aside>

          {/* MAIN CONTENT AREA (Sectors + Listing) */}
          <div className="tj-news-content">

            {/* B. TOP CATEGORY NAVIGATION: SECTORS (16 Categories) */}
            <div className="tj-sector-section">
              <div className="tj-sector-header">
                <h2 className="tj-sector-heading">
                  <span className="tj-accent-dot"></span> Explore News by Sector
                </h2>
              </div>
              <nav className="tj-sector-navigation" aria-label="News Sectors">
                <a href="?sector=all" className="tj-sector-item tj-sector-active" aria-current="true">All</a>
                <a href="?sector=education" className="tj-sector-item">Education</a>
                <a href="?sector=health" className="tj-sector-item">Health</a>
                <a href="?sector=agriculture" className="tj-sector-item">Agriculture</a>
                <a href="?sector=women-empowerment" className="tj-sector-item">Women Empowerment</a>
                <a href="?sector=youth-development" className="tj-sector-item">Youth Development</a>
                <a href="?sector=employment" className="tj-sector-item">Employment</a>
                <a href="?sector=social-justice" className="tj-sector-item">Social Justice</a>
                <a href="?sector=environment" className="tj-sector-item">Environment</a>
                <a href="?sector=culture-heritage" className="tj-sector-item">Culture &amp; Heritage</a>
                <a href="?sector=rural-development" className="tj-sector-item">Rural Development</a>
                <a href="?sector=infrastructure" className="tj-sector-item">Infrastructure</a>
                <a href="?sector=politics-governance" className="tj-sector-item">Politics &amp; Governance</a>
                <a href="?sector=sports" className="tj-sector-item">Sports</a>
                <a href="?sector=technology" className="tj-sector-item">Technology</a>
                <a href="?sector=community-development" className="tj-sector-item">Community Development</a>
              </nav>
            </div>

            {/* C. MAIN NEWS & ARTICLES TOOLBAR */}
            <div className="tj-listing-toolbar">
              <div className="tj-listing-title-group">
                <h2 className="tj-listing-heading">Latest News &amp; Articles</h2>
                <span className="tj-listing-count">Showing <strong>148</strong> articles (Demo Content)</span>
              </div>

              <form action="/news" method="GET" className="tj-toolbar-controls" role="search">
                <div className="tj-search-box">
                  <i className="bi bi-search tj-search-icon"></i>
                  <input type="search" name="q" className="tj-search-input" placeholder="Search news &amp; stories..." 
                    aria-label="Search news and articles" />
                </div>
                <div className="tj-sort-box">
                  <label for="tj-sort-select" className="visually-hidden">Sort Articles</label>
                  <select id="tj-sort-select" name="sort" className="tj-sort-select" aria-label="Sort news articles">
                    <option value="latest" selected>Sort by: Latest</option>
                    <option value="oldest">Sort by: Oldest</option>
                    <option value="popular">Sort by: Most Popular</option>
                  </select>
                </div>
                <button type="submit" className="tj-search-btn">Apply</button>
              </form>
            </div>

            {/* A. FEATURED NEWS CARD */}
            <article className="tj-featured-news">
              <div className="row g-0 align-items-stretch">
                <div className="col-md-6">
                  <div className="tj-featured-image-wrap">
                    <img src="https://telanganajagruthi.org/wp-content/uploads/2026/01/kalvakuntla-kavitha-suryapet-press-meet-maoists-768x432.jpg" 
                        alt="Community education workshop sample thumbnail" className="tj-featured-image" />
                    <span className="tj-featured-badge">
                      <i className="bi bi-star-fill"></i> Featured Story
                    </span>
                  </div>
                </div>
                <div className="col-md-6 d-flex flex-column justify-content-center">
                  <div className="tj-featured-body">
                    <div className="tj-card-badges">
                      <span className="tj-category-badge">Education</span>
                      <span className="tj-district-tag"><i className="bi bi-geo-alt-fill"></i> Hyderabad</span>
                    </div>
                    <h3 className="tj-featured-title">
                      <a href="/news/sample-education-access-initiative">
                        Sample Report: Expanding Digital Learning &amp; Mentorship Opportunities for Rural Youth
                      </a>
                    </h3>
                    <p className="tj-featured-excerpt">
                      This demonstration article outlines how community-led study circles, local libraries, and mentorship networks can strengthen foundational education and career readiness across Telangana's districts.
                    </p>
                    <div className="tj-news-meta">
                      <span className="tj-meta-item"><i className="bi bi-calendar3"></i> December 24, 2026</span>
                      <span className="tj-meta-item"><i className="bi bi-person-circle"></i> Editorial Desk (Demo)</span>
                    </div>
                    <a href="/news/sample-education-access-initiative" className="tj-read-more-btn">
                      Read Full Story <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </article>

            {/* B. REGULAR NEWS CARDS GRID (2 Columns Desktop/Tablet, 1 Column Mobile) */}
            <div className="row g-4 tj-news-grid">

              {/* Card 1 */}
              <div className="col-md-6">
                <article className="tj-news-card h-100">
                  <div className="tj-news-image-wrap">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGW7BVHDE2vmxD5Ya-DWb9BYc-V9hwRSw0l1ZI-DHwCKbol1yZQlgxAdEH&s=10" alt="Women empowerment training session sample image" className="tj-news-image" />
                    <span className="tj-category-badge tj-badge-overlay">Women Empowerment</span>
                  </div>
                  <div className="tj-news-card-body">
                    <div className="tj-card-top-meta">
                      <span className="tj-district-tag"><i className="bi bi-geo-alt-fill"></i> Warangal</span>
                      <span className="tj-meta-date"><i className="bi bi-calendar3"></i> Dec 22, 2026</span>
                    </div>
                    <h3 className="tj-news-card-title">
                      <a href="/news/sample-women-self-help-livelihood">
                        Demo Article: Skill-Building Workshops Supporting Women Self-Help Groups
                      </a>
                    </h3>
                    <p className="tj-news-card-desc">
                      Placeholder summary highlighting collaborative vocational training, micro-enterprise literacy, and market linkage discussions for women entrepreneurs.
                    </p>
                    <div className="tj-news-card-footer">
                      <span className="tj-author-name"><i className="bi bi-person"></i> Staff Reporter</span>
                      <a href="/news/sample-women-self-help-livelihood" className="tj-read-more-link">
                        Read More <i className="bi bi-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Card 2 */}
              <div className="col-md-6">
                <article className="tj-news-card h-100">
                  <div className="tj-news-image-wrap">
                    <img src="https://telanganarakshanasena.com/images/gallery/farmers/farmers-05-full.webp" 
                        alt="Agriculture and sustainable farming sample image" className="tj-news-image" />
                    <span className="tj-category-badge tj-badge-overlay">Agriculture</span>
                  </div>
                  <div className="tj-news-card-body">
                    <div className="tj-card-top-meta">
                      <span className="tj-district-tag"><i className="bi bi-geo-alt-fill"></i> Nalgonda</span>
                      <span className="tj-meta-date"><i className="bi bi-calendar3"></i> Dec 20, 2026</span>
                    </div>
                    <h3 className="tj-news-card-title">
                      <a href="/news/sample-sustainable-agriculture-practices">
                        Sample Feature: Sustainable Irrigation &amp; Soil Health Awareness for Farmers
                      </a>
                    </h3>
                    <p className="tj-news-card-desc">
                      An illustrative article exploring water conservation methods, crop diversification guidance, and rural agricultural advisory programs in farming belts.
                    </p>
                    <div className="tj-news-card-footer">
                      <span className="tj-author-name"><i className="bi bi-person"></i> Rural Desk</span>
                      <a href="/news/sample-sustainable-agriculture-practices" className="tj-read-more-link">
                        Read More <i className="bi bi-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Card 3 */}
              <div className="col-md-6">
                <article className="tj-news-card h-100">
                  <div className="tj-news-image-wrap">
                    <img src="https://aadabhyderabad.in/wp-content/uploads/2026/11/Kalvakuntla-Kavitha-Opposes-Hindu-College-Privatization.jpg" alt="Youth development and career guidance sample image" className="tj-news-image" />
                    <span className="tj-category-badge tj-badge-overlay">Youth Development</span>
                  </div>
                  <div className="tj-news-card-body">
                    <div className="tj-card-top-meta">
                      <span className="tj-district-tag"><i className="bi bi-geo-alt-fill"></i> Karimnagar</span>
                      <span className="tj-meta-date"><i className="bi bi-calendar3"></i> Dec 18, 2026</span>
                    </div>
                    <h3 className="tj-news-card-title">
                      <a href="/news/sample-youth-career-seminar">
                        Demo Story: District-Level Career Guidance &amp; Competitive Exam Orientation
                      </a>
                    </h3>
                    <p className="tj-news-card-desc">
                      Sample overview covering mentorship sessions focused on public service preparation, soft skills, and digital employment pathways for graduates.
                    </p>
                    <div className="tj-news-card-footer">
                      <span className="tj-author-name"><i className="bi bi-person"></i> Youth Bureau</span>
                      <a href="/news/sample-youth-career-seminar" className="tj-read-more-link">
                        Read More <i className="bi bi-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Card 4 */}
              <div className="col-md-6">
                <article className="tj-news-card h-100">
                  <div className="tj-news-image-wrap">
                    <img src="https://telanganajagruthi.org/wp-content/uploads/2025/11/kalvakuntla-kavitha-inspecting-mgm-hospital-1-1024x800.jpg" alt="Community healthcare awareness sample image" className="tj-news-image" />
                    <span className="tj-category-badge tj-badge-overlay">Health</span>
                  </div>
                  <div className="tj-news-card-body">
                    <div className="tj-card-top-meta">
                      <span className="tj-district-tag"><i className="bi bi-geo-alt-fill"></i> Khammam</span>
                      <span className="tj-meta-date"><i className="bi bi-calendar3"></i> Dec 15, 2026</span>
                    </div>
                    <h3 className="tj-news-card-title">
                      <a href="/news/sample-community-health-awareness">
                        Sample Update: Preventive Healthcare &amp; Wellness Outreach in Rural Mandals
                      </a>
                    </h3>
                    <p className="tj-news-card-desc">
                      Demonstration article outlining awareness drives on maternal nutrition, seasonal health precautions, and accessible primary wellness consultations.
                    </p>
                    <div className="tj-news-card-footer">
                      <span className="tj-author-name"><i className="bi bi-person"></i> Health Contributor</span>
                      <a href="/news/sample-community-health-awareness" className="tj-read-more-link">
                        Read More <i className="bi bi-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Card 5 */}
              <div className="col-md-6">
                <article className="tj-news-card h-100">
                  <div className="tj-news-image-wrap">
                    <img src="https://www.deccanchronicle.com/h-upload/2025/09/21/1960206-21-pic-bathukamma1.jpg" alt="Cultural heritage and traditional arts sample image" className="tj-news-image" />
                    <span className="tj-category-badge tj-badge-overlay">Culture &amp; Heritage</span>
                  </div>
                  <div className="tj-news-card-body">
                    <div className="tj-card-top-meta">
                      <span className="tj-district-tag"><i className="bi bi-geo-alt-fill"></i> Nizamabad</span>
                      <span className="tj-meta-date"><i className="bi bi-calendar3"></i> Dec 12, 2026</span>
                    </div>
                    <h3 className="tj-news-card-title">
                      <a href="/news/sample-cultural-heritage-celebration">
                        Demo Perspective: Preserving Telangana Folk Traditions &amp; Local Handicrafts
                      </a>
                    </h3>
                    <p className="tj-news-card-desc">
                      Placeholder editorial celebrating regional art forms, literary gatherings, and intergenerational efforts to document local cultural heritage.
                    </p>
                    <div className="tj-news-card-footer">
                      <span className="tj-author-name"><i className="bi bi-person"></i> Culture Desk</span>
                      <a href="/news/sample-cultural-heritage-celebration" className="tj-read-more-link">
                        Read More <i className="bi bi-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Card 6 */}
              <div className="col-md-6">
                <article className="tj-news-card h-100">
                  <div className="tj-news-image-wrap">
                    <img src="https://static.10tv.in/wp-content/uploads/2026/11/kalvakuntla-kavitha-calls-on-women-to-enter-politics-and-renames-womens-wing-in-telangana-rudramasena.jpg" alt="Community development volunteer meeting sample image" className="tj-news-image" />
                    <span className="tj-category-badge tj-badge-overlay">Community Development</span>
                  </div>
                  <div className="tj-news-card-body">
                    <div className="tj-card-top-meta">
                      <span className="tj-district-tag"><i className="bi bi-geo-alt-fill"></i> Siddipet</span>
                      <span className="tj-meta-date"><i className="bi bi-calendar3"></i> Dec 10, 2026</span>
                    </div>
                    <h3 className="tj-news-card-title">
                      <a href="/news/sample-social-awareness-community">
                        Sample Report: Civic Participation &amp; Grassroots Volunteer Networks
                      </a>
                    </h3>
                    <p className="tj-news-card-desc">
                      An illustrative news item describing neighborhood cleanliness drives, environmental awareness pledges, and collaborative community planning.
                    </p>
                    <div className="tj-news-card-footer">
                      <span className="tj-author-name"><i className="bi bi-person"></i> Editorial Team</span>
                      <a href="/news/sample-social-awareness-community" className="tj-read-more-link">
                        Read More <i className="bi bi-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </article>
              </div>

            </div>

            {/* 11. ARTICLE PAGINATION (Bootstrap-style, Pure HTML/CSS) */}
            <nav className="tj-news-pagination" aria-label="News listing pagination">
              <ul className="pagination justify-content-center mb-0">
                <li className="page-item disabled">
                  <a className="page-link" href="?page=1" tabindex="-1" aria-disabled="true">
                    <i className="bi bi-chevron-left"></i> Previous
                  </a>
                </li>
                <li className="page-item active" aria-current="page">
                  <a className="page-link" href="?page=1">1</a>
                </li>
                <li className="page-item"><a className="page-link" href="?page=2">2</a></li>
                <li className="page-item"><a className="page-link" href="?page=3">3</a></li>
                <li className="page-item"><a className="page-link" href="?page=4">4</a></li>
                <li className="page-item"><a className="page-link" href="?page=5">5</a></li>
                <li className="page-item">
                  <a className="page-link" href="?page=2">
                    Next <i className="bi bi-chevron-right"></i>
                  </a>
                </li>
              </ul>
            </nav>

          </div>
        </div>
      </div>
    </section>
 </>);
};

export default NewsLayout;