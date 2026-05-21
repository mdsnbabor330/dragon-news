"use client";
import Link from "next/link";
import React from "react";
import { FaUserAstronaut, FaUserCircle } from "react-icons/fa";
import NavLink from "./NavLink";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const Navbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  return (
    <div className="navbar max-w-300 mx-auto">
      <div className="navbar-start gap-3"></div>
      <div className="navbar-center gap-3">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/career">Career</NavLink>
      </div>

      <div className="navbar-end gap-2.5">
        {isPending?<span className="loading loading-dots loading-sm"></span>:user ? (
          <div className="flex items-center gap-3">
            <h2 className="font-bold hidden sm:block">Hello, {user?.name.split(' ')[0]}</h2>
            <div className="avatar">
              <div className="w-10 rounded-full border border-gray-200">
                {user?.image ? (
                  <Image src={user.image} alt={user.name}  width={40} height={40} />
                ) : (
                  <FaUserCircle size={38} className="text-gray-400" />
                )}
              </div>
            </div>
            <button
              onClick={async () => {
                await authClient.signOut({
                  fetchOptions: {
                    onSuccess: () => {
                      window.location.href = "/";
                    },
                  },
                });
              }}
              className="btn bg-gray-700 h-9 text-white px-4 text-xs"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link href={"/login"}>
            <button className="btn bg-gray-700 h-8 text-white">Login</button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
