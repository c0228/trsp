import React from "react";
import Header from '@MainTemplates/Header/index.js';
import Jumbotron from "./components/Jumbotron/index.js";
import UpcomingEvents from "./components/UpcomingEvents/index.js";
import ExploreCalendar from "./components/ExploreCalendar/index.js";
import BePart from "./components/BePart/index.js";
import './index.css';

const Events = () =>{
 return (<div>
   <Header activeId="events" />
   <Jumbotron />
   <UpcomingEvents />
   <ExploreCalendar />
   <BePart />
 </div>);
};

export default Events;