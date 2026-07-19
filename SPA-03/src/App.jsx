import React from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import "./App.css";

import Electronic from "./Electronic";
import Mobile from "./Mobile";

import Dell from "./Dell";
import Hp from "./Hp";
import Lenovo from "./Lenovo";

import Iphone from "./Iphone";
import Samsung from "./Samsung";
import Vivo from "./Vivo";

const App = () => {
  return (
    <>
      <div className="navbar">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Electronics
        </NavLink>

        <NavLink
          to="/mobile"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Mobile
        </NavLink>
      </div>

      <div className="content">
        <Routes>
          {/* Electronics */}
          <Route path="/" element={<Electronic />}>
            <Route index element={<Dell />} />
            <Route path="dell" element={<Dell />} />
            <Route path="hp" element={<Hp />} />
            <Route path="lenovo" element={<Lenovo />} />
          </Route>

          {/* Mobile */}
          <Route path="/mobile" element={<Mobile />}>
            <Route index element={<Iphone />} />
            <Route path="iphone" element={<Iphone />} />
            <Route path="samsung" element={<Samsung />} />
            <Route path="vivo" element={<Vivo />} />
          </Route>
        </Routes>
      </div>
    </>
  );
};

export default App;