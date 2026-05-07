//13-1-2026
  //create a project of calculator using react
import { useState } from "react";

function Calculator(){
const[num1,setNum1]=useState("");
  const[num2,setNum2]=useState("");
  const[result,setResult]=useState("null");
  const add=()=>setResult(Number(num1)+Number(num2));
  const subtract=()=>setResult(Number(num1)-Number(num2));
  const multiply=()=>setResult(Number(num1)*Number(num2));
  const divide=()=>
  {
    if(num2=="0"){
      setResult("cannot divide by zero");

    }else{
      setResult(Number(num1)/Number(num2));
    }
  };

  return(
    <div class="index">
     <h1> Simple Calculator</h1>
     <input class="first" type="number" 
     value={num1}
     onChange={(e)=>setNum1(e.target.value)}
     placeholder="Enter first number"/>
     <br />

      <input class="first" type="number" 
     value={num2}
     onChange={(e)=>setNum2(e.target.value)}
     placeholder="Enter second  number"/>
     <br />

     <button onClick={add}>+</button>
     <button onClick={subtract}>-</button>

     <button onClick={multiply}>*</button>
     <button onClick={divide}>/</button>

     <h2>Result:{result}</h2>

    </div>
  )}

  export default Calculator;