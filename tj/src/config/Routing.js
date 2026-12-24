import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from "@Pages/Basic/Home/index.js";
import AboutUs from "@Pages/Basic/AboutUs/index.js";
import NewsArticles from "@Pages/Basic/NewsArticles/index.js";
import Events from "@Pages/Basic/Events/index.js";
import ContactUs from "@Pages/Basic/ContactUs/index.js";


export const AppRouting = ()=>{
    return (<BrowserRouter basename="/">
       <Routes>
         <Route exact path="/" element={<Home/>} />
         <Route exact path="/home" element={<Home/>} />
         <Route exact path="/about-us" element={<AboutUs />} />
         <Route exact path="/news-articles" element={<NewsArticles />} />
         <Route exact path="/events" element={<Events />} />
         <Route exact path="/contact-us" element={<ContactUs/>} />
       </Routes>
    </BrowserRouter>);
   };