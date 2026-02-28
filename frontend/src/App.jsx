import React from 'react'
import Navbar from './components/Navbar'
import { Home } from 'lucide-react'
import Homepage from './pages/Homepage'
import { Route, Routes } from 'react-router'
import Moviepage from './pages/Moviepage'
import Signin from './pages/Signin'
import Signup from './pages/Signup'

const App = () => {
  return (
    <div>
    <Navbar/>

    <Routes>
      <Route path={"/"} element={<Homepage classname = "overscroll-auto"/>}/>
      <Route path={"/movies/:id"} element={<Moviepage/>}/>
      <Route path={"/signin"} element = {<Signin/>}/>
      <Route path={"/signup"} element = {<Signup/>}/>
    </Routes>

    </div>
  )

}

export default App