import React, { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");
  const buttons = [
    "C",
    "%",
    "/",
    "*",
    "7",
    "8",
    "9",
    "-",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "=",
    "0",
    ".",
  ];

  const handleClick = (value) => {
    if (value == "C") {
      setInput("");
    } else if (value == "=") {
      setInput(eval(input));
    } else {
      setInput(input + value);
    }
  };
  return (
    <div>
      <div>
        <input type="text" value={input} />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "10px",
        }}
      >
        {buttons.map((button, index) => (
          <button key={index} onClick={() => handleClick(button)}>
            {button}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
