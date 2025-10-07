import React from 'react'
import './PracFB.css';
const PracFB = () => {
    let title='Face Book';
  return (
    <div>
    <div className='main'>
      <div className='top'>
        <h1 className='heading'>{title}</h1>
      </div>
      <div className='down'>
        {/* <link to ='/prac'> */}
        <input className='box' type="text" placeholder="Enter your name"/>
        {/* </link> */}
        <input className='box' type="text" placeholder="Email Address"/>
      </div>
      </div>
    </div>
  )
}

export default PracFB