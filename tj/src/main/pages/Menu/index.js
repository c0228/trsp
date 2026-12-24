import React from "react";
import Header from '@MainTemplates/Header/index.js';
import { HeaderMenu } from '@MainConfig/HeaderMenu.js';

const Menu = ()=>{
 return (<>
 <Header menulinks={HeaderMenu} activeId="Menu" />
 Menu Page
 </>);
};

export default Menu;