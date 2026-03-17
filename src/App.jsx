import React from "react";
import CardList from "./Components/CardList";
const App = () => {
  return (
    <div>
      <h1 className="card-heading" style={{ textAlign: "center" }}>Learning Cards</h1>
      <CardList />
    </div>
  );
};
export default App;