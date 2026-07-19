import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Electronic = () => {
  return (
    <>
      <h2 className="title">💻 Laptop Brands</h2>

      <div className="sub-nav">
        <NavLink to="dell">Dell</NavLink>
        <NavLink to="hp">HP</NavLink>
        <NavLink to="lenovo">Lenovo</NavLink>
      </div>

      <Outlet />
    </>
  );
};

export default Electronic;