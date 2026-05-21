"use client";
import { authClient } from "@/lib/auth-client";
import React from "react";
import {
  FaFacebook,
  FaGithub,
  FaGoogle,
  FaInstagram,
  FaTwitterSquare,
} from "react-icons/fa";

const RightSideBar = () => {
  const handleSocialSignin = async (provider) => {
    await authClient.signIn.social({
      provider: provider,
      callbackURL: "/",
    });
  };

  return (
    <div>
      <div>
        <h2 className="text-lg font-bold">Login With</h2>
        <div className="space-y-3 my-3">
          <button
            onClick={() => handleSocialSignin("google")}
            className="p-1 w-full cursor-pointer flex items-center gap-2 justify-center border border-gray-500 rounded-sm hover:bg-gray-100 transition-colors"
          >
            <FaGoogle /> Login with Google
          </button>
          <button
            onClick={() => handleSocialSignin("github")}
            className="p-1 w-full cursor-pointer flex items-center gap-2 justify-center border border-gray-500 rounded-sm hover:bg-gray-100 transition-colors"
          >
            <FaGithub />
            Login with Github
          </button>
        </div>
      </div>
      <div className="mt-5">
        <h2 className="text-lg font-medium">Find Us On</h2>
        <div className="border border-gray-500 rounded-sm my-4">
          <p className="p-3 flex items-center gap-2 border-b border-gray-500">
            <FaFacebook /> Facebook
          </p>
          <p className="p-3 flex items-center gap-2 border-b border-gray-500">
            <FaTwitterSquare />
            Twitter
          </p>
          <p className="p-3 flex items-center gap-2">
            <FaInstagram />
            Instagram
          </p>
        </div>
      </div>
    </div>
  );
};

export default RightSideBar;
