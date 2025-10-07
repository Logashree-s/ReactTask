import React, { useState } from 'react';

const ReactTask = () => {
  const [amount, setAmount] = useState('');
  const [gstResult, setGstResult] = useState('');
  const [mark, setMark] = useState('');
  const [grade, setGrade] = useState('');
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  const [price, setPrice] = useState('');
  const [discountAmount, setDiscountAmount] = useState('');
  const [finalPrice, setFinalPrice] = useState('');

  function feesHandler (e){
     console.log(e.target.value);
     setAmount(e.target.value)
    const fees =(amount); 

    if (fees >= 0 && fees <=1000) {
      setGstResult('The GST is 0%');
    } 
    else if (fees >= 1001 && fees <= 7500) {
    setGstResult('The GST is 12%');
    } 
    else if (fees > 7500) {
      setGstResult('The GST is 18%');
    } 
    else {
      setGstResult('Something went wrong');
    }
  
  };
function gradeHandler(e) {
    const inputMark = parseInt(e.target.value, 10);
    setMark(e.target.value);

    if (inputMark >= 90 && inputMark <= 100) {
      setGrade('Grade A');
    } 
    else if (inputMark >= 80 && inputMark <= 89) {
      setGrade('Grade B');
    } 
    else if (inputMark >= 70 && inputMark <= 79) {
      setGrade('Grade C');
    }
     else if (inputMark >= 60 && inputMark <= 69) {
      setGrade('Grade D');
    } 
    else if (inputMark < 60 && inputMark >= 0) {
      setGrade('Fail');
    }
     else {
      setGrade('Error');

}  
};

  function handleChange (e) {
    const input = e.target.value;
    setCelsius(input);
    const c = parseFloat(input);
    if (!isNaN(c)) {
      const f = (9 / 5) * c + 32;
      setFahrenheit(f.toFixed(2)); 
    } else {
      setFahrenheit('');
    }
  };

  function handlePriceChange(e){
    const inputPrice = parseFloat(e.target.value);
    setPrice(e.target.value);

    if (!isNaN(inputPrice)) {
      const discount = 0.05 * inputPrice; 
      const final = inputPrice - discount;

      setDiscountAmount(discount.toFixed(2));
      setFinalPrice(final.toFixed(2));
    } else {
      setDiscountAmount('');
      setFinalPrice('');
    }
  };


  return (

    //GST calculator
    <div style={{ padding: '20px' }}>
      <h2>GST Calculator</h2>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button onClick={feesHandler}>Check GST</button>

        <div style={{ marginTop: '20px', fontWeight: 'bold' }}>
          {gstResult}
        </div>


      {/* //Grade calculator */}

      <div>
      <h2>Enter Marks</h2>
      <input type="number" value={mark} onChange={gradeHandler} placeholder="Enter mark" />
      <h3>{grade && 'Result: {grade}'}</h3>
    </div>

    {/* Celsius to Fahrenheit */}
     <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Find Temperature </h2>
        Enter Temperature in Celsius:
        <input type="number" value={celsius}  onChange={handleChange} placeholder="Enter to find" style={{ marginLeft: '10px' }}/>
      {fahrenheit !== '' && (
        <h3>
          Fahrenheit: <span>{fahrenheit}°F</span>
        </h3>
      )}
    </div>

    {/* Percentage */}
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>TV Discount Calculator</h2>
        Enter TV Price :
        <input type="number" value={price} onChange={handlePriceChange} placeholder="Enter price" style={{ marginLeft: '10px' }}/>
      {finalPrice && (
        <div style={{ marginTop: '20px' }}>
          <p>Original Price: {parseFloat(price).toFixed(2)}</p>
           <p>Discount (5%): {discountAmount}</p>
           <h3>Final Price: {finalPrice}</h3>
        </div>
      )}
    </div>


    </div>
  );
};

export default ReactTask;

