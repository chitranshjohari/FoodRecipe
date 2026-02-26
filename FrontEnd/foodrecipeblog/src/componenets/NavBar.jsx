import React ,{useState} from 'react'
import {Modal} from '../componenets/Modal';

export const Navbar = () => {
  const [open, setOpen] =useState(false);

  return (
            <header>
            <h2>Food Blog</h2>
            <ul>
                <li>Home</li>
                <li >My Recipe</li>
                <li >Favourites</li>
                <button onClick={()=>setOpen(prev=>!prev)}>login</button>
                {/* <li onClick={checkLogin}><p className='login'>{ (isLogin)? "Login": "Logout" }{user?.email ? `(${user?.email})` : ""}</p></li> */}
            </ul>
          
           {open && <Modal isOpen={open} onClose={()=>setOpen(false)}/>}
          

        </header>

  )
}
