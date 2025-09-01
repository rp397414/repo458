import React, {useState} from "react";

export default function UseStateColorPicker(){
  const[color,setColor]=useState("#ff0000");

   const colors = [
    { label: "Red", value: "#ff0000" },
    { label: "Green", value: "#00ff00" },
    { label: "Blue", value: "#0000ff" },
    { label: "Pink", value: "#ff69b4" }, 
  ];
  const onchangeFun= (e) =>{
    setColor(e.target.value);
  }
return(
  <>
  <select value={color} onChange={onchangeFun}>
    {
      colors.map((item)=>(
        <option key={item.value} value={item.value}>
          {item.label}</option>
      ))
    }
  </select>
  <div style={{
    margin:"0",
    padding:"0",
    boxSizing:"border-box",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      border:"2px solid black",
      height:"100px",
      width:"100px",
      marginTop:"20px",
      backgroundColor:color,

    }}
  ></div>
  </>
)

}

