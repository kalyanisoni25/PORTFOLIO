import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"; 
import { Home } from "./pages/home";
import { Notfound } from "./pages/notfound";  // keep the same case as your component
import Toaster from "./components/ui/toaster";

function App() {
  return (
    <>
    <Toaster/>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="*" element={<Notfound />} />  {/* use Notfound here */}
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
