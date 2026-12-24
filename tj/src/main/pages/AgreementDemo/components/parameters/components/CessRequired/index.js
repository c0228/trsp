import React from "react";

const CessRequired = () =>{
 return (<>
  <div><h5><b>1. What is Cess?</b></h5></div>
  <div>
    <div>Cess is an additional levy imposed by the government for a specified purpose.</div>
    <div>In a stamp-duty transaction, the government may prescribe an additional cess over and above the basic stamp duty.</div>
    <div>For example, suppose a state has the following charges:</div>
    <div className="table-responsive">
    <table className="table table-bordered">
      <thead><tr className="table-dark"><th>Component</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Basic Stamp Duty</td><td>Rs. 500</td></tr>
        <tr><td>Cess</td><td>Rs. 50</td></tr>
        <tr className="table-success"><td>Total</td><td>Rs. 550</td></tr>
      </tbody>
    </table>
    </div>
    <div><code><b>cessRequired: true</b></code> It tells us that cess is marked as a requirement (The 
    API expects some cess-related information or processing for the transaction).</div>
    <div className="table-responsive">
    <table className="table">
     <thead><tr className="table-dark"><td><b>API value</b></td><td><b>Behaviour</b></td></tr></thead>
     <tbody>
        <tr><td><code><b>true</b></code></td><td>Check the applicable stamp article and collect/process the required cess information.</td></tr>
        <tr><td><code><b>false</b></code></td><td>Do not request cess information based on this flag.</td></tr>
        <tr><td><code><b>null</b></code></td><td>Treat as unknown and confirm with eSahayak.</td></tr>
     </tbody>
     	
	
	
    </table>
    </div>
  </div>
 </>);
};

export default CessRequired;