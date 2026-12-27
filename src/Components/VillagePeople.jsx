import React, { useContext } from 'react'
import MyContext from '../context/MyContext';


const VillagePeople = () => {

  //console.log("Context value ", useContext(MyContext));
  const {name,money,counter,setCounter} = useContext(MyContext);
  console.log(MyContext);
  
  return (
   <>
       <h1>Welcome to our village and contributing money</h1>
       <h1>Name : {name}</h1>
       <h1>Money: {money}</h1>
       <h1>Counter: {counter}</h1>
       <button onClick={()=>setCounter(counter+1)}>Increase</button>
       <button onClick={()=>setCounter(counter-1)}>Decrease</button>


   </>
  )
}

export default VillagePeople