import { useState } from 'react'
import MyContext from './MyContext'

const MoneyContext = (props) => {

    const money =1000;
    const name = "Vinod";
    const[counter, setCounter] = useState(10);
  return (
    <>
    <MyContext.Provider value={{money,name,counter,setCounter}}>

        {props.children}

    </MyContext.Provider>
    
    </>
  )
}

export default MoneyContext