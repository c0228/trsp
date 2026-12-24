import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AgreementDemo from "../pages/AgreementDemo/index.js";

import Home from "@Pages/Basic/Home/index.js";
import AboutUs from "@Pages/Basic/AboutUs/index.js";
import ContactUs from "@Pages/Basic/ContactUs/index.js";

import TenantSearch from "@Pages/Basic/TenantSearch/index.js";
import CaseStudies from "@Pages/Basic/CaseStudies/index.js";
import CookiePolicy from "@Pages/Rules/CookiePolicy/index.js";
import LegalCompliance from "@Pages/Rules/LegalCompliance/index.js";
import OnlineRentalAgreements from "@Pages/Rules/OnlineRentalAgreements/index.js";
import PrivacyPolicy from "@Pages/Rules/PrivacyPolicy/index.js";
import TermsOfUse from "@Pages/Rules/TermsOfUse/index.js";


import StampDutyCalculatorBak from "@Pages/StDCBak/index.js";
import StampDutyCalculator from "@Pages/StampDutyCalculator/index.js";
import RAForm from "@Pages/Forms/RAForm/index.js";

import Itenary from "@Pages/Itenary/index.js";
import Menu from "@Pages/Menu/index.js";

export const AppRouting = ()=>{
    return (<BrowserRouter basename="/">
       <Routes>
         <Route exact path="/" element={<Home/>} />
         <Route exact path="/home" element={<Home/>} />
         <Route exact path="/about-us" element={<AboutUs />} />
         <Route exact path="/contact-us" element={<ContactUs/>} />

         <Route exact path="/stamp-duty-calculator-bak" element={<StampDutyCalculatorBak />} />
         <Route exact path="/stamp-duty-calculator" element={<StampDutyCalculator />} />
         <Route exact path="/rental-agreement-form" element={<RAForm/>} />

         <Route exact path="/itenary" element={<Itenary/>} />
         <Route exact path="/menu" element={<Menu />} />
       </Routes>
    </BrowserRouter>);
   };