import React from "react";
import Navbar from "./Component/Layout/Navbar";
import Footer from "./Component/Layout/footer";
import { Outlet } from "react-router-dom";

 function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
}
export default App;