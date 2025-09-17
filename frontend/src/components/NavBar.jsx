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
      <div className="text-white pr-6 pt-1">
        <NavLink
          to="/create"
          className="bg-green-500 px-3 py-1 text-sm sm:px-4 sm:py-2 sm:text-base lg:px-6 lg:py-3 lg:text-lg rounded-3xl text-black font-extrabold transition-all hover:bg-green-600 shadow-md"
        >
          ➕ Add Notes
        </NavLink>
      </div>
    </>
  );
};

export default NavBar;
