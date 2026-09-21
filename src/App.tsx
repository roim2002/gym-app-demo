import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import "./App.css";
import { Router } from "./routes/Router";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <ChakraProvider value={defaultSystem}>
        <Router />
      </ChakraProvider>
    </BrowserRouter>
  );
}

export default App;
