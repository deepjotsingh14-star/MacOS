import React from 'react'
import { Rnd } from "react-rnd";
import "./macwindow.scss";
const macwindow = ({children}) => {
  return (
    <Rnd> 
        {/* <img src="" height={300} width={300} alt="" /> */}
        <div className="window" >
            <div className="nav">
                <div className="dots">
                     <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
                </div>
                <div className="title">
                  deep -zsh
                </div>
            </div>
            <div className="main">
              {children}
            </div>
        </div>
    </Rnd>
   
  )
}

export default macwindow