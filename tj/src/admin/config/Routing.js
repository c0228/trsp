import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Auth from "@AdminPages/Auth/index.js";

export const AppRouting = ()=>{
  return (<BrowserRouter basename="/">
        <Routes>
          <Route exact path="/" element={<Auth />} />
        </Routes>
  </BrowserRouter>);
};