import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Auth from "@AdminPages/Auth/index.js";
import Dashboard from "@AdminPages/Dashboard/index.js";

export const AppRouting = ()=>{
  return (<BrowserRouter basename="/">
        <Routes>
          <Route exact path="/" element={<Auth />} />
          <Route exact path="/dashboard" element={<Dashboard />} />
        </Routes>
  </BrowserRouter>);
};