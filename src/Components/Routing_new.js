import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Routing_new() {
    const [name, setName] = useState("logashree")
    const [btn,setbtn]=useState('')

    let nav = useNavigate()
    // let nav1=useNavigate()

    function handleNavigate(){
        setName("hello")
        alert("navigating...to next page..")
        nav("/nametask",{state:name})
    }

    function handleNavigates(){
      setbtn("React")
      alert("Routing... to next page")
      nav("/NameFB",{state:btn})
    }
  return (
    <div>
      <h1>React Router page</h1>
      <Link to="/usestatetask" state={name}> <button >usestate-task</button></Link>
     
      <button onClick={handleNavigate}>name-task</button>
      <Link to="/nametask"><h1>name-task</h1></Link>

    {/* Routing task */}
     <div style={{borderStyle:"solid", borderColor:"black",width:"50%" }}>
      <h1 style={{padding:"10px"}}>Navigate-namefb</h1>
      <div style={{padding:"10px"}}>
      <input type='text' placeholder='Enter your name' onChange={(e) =>setbtn(e.target.value)} />
      </div>
      <Link to="/NameFB" state={btn} style={{padding:"10px"}}>
      <button style={{marginBottom:"20px" }} onClick={handleNavigates}>Click</button>
      </Link>
     </div>
     {localStorage.getItem("mail")} 
    </div>
    
  )
}

export default Routing_new

// npm i react-router-dom
