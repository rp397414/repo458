// import React, { useState } from "react";
// import "./Alex.css";

// export default function Alex() {
//   const [count, setCount] = useState(0);

//     //increase
//   const handleClick = () => {
   
//     if(count===10){
//       alert("counter reached to its max");
      
//     }
//     else{
//      setCount(count + 1); 
//     }
//   }
    
//     //decrease
//     const decrease=()=>{
//        if(count===0){
//         alert("counter reached to its min");
//     }else{
//         setCount(count-1);
//     }
//     };
//     // reset
//     const reset=()=>{
//         setCount(0);
//     }

//   return (
//     <div className="center">
//       <h2>{count}</h2>
//       <button className="increase" onClick={handleClick}>+</button>
//       <button className="decrease" onClick={decrease}>-</button>
//       <button className="Reset" onClick={reset}>Reset</button>
//     </div>

//   );
// }
