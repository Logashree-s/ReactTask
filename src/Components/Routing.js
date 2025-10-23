import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Routing = () => {
    let nav = useNavigate();
    function handleparams(){
      console.log('Useparams')
        nav('/params/12')
    }
  return (
    <div>
      <Link to = '/usestate'>
        <button>USE STATE</button>
      </Link>
      <Link to = '/location' state = 'some data'>
        <button>USE LOCATION</button>
      </Link>
      <button onClick={handleparams}>USE PARAMS</button>
      {localStorage.getItem("mail")}
    </div>
  )
}

export default Routing

