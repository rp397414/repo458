import React, { useState } from "react";

export default function LightBulb() {
  const [isOn, setIsOn] = useState(false);

  const toggleBulb = () => {
    setIsOn(!isOn);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{isOn ? "💡 Bulb is ON" : "💡 Bulb is OFF"}</h2>
      <button onClick={toggleBulb}>
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
};
