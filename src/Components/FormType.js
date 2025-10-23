import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FormType = () => {
    const [info,setInfo]=useState()

    let nav=useNavigate()

    function chhandler(e){
       console.log({...info})
       setInfo({...info,[e.target.name]:e.target.value})
    }
    function subhandler(e){
        e.preventDefault()
        console.log(info);
        nav("/NameFB",{state:info})
    }
  return (
    <div>
         <div style={{marginTop:"20px"}}>
        <form onSubmit={subhandler}>
            <h1>Employee Details</h1>
            <input type='text' name='EId' onChange={chhandler}></input>
            <input type='text' name='Ename' onChange={chhandler}></input>
            <input type='text' name='role' onChange={chhandler}></input>
            
            <button>submit</button>
            
        </form>
    </div>
    </div>
  )
}

export default FormType

