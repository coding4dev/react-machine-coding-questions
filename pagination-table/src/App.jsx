import React from "react";
import Pagination from "./components/Pagination";
import mockData from "./data/data.js";
const App = () => {
  return (
    <div>
      <h1>Pagination Table</h1>
      <Pagination data={mockData} />
    </div>
  );
};

export default App;
