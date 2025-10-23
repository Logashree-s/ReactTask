import React, { useEffect, useState } from 'react'

function UseEffectHook() {
    // it is used to manage side effects of a component or life cycle management 
    // useEffect(function,[])
    // [] => the code inside the useeefect will be executed at initial rendering 
    // without [] => the code will be executed at every rendering
    // [state] => the code will be executed whenever state value gets updated

    const [num, setNum] = useState(0)
    const [text, setText] = useState("hello")
    const [val1, setValue1] = useState()
    const [val2, setValue2] = useState()

    useEffect(() => {
        console.log("executed....");
        
    },[num])

    function handleAdd(){
        setNum(Number(val1)+ Number(val2))
    }
     

    useEffect(handleAdd,[val1,val2])
  return (
    <div>
      <button onClick={() => setNum(num+1)}>click

      </button>
      <button onClick={() => setText(() => text=="hello"?"bye":"hello")}>click

      </button>
      <input type='text' onChange={(e) => setValue1(e.target.value)}></input>
      <input type='text' onChange={(e) => setValue2(e.target.value)}></input>
      <button onClick={handleAdd}>add</button>
      {num}--{text}
    </div>
  )
}

export default UseEffectHook
