import React, { useState } from 'react'
import './NameTask.css'
import { useLocation, useNavigate } from 'react-router-dom'


const NameTask = () => {


    const [name,setName]=useState('shree')
    const [colorth,setcolorTh]=useState('yellow')
    const [text,setText]=useState('')


    let location = useLocation()
    console.log(location);
    

    function namehandler(e){
        console.log(e);
        console.log(e.target);
        console.log(e.target.value);
        setName(e.target.value)
    }

    function texthandler(e){
        console.log(e.target.value);
        setName(e.target.value)
    }

    const fruitscolors=['red','orange','green','blue','pink']
  return (
    <div style={{backgroundColor:colorth}}>
        <div className='head'>
            <h1>Login Page</h1></div>

            <input onChange={namehandler} />
            <p>{name}</p>


<input placeholder='choose theme' onChange={e=>setcolorTh(e.target.value)}/>

{
    fruitscolors.map(clr=><button style={{backgroundColor:clr}}>{clr}</button>)
}

<div>
    <input placeholder='Text any thing what you think.-.' onChange={e=>setText(e.target.value)}/>
</div>

        {/* <div id='name'>
         </div>
         <div>
         </div>
         <div>

         </div>
         <div>
         <input className='box' type="text" placeholder="Enter your Email"/>
         </div>
      
      <div>
        <button className='log' onClick={() => window.open('/Login')}>Login</button>
        </div> */}

        {location.state}
        
    </div>
  )
}

export default NameTask
