import React from 'react'
import  "./nav.scss";
import DateDisplay from "./Date.jsx";
const Nav = () => {
  return (
    <div className='nav'>
        <div className='left'>
            <img src="/nav-icon/apple.svg" alt="" />
            <p>Deep</p>
            <p>File</p>
            <p>Window</p>
            <p>Terminal</p>
        </div>
        <div className='right'>
            <img src="/nav-icon/wifi.svg" alt="" />

            <DateDisplay />
        </div>
    </div>
 
  )
}

export default Nav