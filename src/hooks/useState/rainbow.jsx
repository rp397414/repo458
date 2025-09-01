import React, { useState } from "react";

export default function UseStateColorCycle() {
  const colors = [
    "#ff0000", // Red
    "#ff7f00", // Orange
    "#ffff00", // Yellow
    "#00ff00", // Green
    "#0000ff", // Blue
    "#4b0082", // Indigo
    "#8b00ff", // Violet
  ];

  const [index, setIndex] = useState(0);
  const [color, setColor] = useState(colors[0]);

  const handleClick = () => {
    const nextIndex = (index + 1) % colors.length;
    setIndex(nextIndex);
    setColor(colors[nextIndex]);
  };

  return (
    <>
      <button onClick={handleClick}
    style={{
    padding: "10px 20px",
    backgroundColor: "purple",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold"
  }}>Change Color</button>

      <div
        style={{
          margin: "0",
          padding: "0",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid black",
          height: "100px",
          width: "100px",
          marginTop: "20px",
          backgroundColor: color,
        }}
      ></div>
    </>
  );
}
