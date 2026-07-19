import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (<>
    <h4>MET SOFTWARE PVT LTD</h4>
      <div style={{ backgroundColor: "black", color: "white", padding: "10px" }}>

        <span className="col-md-1">
            <Link to="/">Home</Link>
        </span>

        <span className="col-md-1">
            <Link to="/about">About</Link>
        </span>

        <span className="col-md-1">
            <Link to="/contact">Contact</Link>
        </span>

        <span className="col-md-1">
            <Link to="/Login">Login</Link>
        </span>

        <span className="col-md-1">
            <Link to="/Register">Register</Link>
        </span>

        </div>
    </>);
}
export default Header;  