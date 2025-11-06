import React from "react";
import  {Link } from "react-router-dom";

const Header=()=>{
    return(<nav class="navbar navbar-expand-lg navbar-light header-container">
  <div class="container-fluid">
    <Link class="navbar-brand" to={'/'}>Vitabit</Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse navbar-container" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <Link class="nav-link " aria-current="page" to={'/'}>Home</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link" to={'/About'}>About</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link " to={'/Our-team'}>Ourteam</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link "  to={'/Contacts'}>Contacts</Link>
        </li>
        <li class="nav-item">
        </li>
      </ul>
    </div>
  </div>
</nav>
    
    
    )
}
export default Header;