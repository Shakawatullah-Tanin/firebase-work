import React from "react";
import { NavLink } from "react-router";

const Header = () => {
  return (
    <div className="text-center">
      <ul className=" items-center  justify-center gap-4 flex">
        <NavLink to={"/"}>Home</NavLink>
        <ul>
          <NavLink to={"/login"}>Login</NavLink>
        </ul>
      </ul>
    </div>
  );
};

export default Header;
