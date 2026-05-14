import Link from "next/link";
import React from "react";
import { FaUserCircle } from "react-icons/fa";
import NavLink from "./NavLink";

const Navbar = () => {
  return (
    <div className="navbar max-w-300 mx-auto">
      <div className="navbar-start gap-3"></div>
      <div className="navbar-center gap-3">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/career">Career</NavLink>
      </div>
      <div className="navbar-end gap-2.5">
        <button>
          <FaUserCircle size={24} />
        </button>
        <button className="btn bg-gray-700 h-8 text-white">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
