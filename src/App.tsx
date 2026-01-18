import React from "react";
import Todo from "./components/Todo";
import Counter from "./components/Counter";
import "./App.css";

const App = () => {
  return (
    <div>
      <h1>My React Project</h1>
      <Todo />
      <Counter />
    </div>
  );
};

export default App;
