import React from 'react'
import { useState, useEffect } from 'react'

export default function State() {
    // const [state, setState]=useState(IV)
    const[text, setText]=useState("MERN")
    const[num, setNum]=useState(0)
    const[isDark, setisDark]=useState(false)
     const addNum =()=>{
        setNum(num+1)
    }
    
    const revNum =()=>{
        setNum(num-1)
    }
    // useEffect(function,[dependency array])
    useEffect(()=>{
console.log("hi this is useEffect")
    }, [num, isDark])
  return (
    <div style={{
        backgroundColor:isDark?"black":"white"   }}>
        <p>{text}</p>
        <button onClick={()=>setText("Mongobd express react nodejs")}>change text</button>
        <br />
        <button onClick={addNum}>+</button>
        <p>{num}</p>
        <button onClick={revNum}>-</button>

        <button onClick={()=>setisDark(!isDark)}>toggle</button>
    </div>
  )
}
