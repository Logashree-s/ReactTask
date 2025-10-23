import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

function FakeAPICard() {

    const[card,setCard]=useState([]);

    function cardhandler(){
        axios.get("https://fakestoreapi.com/products")
        .then (tab=>{
            console.log(tab.data);
            setCard(tab.data);  
        })
    }

    useEffect(cardhandler,[]);

  return (
    <div style={{display:'grid', gridTemplate:'repeat(4,auto)/repeat(4,auto)' }}>
        {card.map(i => (
    <Card style={{ borderStyle:'solid',margin:'10px',borderRadius:'4px',borderWidth:'1px' ,padding:'5px', width:'150px', height:'350px',position:'relative'}}>
        <div style={{display:'flex', justifyContent:'center',alignItems:'center'}} >
      <Card.Img style={{width:'100px',height:'100px'}} src={i.image} variant="top" />
      {/* <Card.Body> */}
      </div>
      <div style={{height:'50px',marginTop:'20px'}}>
        <Card.Title style={{marginLeft:'5px',fontSize:'15px'}}>{i.title}</Card.Title>
      </div>
        {/* <Card.Text> */}
        
      <ListGroup className="list-group-flush">
        <div style={{marginTop:'10px',fontSize:'14px',fontWeight:'0px',marginBottom:'10px'}}>
        <ListGroup.Item style={{marginLeft:'5px',marginBottom:'10px'}}>{i.category}</ListGroup.Item>
        <ListGroup.Item style={{marginLeft:'5px'}}>₹{i.price}</ListGroup.Item>
        </div>
        {/* <ListGroup.Item>{i.category}</ListGroup.Item> */}
        <ListGroup.Item style={{marginLeft:'5px'}}>Rating: {i.rating.rate}</ListGroup.Item>
        <ListGroup.Item style={{marginLeft:'5px'}}>Count: {i.rating.count}</ListGroup.Item>

      <div style={{display:'flex',justifyContent:'center',marginTop:'0px'}}>
      <button style={{backgroundColor:'#BDBDBD', borderColor:'#BDBDBD',borderStyle:'solid', borderRadius:'5px', 
      position:'absolute',bottom:'10px'}}>Add to card</button>
        </div>
        </ListGroup>
    </Card>
      ))}
    </div>
  )
}

export default FakeAPICard
