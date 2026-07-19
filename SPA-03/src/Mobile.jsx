import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Mobile = () => {
  return (
    <>
      <h2 className="title">📱 Mobile Brands</h2>

      <div className="sub-nav">
        <NavLink to="iphone">iPhone</NavLink>
        <NavLink to="samsung">Samsung</NavLink>
        <NavLink to="vivo">Vivo</NavLink>
      </div>

      <Outlet />
    </>
  );
};

export default Mobile;