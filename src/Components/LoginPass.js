import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const LoginPass = () => {
    const [username,setUserame]=useState('');
    const [password,setPassword]=useState('');
    const [showpassword,setShowpassword]=useState(false);

    const location=useLocation();
    const navigate=useNavigate();

    function handleSubmit(e){
        e.preventDefault();
        console.log('username:',username);
        console.log('password:',password);
        navigate('/NameFB')
        // setLog({...log,[e.target.value]:e.target.value})
    }
  return (
    <div>
      <form>
        <h1><i> Login page </i></h1>
        <input type='type' name='user' placeholder='Username' onChange={ handleSubmit}></input>
        <input type='type' name='user' placeholder='Username' onChange={ handleSubmit}></input>
        <button>Login now</button>
      </form>
    </div>
  )
}

export default LoginPass
