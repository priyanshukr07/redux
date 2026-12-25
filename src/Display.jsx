import React, { useContext } from "react";
import CounterContext from "./context/CounterContext";

const Display = () => {
  const { count } = useContext(CounterContext);
  console.log(count);
  return (
    <div>
      <h1>{count}</h1>
    </div>
  );
};

export default Display;
