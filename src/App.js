import Home from './pages/Home';
import 'bootstrap/dist/css/bootstrap.min.css';
import  Router ,{ BrowserRouter } from 'react-router-dom';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Ourteam from './pages/Ourteam';
import Contacts from './pages/Contacts';
import About from './pages/About'; // if used
import "./App.css"
import 'jquery';
import'popper.js';
import 'bootstrap/dist/js/bootstrap.min.js';

function App() {
  return (
   <BrowserRouter> 
  <Routes>
    <Route path="/"element={<Home/>}/>
     <Route path="/Our-team"element={<Ourteam/>}/>
      <Route path="/Contacts"element={<Contacts/>}/>
      <Route path="/About"element={<About/>}/>
  </Routes>
   </BrowserRouter>
  )
}

export default App;
