import React from 'react'
import Card from './Card'
import ScreenImg from '../assets/image.png'
import { useNavigate } from 'react-router-dom'

export default function Products() {
   const nav =useNavigate();
  return (
    <div>
     <div style={{display:"flex",gap:"20px"}}>
     <Card image={ScreenImg}/>
     <Card/>
     <Card/>
     <Card/>
     </div>
     <button  onClick={()=>navigation("/")}></button>
     </div>
    
  )
}
