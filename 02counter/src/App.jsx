import { useState } from "react";
import './app.css';

function App() {
const [value,setValue]=useState(0);
const decVal=()=>{
  if(value<=0){
    alert("Value cant be negative: ")
    return
  }
  setValue(value-1);

}
const incVal=()=>{
  if(value>=20){
    alert("Value cant be greater than 20")
    return
  }
  setValue(value+1)
}
  return (
    <>
    <h1 class="fhead">Counter!!</h1>
      <h2 class="shead">Value is:{value}</h2>
      <button class="incbut" onClick={incVal}>+</button>
      <button class="decbut" onClick={decVal}>-</button>
    </>
  )
}

export default App;
