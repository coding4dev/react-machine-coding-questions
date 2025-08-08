import React from "react";
import SearchBox from "./components/SearchBox";
import users from "./data/data.js";
const App = () => {
  return (
    <div
      style={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <h1>Debounce Search</h1>
      <SearchBox users={users} />
    </div>
  );
};

export default App;
