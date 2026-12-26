import React from 'react';
import { Link, NavLink} from 'react-router-dom';

const Navbar = () => {
  return (
    <>
    <div style={{backgroundColor: "pink", color: "white", padding: "10px"}}>

    <NavLink 
    style ={({isActive}) => ({
      backgroundColor: isActive ? "green" : "lightgray",
      color: isActive ? "black" : "white",
      padding: "10px",
      margin: "40px",
      textDecoration: "none"
    })} to={"/"}>Home</NavLink>

    <NavLink  style ={({isActive}) => ({
      backgroundColor: isActive ? "blue" : "lightgray",
      color: isActive ? "black" : "white",
      padding: "10px",
      margin: "40px",
      textDecoration: "none"
    })} to={"/about"}>About</NavLink>

    <NavLink style ={({isActive}) => ({
      backgroundColor: isActive ? "red" : "lightgray",
      color: isActive ? "black" : "white",
      padding: "10px",
      margin: "40px",
      textDecoration: "none"
    })} to={"/contact"}>Contact Us</NavLink>

    </div>
    
    
    
    </>
  );
};

export default Navbar;