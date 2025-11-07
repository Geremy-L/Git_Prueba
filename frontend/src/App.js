import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Historia from "./components/Historia";
import Galeria from "./components/Galeria";
import Eventos from "./components/Eventos";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Historia />
      <Galeria />
      <Eventos />
      <Contacto />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;