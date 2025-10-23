import React from 'react'
import { useLocation } from 'react-router-dom'

const NameFB = () => {

  let location = useLocation()
  console.log(location);
  
  return (
    <div>
        <h1>
          <i>
           Your login is successfully completed    
          </i>
        </h1>
        {/* {location.state.EId}<br/>
        {location.state.Ename}<br/>
        {location.state.role}<br/>
        {location.state.name}<br/>
        {location.state.mail}<br/>
        {location.state.Sname}<br/>
        {location.state.Semail}<br/>
        {location.state.Spassword} */}
        {location.state.Rname}
    </div>
  )
}

export default NameFB
