import React from "react";
import Header from '@MainTemplates/Header/index.js';
import DynamicCarousel from "@MainComponents/DynamicCarousel/index.js";
import { data } from "@MainComponents/DynamicCarousel/data.js";
import JoinSection from './components/JoinSection/index.js';
import StayConnect from './components/StayConnect/index.js';

const Home = () =>{
 return (<div>
  <Header activeId="home" />
  <DynamicCarousel data={data} autoplay={true} interval={5000} />
  <JoinSection />
  <StayConnect />
 </div>);
};

export default Home;