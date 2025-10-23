import React from 'react'
import Basic from './Components/Basic'
import ParentProps from './Components/ParentProps'
import Routing from './Components/Routing'

// import PracFB from './Components/PracFB'
// import NameFB from './Components/NameFB'
import UseState from './Components/UseState'
import NameTask from './Components/NameTask'
import Login from './Components/Login'
import UseStateTask from './Components/UseStateTask'
import ReactTask from './Components/ReactTask'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Routing_new from './Components/Routing_new'
import NameFB from './Components/NameFB'
import FormExample from './Components/FormExample'
import FormType from './Components/FormType'
import FormTask from './Components/FormTask'
import LoginPass from './Components/LoginPass'
import StorageHandling from './Components/StorageHandling'
import ReactBasicTask from './Components/ReactBasicTask'
import UseEffectHook from './Components/UseEffectHook'
import UseEffectWithAPI from './Components/UseEffectWithAPI'
import UseEffectWithAPIpRac from './Components/UseEffectWithAPIpRac'
import FakeAPICard from './Components/FakeAPICard'
import DemoAPI from './Components/DemoAPI'
import UseContextHook from './Components/UseContextHook'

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
       {/* <NameTask/>

      <UseStateTask /> */}

      {/* <ReactTask /> */}

      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Routing_new />}></Route>
        <Route path='/usestatetask' element={<UseStateTask />}></Route>
        <Route path='/NameTask' element={<NameTask />}></Route>
        <Route path='/NameFB' element={<NameFB/>}></Route>
        <Route path='/form' element={<FormExample />}></Route>
        <Route path='/type' element={<FormType />}></Route>
        <Route path='/FormTask' element={<FormTask/>}></Route>
        <Route path='/login' element={<LoginPass/>}></Route>
        <Route path='/StorageHandling' element={<StorageHandling/>}></Route>
        <Route path='/reactbasic' element={<ReactBasicTask/>}></Route>
        <Route path='/UseEffectHook' element={<UseEffectHook/>}></Route>
        <Route path='/UseEffectWithAPI' element={<UseEffectWithAPI/>}></Route>
        <Route path='/UseEffectWithAPIpRac' element={<UseEffectWithAPIpRac/>}></Route>
        <Route path='/FakeAPI' element={<FakeAPICard/>}></Route>
        <Route path='/DemoAPI' element={<DemoAPI/>}></Route>
        <Route path='/UseContextHook' element={<UseContextHook/>}></Route>
      </Routes>
      </BrowserRouter>

      {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<Routing_new/>}></Route>
      </Routes>
      </BrowserRouter> */}
      
    </div>
  )
}

export default App
