import React from 'react'
import './navbar.css';
import Userform from '../Userform/userForm';


const Navbar = () => {
  return (
    <>
      <div className="row">
        <div className="main-container">
          <nav>
            <ul>
              <li><a href="Home">Home</a></li>
              <li><a href="Card">Card</a></li>
            </ul>
          </nav>
          <div className="container">
              <Userform/>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar