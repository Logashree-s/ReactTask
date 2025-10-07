import React,{useState} from 'react'

const UseStateTask = () => {

     const [amount,setAmount]=useState(100)
     const [text,setText]=useState('')
    //  const [theam,setTheam]=useState('')
     const [clear ,setClear] = useState('');


        function amounthandler(e){
        console.log(e);
        console.log(e.target);
        console.log(e.target.value);
        setAmount(e.target.value)
    }

    function texthandler(e){
        console.log(e.target.value);
        setText(e.target.value)
    }

    // function myFunction() {
    //    var element = document.body;
    //    element.classList.toggle("dark-mode");
    // }

    function handleBox (e) {
      console.log(e.target.value)
    setClear('');
  };


  return (
    <div>
      
      <div>
        <h1>Cash Counter</h1>

        {/* <button onClick={e=>setAmount(e.target.value)}>+</button> */}
        {/* <form>
  <label for="gender">Gender:</label>
  <input type="radio"  name="amount" value="200">
  <label for="200">200</label><br>
  <input type="radio"  name="amount" value="300">
  <label for="female">300</label>
</form> */}

        {/* <input placeholder='Amount' onChange={e=>setAmount(e.target.value)}/> */}
        <button onClick={e=>setAmount(amount-2)}>-</button>

         <p>{amount}</p>

        <button onClick={e=>setAmount(amount+1)}>+</button>
      </div>

      {/* <input onChange={namehandler} /> */}

      <div>
        <h1>Name </h1>
         <input placeholder='Enter your name' onChange={texthandler} />
            <p>{text}</p>
      </div>

      {/* <div>
          <button onclick="myFunction()">Toggle dark mode</button>
      </div> */}
      <div style={{ padding: '20px' }}>
      <input
        type='clear'
        value={clear}
        onChange={(e) => setClear(e.target.value)}
        placeholder="Type something..."

        style={{ padding: '8px', fontSize: '16px', width: '250px' }}
      />
      <button
        onClick={handleBox}
        style={{
          marginLeft: '10px',
          padding: '8px 16px',
          fontSize: '16px'
        }}
      >
        Clear
      </button>
    </div>
    </div> 
  )
}

export default UseStateTask
