import React, { useReducer } from "react";
import CounterContext from "./CounterContext";

const CounterProvider = ({ children }) => {
  // const [count,setCount]=useState(0)

  // const handleIncrement=()=>{
  //     setCount(count+1)
  // }

  // const handleDecrement = () =>{
  //     setCount(count-1)
  // }

  // const handleReset =()=>{
  //     setCount(0)
  // }

  const reducerFunction = (state, action) => {
    if (action.type === "INC") {
      return (state = state + 1);
    } else if (action.type === "DEC") {
      return (state = state - 1);
    } else if (action.type === "RES") {
      return (state = 0);
    } else {
      return state;
    }
  };

  const [count, dispatch] = useReducer(reducerFunction, 0);
  return (
    <>
      <CounterContext.Provider value={{ count, dispatch }}>
        {children}
      </CounterContext.Provider>
    </>
  );
};

export default CounterProvider;
