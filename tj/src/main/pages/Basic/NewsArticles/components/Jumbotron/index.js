import React from "react";

const Jumbotron = () =>{
 return (<>
    <section className="tj-news-hero">
      <div className="tj-container">
        <div className="tj-hero-content">
          <span className="tj-hero-badge">
            <i className="bi bi-newspaper"></i> NEWS &amp; ARTICLES
          </span>
          <h1 className="tj-hero-title">News, Stories &amp; Perspectives</h1>
          <p className="tj-hero-description">
            Stay informed about Telangana Jagruthi's activities, initiatives, social movements and developments across Telangana.
          </p>
          <nav aria-label="Breadcrumb">
            <ol className="tj-breadcrumb">
              <li><a href="/">Home</a></li>
              <li className="tj-breadcrumb-sep"><i className="bi bi-chevron-right"></i></li>
              <li className="tj-breadcrumb-current" aria-current="page">News &amp; Articles</li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
 </>);
};

export default Jumbotron;