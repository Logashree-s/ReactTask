import axios from 'axios';
import React, { useState } from 'react'

function DemoAPI() {

    const[datademo, setDatademo]=useState([]);

    function demohandler(){
        axios.get("https://fakestoreapi.com/products")
        .then (tab=>{
            console.log(tab.datademo);
            setDatademo(tab.datademo);  
        })
    }
    
  return (
    <div>
      
    </div>
  )
}

export default DemoAPI
