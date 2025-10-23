import React,{useState} from 'react'

const UseStateTask = () => {

     const [amount,setAmount]=useState(100)
     const [text,setText]=useState('')
     const [clear ,setClear] = useState('');
     const [count, setCount] = useState('');
     const [isDarkMode, setIsDarkMode] = useState(false);
     const [isChange,setIsChange]=useState(false);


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


    function handleBox (e) {
      console.log(e.target.value)
    setClear('');
  };

  function changehandler(e){
    setCount(e.target.value);
  };

  // function theamhandler(e){
  //    setMode(e.target.value);
  // }
  const toggleMode = () => {
    setIsDarkMode(!isDarkMode);
  };

    const appStyles = {
    // height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
    color: isDarkMode ? '#ffffff' : '#000000',
    transition: 'all 0.3s ease',
  };

  const buttonStyles = {
    marginTop: '20px',
    padding: '10px 20px',
    cursor: 'pointer',
    backgroundColor: isDarkMode ? '#333' : '#ddd',
    color: isDarkMode ? '#fff' : '#000',
    border: 'none',
    borderRadius: '5px',
  };

  const colorGround=()=>{
    setIsChange(!isChange);
  };

  const colorStyles = {
    // height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isChange ? '#e99f9fff' : '#aba5a5ff',
    color: isChange ? '#ffffff' : '#000000',
    transition: 'all 0.3s ease',
  };

    const btnStyles = {
    marginTop: '20px',
    padding: '10px 20px',
    cursor: 'pointer',
    backgroundColor: isChange ? '#e9ababff' : '#ddd',
    color: isChange ? '#c9c5c5ff' : '#000',
    border: 'none',
    borderRadius: '5px',
  };


  return (
    <div style={{backgroundColor: 'white'}}>
      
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
          <button onclick="theamhandler()">dark mode</button>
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
     {/* Count the character */}
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>Character Counter</h2>
      <input value={count} onChange={changehandler} placeholder="Type something..." style={{ padding: '8px', width: '300px' }}/>
      <p>Character count: {count.length}</p>
    </div>

    {/* Dark mode */}
     <div style={appStyles}>
      <h1>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</h1>
      <button onClick={toggleMode} style={buttonStyles}>
        Toggle {isDarkMode ? 'Light' : 'Dark'} Mode
      </button>
    </div>

    <div style={colorStyles}>
      <h1>{isChange ? 'Dark Mode' : 'Light Mode'}</h1>
      <button onClick={toggleMode} style={btnStyles}>
        onClick {isChange ? 'Light' : 'Dark'} 
      </button>
    </div>



    </div> 
  )
}

export default UseStateTask
