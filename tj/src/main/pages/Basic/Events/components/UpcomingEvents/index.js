import React from "react";
import './index.css';

const UpcomingEvents = () =>{
 return (<>
  <section className="tj-upcoming-events" id="upcoming-events">
    <div className="container-fluid">
      <div className="tj-section-heading-row">
        <div>
          <h2>Upcoming Events</h2>
          <p>Don&apos;t miss the upcoming programmes and activities.</p>
        </div>
        <a href="/events/all" className="tj-view-all-link">View All Events <i className="bi bi-arrow-right"></i></a>
      </div>

      <div className="row g-4">
        {/* Upcoming Card 1 (Important / Gold accent) */}
        <div className="col-md-6 col-lg-4">
          <article className="tj-event-card tj-event-card-important">
            <div className="tj-event-media">
              <img src="https://cf-images.assettype.com/newindianexpress%2F2026-08-07%2Fxl5ckhwp%2FKavitha.jpg?w=480&auto=format%2Ccompress&fit=max" 
                alt="Telangana Agri-Tech & Soil Conclave" className="tj-event-img" />
              <div className="tj-event-date-badge tj-badge-gold">
                <span className="tj-badge-day">29</span>
                <span className="tj-badge-month">DEC</span>
                <span className="tj-badge-year">2026</span>
              </div>
            </div>
            <div className="tj-event-body">
              <span className="tj-event-category tj-category-gold">Agriculture</span>
              <h3 className="tj-event-title">State Farmer &amp; Irrigation Conclave</h3>
              <p className="tj-event-desc">Sample consultation on sustainable cropping, water conservation, and cooperative support.</p>
              <ul className="tj-event-details">
                <li><i className="bi bi-clock"></i> 09:30 AM – 01:30 PM</li>
                <li><i className="bi bi-geo-alt"></i> [Venue Placeholder], Karimnagar</li>
                <li><i className="bi bi-map"></i> District: Karimnagar</li>
              </ul>
              <a href="/events/state-farmer-irrigation-conclave" className="tj-event-link">
                View Details <i className="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>
        </div>

        {/* Upcoming Card 2 */}
        <div className="col-md-6 col-lg-4">
          <article className="tj-event-card">
            <div className="tj-event-media">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPIUtB7s_WRqmnQgOS_3QSGV77MkzeGvSTL3FdZakk2TcXlp69tmcLU0Mu&s=10" 
                alt="Rural Health Screening Camp" className="tj-event-img" />
              <div className="tj-event-date-badge">
                <span className="tj-badge-day">27</span>
                <span className="tj-badge-month">DEC</span>
                <span className="tj-badge-year">2026</span>
              </div>
            </div>
            <div className="tj-event-body">
              <span className="tj-event-category">Health</span>
              <h3 className="tj-event-title">Preventive Health &amp; Wellness Camp</h3>
              <p className="tj-event-desc">Sample community checkup drive with basic diagnostics and nutrition guidance.</p>
              <ul className="tj-event-details">
                <li><i className="bi bi-clock"></i> 08:30 AM – 02:00 PM</li>
                <li><i className="bi bi-geo-alt"></i> [Venue Placeholder], Nalgonda</li>
                <li><i className="bi bi-map"></i> District: Nalgonda</li>
              </ul>
              <a href="/events/preventive-health-wellness-camp" className="tj-event-link">
                View Details <i className="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>
        </div>

        {/* Upcoming Card 3 */}
        <div className="col-md-6 col-lg-4">
          <article className="tj-event-card">
            <div className="tj-event-media">
              <img src="https://d3lzcn6mbbadaf.cloudfront.net/media/details/ANI-20261212165701.jpg" 
                alt="Digital Skills & Career Fair" className="tj-event-img" />
              <div className="tj-event-date-badge">
                <span className="tj-badge-day">31</span>
                <span className="tj-badge-month">DEC</span>
                <span className="tj-badge-year">2026</span>
              </div>
            </div>
            <div className="tj-event-body">
              <span className="tj-event-category">Employment</span>
              <h3 className="tj-event-title">Regional Skill &amp; Career Orientation</h3>
              <p className="tj-event-desc">Sample guidance forum connecting graduates with vocational training and local mentors.</p>
              <ul className="tj-event-details">
                <li><i className="bi bi-clock"></i> 11:00 AM – 04:00 PM</li>
                <li><i className="bi bi-geo-alt"></i> [Venue Placeholder], Nizamabad</li>
                <li><i className="bi bi-map"></i> District: Nizamabad</li>
              </ul>
              <a href="/events/regional-skill-career-orientation" className="tj-event-link">
                View Details <i className="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
 </>);
};

export default UpcomingEvents;