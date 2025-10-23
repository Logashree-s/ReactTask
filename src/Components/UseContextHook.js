import React, { createContext } from 'react'
import UseContextChild1 from './UseContextChild1'

export const dataContext = createContext()
function UseContextHook() {

  return (
    <dataContext.Provider value={{name:"John", age:30}}>
    <div>
        <h1>Parent component</h1>
      <UseContextChild1 />
    </div>
    </dataContext.Provider>
  )
}

export default UseContextHook
