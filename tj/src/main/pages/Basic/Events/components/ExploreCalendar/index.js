import React from "react";
import { Row, Col } from "e-ui-react";

const ExploreCalendar = () =>{
 const CalendarSection = () =>{
    return (<div class="tj-calendar-wrapper">
        {/* A. Calendar Header */}
        <div class="tj-calendar-header">
          <div class="tj-calendar-title-group">
            <h3 class="tj-calendar-month">December 2026</h3>
          </div>
          <div class="tj-calendar-controls">
            <a href="?month=2026-11" class="tj-cal-btn" aria-label="Previous Month">
              <i class="bi bi-chevron-left"></i>
            </a>
            <a href="?date=2026-12-26" class="tj-cal-btn tj-cal-today-btn">Today</a>
            <a href="?month=2027-01" class="tj-cal-btn" aria-label="Next Month">
              <i class="bi bi-chevron-right"></i>
            </a>
          </div>
        </div>

        {/* B & C. 7-Column Calendar Grid (Dec 1, 2026 = Tuesday) */}
        <div class="tj-calendar-grid" role="grid" aria-label="December 2026 Calendar">
          <div class="tj-calendar-weekday" role="columnheader">Sun</div>
          <div class="tj-calendar-weekday" role="columnheader">Mon</div>
          <div class="tj-calendar-weekday" role="columnheader">Tue</div>
          <div class="tj-calendar-weekday" role="columnheader">Wed</div>
          <div class="tj-calendar-weekday" role="columnheader">Thu</div>
          <div class="tj-calendar-weekday" role="columnheader">Fri</div>
          <div class="tj-calendar-weekday" role="columnheader">Sat</div>

          {/* Leading empty cells (Sun, Mon) */}
          <span class="tj-calendar-empty" aria-hidden="true"></span>
          <span class="tj-calendar-empty" aria-hidden="true"></span>

          {/* Days 1 to 31 */}
          <a href="?date=2026-12-01" class="tj-calendar-date tj-past-date">1</a>
          <a href="?date=2026-12-02" class="tj-calendar-date tj-past-date tj-has-event">2<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-03" class="tj-calendar-date tj-past-date">3</a>
          <a href="?date=2026-12-04" class="tj-calendar-date tj-past-date">4</a>
          <a href="?date=2026-12-05" class="tj-calendar-date tj-past-date tj-has-event">5<span class="tj-event-dot"></span></a>

          <a href="?date=2026-12-06" class="tj-calendar-date tj-past-date">6</a>
          <a href="?date=2026-12-07" class="tj-calendar-date tj-past-date">7</a>
          <a href="?date=2026-12-08" class="tj-calendar-date tj-past-date tj-important-event">8<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-09" class="tj-calendar-date tj-past-date">9</a>
          <a href="?date=2026-12-10" class="tj-calendar-date tj-past-date">10</a>
          <a href="?date=2026-12-11" class="tj-calendar-date tj-past-date tj-has-event">11<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-12" class="tj-calendar-date tj-past-date">12</a>

          <a href="?date=2026-12-13" class="tj-calendar-date tj-past-date">13</a>
          <a href="?date=2026-12-14" class="tj-calendar-date tj-past-date tj-has-event">14<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-15" class="tj-calendar-date tj-past-date">15</a>
          <a href="?date=2026-12-16" class="tj-calendar-date tj-past-date">16</a>
          <a href="?date=2026-12-17" class="tj-calendar-date tj-past-date tj-has-event">17<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-18" class="tj-calendar-date tj-past-date">18</a>
          <a href="?date=2026-12-19" class="tj-calendar-date tj-past-date tj-important-event">19<span class="tj-event-dot"></span></a>

          <a href="?date=2026-12-20" class="tj-calendar-date tj-past-date">20</a>
          <a href="?date=2026-12-21" class="tj-calendar-date tj-past-date">21</a>
          <a href="?date=2026-12-22" class="tj-calendar-date tj-past-date tj-has-event">22<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-23" class="tj-calendar-date tj-past-date">23</a>
          <a href="?date=2026-12-24" class="tj-calendar-date tj-past-date">24</a>
          <a href="?date=2026-12-25" class="tj-calendar-date tj-past-date tj-has-event">25<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-26" class="tj-calendar-date tj-today tj-selected-date tj-has-event" aria-current="date">26<span class="tj-event-dot"></span></a>

          <a href="?date=2026-12-27" class="tj-calendar-date tj-has-event">27<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-28" class="tj-calendar-date">28</a>
          <a href="?date=2026-12-29" class="tj-calendar-date tj-important-event">29<span class="tj-event-dot"></span></a>
          <a href="?date=2026-12-30" class="tj-calendar-date">30</a>
          <a href="?date=2026-12-31" class="tj-calendar-date tj-has-event">31<span class="tj-event-dot"></span></a>
        </div>

        {/* Calendar Legend */}
        <div class="tj-calendar-legend" aria-label="Calendar Legend">
          <div class="tj-legend-item"><span class="tj-legend-swatch tj-swatch-normal"></span> Normal Date</div>
          <div class="tj-legend-item"><span class="tj-legend-swatch tj-swatch-today"></span> Today</div>
          <div class="tj-legend-item"><span class="tj-legend-swatch tj-swatch-event"></span> Scheduled Event</div>
          <div class="tj-legend-item"><span class="tj-legend-swatch tj-swatch-important"></span> Important Event</div>
          <div class="tj-legend-item"><span class="tj-legend-swatch tj-swatch-selected"></span> Selected Date</div>
          <div class="tj-legend-item"><span class="tj-legend-swatch tj-swatch-past"></span> Past Date</div>
        </div>
      </div>);
 };
 const ScheduledEvent = () =>{
    return (<>
        <section>
    <div>
      <div>
        <div>
          
        </div>
      </div>

      <div class="row g-4">
        {/* Event 1 */}
        <div class="col-md-6 col-lg-6">
          <article class="tj-event-card">
            <div class="tj-event-media">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRrQaDv14U2eCcRzXdB_Yt1-bpbZMktULTOG5-gy0F0hEb7rZt5dI-jFI2&s=10" 
                alt="Community Awareness Programme gathering" class="tj-event-img" />
            </div>
            <div class="tj-event-body">
              <div class="tj-event-top-row">
                <span class="tj-event-category">Community Development</span>
                <span class="tj-event-date-inline">26 Dec 2026</span>
              </div>
              <h3 class="tj-event-title">Community Awareness Programme</h3>
              <p class="tj-event-desc">Sample public dialogue on civic participation, local welfare awareness, and neighbourhood coordination.</p>
              <ul class="tj-event-details">
                <li><i class="bi bi-clock"></i> 10:00 AM – 01:00 PM</li>
                <li><i class="bi bi-geo-alt"></i> [Venue Placeholder], Hyderabad</li>
                <li><i class="bi bi-map"></i> District: Hyderabad</li>
              </ul>
              <a href="/events/community-awareness-programme" class="tj-event-link">
                View Details <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>
        </div>

        {/* Event 2 */}
        <div class="col-md-6 col-lg-6">
          <article class="tj-event-card">
            <div class="tj-event-media">
              <img src="https://www.deccanchronicle.com/h-upload/2025/09/21/1960206-21-pic-bathukamma1.webp" 
                alt="Youth Development Initiative workshop" class="tj-event-img" />
            </div>
            <div class="tj-event-body">
              <div class="tj-event-top-row">
                <span class="tj-event-category">Youth Development</span>
                <span class="tj-event-date-inline">26 Dec 2026</span>
              </div>
              <h3 class="tj-event-title">Youth Development Initiative</h3>
              <p class="tj-event-desc">Sample mentorship roundtable focused on career readiness, digital literacy, and volunteering.</p>
              <ul class="tj-event-details">
                <li><i class="bi bi-clock"></i> 02:00 PM – 05:00 PM</li>
                <li><i class="bi bi-geo-alt"></i> [Venue Placeholder], Rangareddy</li>
                <li><i class="bi bi-map"></i> District: Rangareddy</li>
              </ul>
              <a href="/events/youth-development-initiative" class="tj-event-link">
                View Details <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>
        </div>

        {/* Event 3 */}
        <div class="col-md-6 col-lg-6">
          <article class="tj-event-card">
            <div class="tj-event-media">
              <img src="https://telanganajagruthi.org/wp-content/uploads/2025/12/kalvakuntla-kavitha-telangana-movement-artists-meeting.jpeg" 
                alt="Women Empowerment Meeting session" class="tj-event-img" />
            </div>
            <div class="tj-event-body">
              <div class="tj-event-top-row">
                <span class="tj-event-category">Women Empowerment</span>
                <span class="tj-event-date-inline">26 Dec 2026</span>
              </div>
              <h3 class="tj-event-title">Women Empowerment Meeting</h3>
              <p class="tj-event-desc">Sample self-help group consultation addressing entrepreneurship pathways, health, and legal aid.</p>
              <ul class="tj-event-details">
                <li><i class="bi bi-clock"></i> 05:00 PM – 07:00 PM</li>
                <li><i class="bi bi-geo-alt"></i> [Venue Placeholder], Warangal</li>
                <li><i class="bi bi-map"></i> District: Warangal</li>
              </ul>
              <a href="/events/women-empowerment-meeting" class="tj-event-link">
                View Details <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>
        </div>

        {/* Event 4 */}
        <div class="col-md-6 col-lg-6">
          <article class="tj-event-card">
            <div class="tj-event-media">
              <img src="https://assets.thehansindia.com/h-upload/2019/10/02/222380-3.webp" 
                alt="Women Empowerment Meeting session" class="tj-event-img" />
            </div>
            <div class="tj-event-body">
              <div class="tj-event-top-row">
                <span class="tj-event-category">Women Empowerment</span>
                <span class="tj-event-date-inline">26 Dec 2026</span>
              </div>
              <h3 class="tj-event-title">Women Empowerment Meeting</h3>
              <p class="tj-event-desc">Sample self-help group consultation addressing entrepreneurship pathways, health, and legal aid.</p>
              <ul class="tj-event-details">
                <li><i class="bi bi-clock"></i> 05:00 PM – 07:00 PM</li>
                <li><i class="bi bi-geo-alt"></i> [Venue Placeholder], Warangal</li>
                <li><i class="bi bi-map"></i> District: Warangal</li>
              </ul>
              <a href="/events/women-empowerment-meeting" class="tj-event-link">
                View Details <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>
        </div>

      </div>

      {/* Empty State Reference Markup (hidden in static demo via CSS class; backend can toggle) */}
      <div class="tj-empty-state tj-empty-hidden" aria-hidden="true">
        <i class="bi bi-calendar-x"></i>
        <h3>No Events Scheduled</h3>
        <p>Explore other dates to discover upcoming activities across Telangana.</p>
        <a href="#upcoming-events" class="tj-btn tj-btn-primary">Browse Upcoming Events</a>
      </div>
    </div>
  </section>
    </>);
 };
 return (<>
 <section>
    <div class="container-fluid mb-5">
      <Row>
        <Col md={12}>
            <div>
                <h2>Explore Events Calendar</h2>
                <p>Select a date to discover scheduled events and activities.</p>
                <div className="tj-selected-meta mb-2">
                    <i className="bi bi-calendar-check"></i>
                    <span>Selected Date: <strong>Saturday, 26 December 2026</strong></span>
                </div>
            </div>
        </Col>
      </Row>
      <Row>
        <Col md={4}><CalendarSection /></Col>
        <Col md={8}><ScheduledEvent /></Col>
      </Row>
    </div>
  </section>
 </>);
};

export default ExploreCalendar;