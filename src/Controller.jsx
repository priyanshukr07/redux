import React, { useContext } from "react";
import CounterContext from "./context/CounterContext";

const Controller = () => {
  const {dispatch} = useContext(CounterContext);
  return (
    <div>
      <button
        onClick={() => {
          dispatch({ type: "INC" });
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          dispatch({ type: "DEC" });
        }}
      >
        Decrement
      </button>
      <button
        onClick={() => {
          dispatch({ type: "RES" });
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default Controller;
