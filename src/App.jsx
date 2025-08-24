import React from "react";
import { Routes, Route } from "react-router-dom";
import { Card, Footer, Header } from "./Components";
import AllRoutes from "./routes/AllRoutes";
const App = () => {
  return (
    <div>
      <Header />
      <AllRoutes />
      <Footer />
    </div>
  );
};

export default App;
