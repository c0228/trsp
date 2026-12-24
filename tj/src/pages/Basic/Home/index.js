import React from "react";
import Header from '@Templates/Header/index.js';
import JoinSection from './components/JoinSection/index.js';

const Home = () =>{
 return (<div>
  <Header activeId="home" />
  <JoinSection />
 </div>);
};

export default Home;