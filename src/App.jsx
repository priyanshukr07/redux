import React from "react";
import CounterProvider from "./context/CounterProvider";
import Display from "./Display";
import Controller from "./Controller";

const App = () => {
  return (
    <>
      <CounterProvider>
        <Display />
        <Controller />
      </CounterProvider>
    </>
  );
};

export default App;
