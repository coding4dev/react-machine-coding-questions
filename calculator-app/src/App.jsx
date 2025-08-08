import React from "react";
import Calculator from "./components/Calculator";

const App = () => {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <h1>Calculator</h1>
      <Calculator />
    </div>
  );
};

export default App;
