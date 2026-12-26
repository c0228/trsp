import React from "react";

const Jumbotron = () =>{
 return (<>
 <section className="tj-events-hero">
    <div className="container-fluid">
      <span className="tj-hero-badge">
        <i className="bi bi-calendar3-event"></i>
        EVENTS &amp; CALENDAR
      </span>
      <h1 className="tj-hero-title">Explore Events Calendar</h1>
      <p className="tj-hero-desc">
        Explore upcoming programmes, community gatherings, initiatives and activities organized by Telangana Jagruthi across Telangana.
      </p>
      <nav className="tj-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Events &amp; Calendar</span>
      </nav>
    </div>
  </section>
 </>);
};

export default Jumbotron;