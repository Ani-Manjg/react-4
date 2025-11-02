import React from 'react'
import { Outlet } from "react-router-dom";
import NavBar from './components/NavBar';


function App() {
  return (
    <div>
      <NavBar/>
      <main style={{ padding: "20px"}}>
        <Outlet/>
      </main>
    </div>
  )
}

export default App