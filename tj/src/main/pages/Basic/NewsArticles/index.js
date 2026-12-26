import React from "react";
import Header from '@MainTemplates/Header/index.js';
import Jumbotron from "./components/Jumbotron/index.js";
import NewsLayout from "./components/NewsLayout/index.js";
import './index.css';

const NewsArticles = () =>{
  return (<div>
    <Header activeId="news-articles" />
    <Jumbotron />
    <NewsLayout />
  </div>);
};

export default NewsArticles;