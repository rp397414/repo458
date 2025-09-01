import React, { useState } from "react";

export default function InputPopup() {
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() !== "") {
      setShow(true);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
        />
        <button type="submit">Submit</button>
      </form>

      {show && (
        <div>
          <p>You entered: {text}</p>
          <button onClick={() => setShow(false)}>Close</button>
        </div>
      )}
    </div>
  );
}

