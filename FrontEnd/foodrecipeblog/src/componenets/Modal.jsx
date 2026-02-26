import React from 'react'
import axios from 'axios';  

export const Modal= ({isOpen, onClose}) => {
  const [fromData, setFormData] = React.useState({
    email:"",
    password:""
  })

  function onSubmit(e){
    e.preventDefault();
     axios.post("http://localhost:500/user/signup",fromData).then((res)=>{
        console.log(res.data);
     }).catch((err)=>{
        console.log(err);
     })
  }
  return (
    <>
      <dialog open={isOpen} onClose={onClose}>
          <form onSubmit={onSubmit }>
           <lable>Email</lable>
           <input type="email" onChange={(e)=>setFormData(prev=>({...prev,email:e.target.value}))}></input>

          </form>
      </dialog>
    </>
  )
}
