import { useState, useEffect } from "react";
import './App.css'

const App = () =>{
  const [timer , setTimer] = useState(0);
  const [running , setRunning] = useState(false)

  useEffect(() =>{
    let interval;
    if(running){
    interval =  setInterval(() => {
      setTimer(prev => prev+1)
    }, 1000);
  } 
    return () => {clearInterval(interval)}

  },[running])
  


  return(
    <>
    <h1>{timer}</h1>
    <button  onClick={() => setRunning(true)}>Start</button>
    <button onClick={() =>{setRunning(false)}}>Stop</button>
    <button onClick={() =>(setTimer(0)) (setRunning(false))}>Reset</button>
    </>
  )
};

export default App;