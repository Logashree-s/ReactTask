import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

function FormExample() {
    const [details, setDetails] = useState()
    const [info,setInfo]=useState()

    let nav = useNavigate()

    function handleChange(e){
        // console.log(e);
        // console.log({...details});
        if(e.target.name==="isAgree"){
          setDetails({...details,[e.target.name]:e.target.checked})
        }
        else{
        setDetails({...details,[e.target.name]:e.target.value})
        }
        //... => spread operater=> it will converts the array or object into individual values
        // let arr =[1,2,3]
        // console.log(...arr);
    }
    function handleSubmit(e){
        e.preventDefault()
        console.log(details);
        nav("/NameFB",{state:info})
    }

    // function handleCh(e){
    //     setInfo({...info,[e.target.name]:e.target.value})
    // }
    // function handleSub(e){
    //     e.preventDefault()
    //     console.log(info);
    // }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' name='username' onChange={handleChange}  ></input>
        <input type='text' name='pwd'  onChange={handleChange}></input>
        <input type='text' name='mail' onChange={handleChange}></input>
        <select name='course' onChange={handleChange}>
          <option>Select course</option>
          <option>Python</option>
          <option>MERN</option>
          <option>Java</option>
        </select>
        <input type='radio' name='gender' onChange={handleChange} value="Male"></input>
        <label>Male</label>
        <input type='radio' name='gender' onChange={handleChange} value="Female"></input>
        <label>Female</label>
        <input type='radio' name='gender' onChange={handleChange} value="others"></input>
        <label>others</label>
        <input type='checkbox' name='isAgree' onChange={handleChange} ></input>

        <label>Agree the terms</label>

        <button>submit</button>
      </form>

    {/* <div style={{marginTop:"20px"}}>
        <form onSubmit={handleSub}>
            <h1>Employee Details</h1>
            <input type='text' name='EId' onChange={handleCh}></input>
            <input type='text' name='Ename' onChange={handleCh}></input>
            <input type='text' name='role' onChange={handleCh}></input>
            <button>submit</button>
        </form>
    </div> */}

    </div>

  

  )
}

export default FormExample
                                                                                                                                                                                                                                                                                                                                                                                                                                   