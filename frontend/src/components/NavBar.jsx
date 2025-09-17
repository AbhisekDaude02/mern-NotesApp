import React from "react";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <div className="text-white text-2xl font-extrabold">
        <span className="text-4xl text-blue-600">A</span>
        bhisek
        <span className="text-4xl text-fuchsia-800">N</span>
        otes
      </div>
      <div className="text-white pr-10 pt-1">
        <NavLink
          className="bg-green-500 p-3 rounded-3xl text-black text-xl font-extrabold"
          to="/create"
        >
          Add Notes
        </NavLink>
      </div>
    </>
  );
};

export default NavBar;
