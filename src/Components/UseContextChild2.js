import React, { useContext } from 'react'
import { dataContext } from './UseContextHook';

function UseContextChild2() {
    const details = useContext(dataContext);
    // const {name,age}=useContext(dataContext);
    console.log(details);
    
  return (
    <div>
        <h1>component 2</h1>
      <h1>Name: {details.name}</h1>
      <h2>Age: {details.age}</h2>   
    </div>
  )
}

export default UseContextChild2
