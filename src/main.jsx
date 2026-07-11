import { createRoot } from 'react-dom/client';
import styles from './Button.module.css';
import { useState,useEffect, use } from 'react';
  

function Counter(){
  const [count,setCount] = useState(0);
  const [calculation, setCalculation] = useState(0);

  useEffect(()=>{
    setCalculation(()=>count*2);
  },[count]);

  return (
    <>
  <p>Count: {count}</p>
  <button onClick={()=>setCount((c)=> c+1)} >+</button>
  <p>Calculation: {calculation}</p>
  </>
  );

}

  
createRoot(document.getElementById('root')).render(
  <Counter />
);