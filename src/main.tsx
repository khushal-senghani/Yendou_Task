import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import { CounterProvider } from "./context/CounterContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* ChakraProvider sets up Chakra's theme and the toast system */}
    <ChakraProvider>
      {/* CounterProvider makes the global counter available to all children */}
      <CounterProvider>
        <App />
      </CounterProvider>
    </ChakraProvider>
  </React.StrictMode>
);
