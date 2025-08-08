import React from "react";
import Gallery from "./components/Gallery";

const App = () => {
  return (
    <div
      style={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <h1>Image Gallery Viewer</h1>
      <Gallery />
    </div>
  );
};

export default App;
