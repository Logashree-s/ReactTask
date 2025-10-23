import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FormTask = () => {
    const[basic,setBasic]=useState({name:'',email:'',password:''})

    let nav=useNavigate()

    function handleChage(e){
      console.log(e.target.value);
      setBasic({...basic, [e.target.value]:e.target.value});
    };

    function handleSubmit(e){
      e.preventDefault();
      console.log(basic);
      nav("/NameFB",{state:basic})
    }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h1>College</h1>
        <div>
          <input type='text' name='Sname' placeholder='Enter your name'  onChange={handleChage}/><br/><br/>
          <input type='text' name='Semail' placeholder='Enter the Email' onChange={handleChage}/><br/><br/>
          <input type='text' name='Spassword' placeholder='Enter the password'  onChange={handleChage}/><br/><br/>
        </div>
        <button>submit</button>
      </div>
      
    </form>
  )
}

export default FormTask
