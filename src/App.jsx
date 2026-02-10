import React from 'react'
import "./app.scss";
import Dock from "./component/Dock.jsx";
import Nav from "./component/Nav.jsx";
import Github from "./windows/github.jsx";
const App = () => {
  return (
 <>
  <main>
    <Nav />
    <Dock />
    <Github />    
  </main>
 </>
  )
}

export default App
