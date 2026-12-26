import React from "react";
import { ContainerFluid, Row, Col } from "e-ui-react";
import './index.css';

const StayConnect = () =>{
 return (<>
  <ContainerFluid>
    <Row>
        <Col md={12}>
              <section className="tj-home-social" aria-labelledby="tj-social-heading">
      <div className="tj-container tj-social-inner">
        <div>
          <h2 id="tj-social-heading" className="tj-social-title">Stay Connected with Telangana Jagruthi</h2>
          <p className="tj-social-desc">Follow our latest stories, activities, initiatives and community updates.</p>
        </div>

        <div className="tj-social-links">
          <a href="https://example.com/facebook" className="tj-social-btn" aria-label="Facebook (placeholder)">
            <i className="bi bi-facebook" aria-hidden="true"></i>
            <span>Facebook</span>
          </a>
          <a href="https://example.com/instagram" className="tj-social-btn" aria-label="Instagram (placeholder)">
            <i className="bi bi-instagram" aria-hidden="true"></i>
            <span>Instagram</span>
          </a>
          <a href="https://example.com/youtube" className="tj-social-btn" aria-label="YouTube (placeholder)">
            <i className="bi bi-youtube" aria-hidden="true"></i>
            <span>YouTube</span>
          </a>
          <a href="https://example.com/x" className="tj-social-btn" aria-label="X Twitter (placeholder)">
            <i className="bi bi-twitter-x" aria-hidden="true"></i>
            <span>X (Twitter)</span>
          </a>
        </div>
      </div>
    </section>
        </Col>
    </Row>
  </ContainerFluid>
 </>);
};

export default StayConnect;