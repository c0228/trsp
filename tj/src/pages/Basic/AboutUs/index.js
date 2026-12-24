import React from "react";
import Header from '@Templates/Header/index.js';
import { HeaderMenu } from '@Config/HeaderMenu.js';

const AboutUs = () =>{
 return (<div>
    <Header menulinks={HeaderMenu} activeId="about-us" />
 </div>);
};

export default AboutUs;