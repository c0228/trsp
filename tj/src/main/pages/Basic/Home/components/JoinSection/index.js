import React from "react";
import { useBase } from "@MainHooks/useBase/index.js";
import { data } from "./data.js";

const JoinSection = () =>{
 const { lang } = useBase();
 return (<>
  <section id="participate" className="tj-section tj-section--light-gold" aria-labelledby="participate-heading">
      <div className="container">
        <div className="text-center mb-5">
          <span className="tj-eyebrow">{data?.[lang]?.badge}</span>
          <h2 id="participate-heading" className="tj-section-title">{data?.[lang]?.title}</h2>
          <p className="tj-section-lead mx-auto">{data?.[lang]?.desc}</p>
        </div>

        <div className="row g-4">
          {/* Option 1 */}
          {data?.[lang]?.options?.map((d,i)=>{
            return (<div key={i} className="col-lg-4">
                <article className="tj-card">
                <div className={d?.icon?.className} aria-hidden="true">
                    <i className={d?.icon?.name}></i>
                </div>
                <h3 className="tj-card__title">{d?.title}</h3>
                <p className="tj-card__text">{d?.desc}</p>
                <a href="#footer" className={d?.btn?.className}>{d?.btn?.label}</a>
                </article>
            </div>);
          })}
        </div>
      </div>
    </section>
 </>);
};

export default JoinSection;