import React from "react";
import Header from '@MainTemplates/Header/index.js';
import { HeaderMenu } from '@MainConfig/HeaderMenu.js';

const UserAuthentication = () =>{
 return (<div>
    <Header menulinks={HeaderMenu} activeId="Home" />
 </div>);
};

export default UserAuthentication;