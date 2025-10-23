import axios from 'axios';
import React, { useEffect, useState } from 'react'

function UseEffectWithAPIpRac() {

    const[fetch,setFetch]=useState([]);

    function passhandler(){
       axios.get("https://jsonplaceholder.typicode.com/comments")
       .then(rest=>{
           console.log(rest.data);
          setFetch(rest.data);
       })
    }

    useEffect(passhandler,[])

  return (
    <div>
       {fetch.map(i => (
        <table>
          <tr>
            <td>{i.id}</td>
            <td>{i.name}</td>
          </tr>
          
          </table>
      ))}
    </div>

  )
}

export default UseEffectWithAPIpRac
