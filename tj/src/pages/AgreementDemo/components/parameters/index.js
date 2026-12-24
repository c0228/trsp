import React, { useState, useEffect } from "react";
import { Accordian } from "e-ui-react";
import AmountMultipleOf from "./components/AmountMultipleOf/index.js";
import CessRequired from "./components/CessRequired/index.js";

const Parameters = ({ stateData }) =>{
 const [selectedState, setSelectedState] = useState();
 useEffect(()=>{
	setSelectedState(stateData);
 },[stateData]);
 return (<>
  <Accordian id="AccordianExample" 
    data={[{ id:"Item#1", title: (<><code><b>amountMultipleOf</b></code> <b>{String(selectedState?.amountMultipleOf)}</b></>), component:<AmountMultipleOf /> },
		{ id:"Item#2", title: (<><code><b>cessRequired</b></code> <b>{String(selectedState?.cessRequired)}</b></>), component:<CessRequired /> }
	]} 
  />
 </>);
};

export default Parameters;