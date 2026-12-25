import React from "react";
import ContextProvider from 'e-ui-react';
import { BaseProvider } from "@MainHooks/useBase/index.js";
import  { AppRouting } from '@AdminConfig/Routing.js';
import './index.css';

import("react-dom/client").then((ReactDOM)=>{
  ReactDOM.createRoot(document.getElementById("root"))
   .render(
    <ContextProvider variables={{ "test":"Hello" }}>
      <BaseProvider>
      <AppRouting />
      </BaseProvider>
   </ContextProvider>);
 });
 
 