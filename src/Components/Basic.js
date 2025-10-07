import React from 'react'

const Basic = () => {
    let a = 10;
    let name = 'Alpha';
    let stud = {
        name : 'Beta',
        class : 9
    }
    let arr = ['red', 'blue', 'orange', 'green']
    let arobj = [{id:1, name:'Gama'}, {id:2, name:'Omega'}]
  return (
    <div>
      <h1>{a} rupees</h1>
      <h2>{name}</h2>
      <h3>{stud.name}</h3>
      {arr.map(item=><p>{item}</p>)}
      {arobj.map(str=>(<p>{str.id} {str.name}</p>))}
    </div>
  )
}

export default Basic
