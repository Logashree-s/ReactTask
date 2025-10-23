import axios from 'axios'
import React, { useEffect, useState } from 'react'

function UseEffectWithAPI() {

    const [todos, setTodos] = useState([])

    function handleTodos(){
        axios.get("https://jsonplaceholder.typicode.com/todos")
        .then(res => {
            console.log(res.data);
            setTodos(res.data)
        })
    }
    useEffect(handleTodos,[])

  return (
    <div>
      {todos.map(i => (
        <li>{i.id}---{i.title}</li>
      ))}
    </div>
  )
}

export default UseEffectWithAPI
// npm install axios
