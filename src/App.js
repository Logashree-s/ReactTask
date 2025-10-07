import React from 'react'
import Basic from './Components/Basic'
import ParentProps from './Components/ParentProps'
import Routing from './Components/Routing'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import PracFB from './Components/PracFB'
// import NameFB from './Components/NameFB'
import UseState from './Components/UseState'
import NameTask from './Components/NameTask'
import Login from './Components/Login'
import UseStateTask from './Components/UseStateTask'
import ReactTask from './Components/ReactTask'


const App = () => {
  return (
    <div>
      {/* <BrowserRouter>
      <Routes>
      <Route path='/' element={<Basic />}/>
      <Route path='/props' element={<ParentProps />}/>
      <Route path='/routing' element={<Routing />}/>
      <Route path='/usestate' element={<UseState />}/>
      </Routes>
      </BrowserRouter> */}

      {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<PracFB/>}/> 
        <Route path='/prac' element={<NameFB/>}/>
      </Routes>
      </BrowserRouter> */}

      {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<NameTask/>}/>
        <Route path='/Login/:name'element={<Login/>}/>
      </Routes>
      </BrowserRouter>  */}
       {/* <NameTask/> */}

      {/* <UseStateTask/> */}
      <ReactTask />
    </div>
  )
}

export default App
