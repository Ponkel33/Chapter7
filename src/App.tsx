import React from "react";
import { Routes, Route } from "react-router-dom";
import { Header } from "./Pages/Header";
import { Home } from "./Pages/Home";
import { Posts } from "./Pages/Posts";
import { Contact } from "./Pages/Contact";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="posts/:id" element={<Posts />} />
        <Route path="contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
