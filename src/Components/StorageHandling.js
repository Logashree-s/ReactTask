import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

function StorageHandling() {
    const [data, setData] = useState("loga shree")
    function handleStorage(){
        localStorage.setItem("username",data)
        localStorage.setItem("mail","loga@gmail.com")
        sessionStorage.setItem("username",data)
    }

  return (
    <div>
        <button onClick={handleStorage}>click</button>
        <button onClick={() => localStorage.removeItem("username")}>clear</button>
        <button onClick={() => localStorage.clear()}>clear all</button>
    </div>
  )
}

export default StorageHandling
