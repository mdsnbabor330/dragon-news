import React from "react";
import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";
import BreakingNews from "@/components/shared/BreakingNews";
const Mainlayout = ({ children }) => {
  return (
    <>
      <Header></Header>
      <BreakingNews></BreakingNews>
      <Navbar></Navbar>
      {children}
    </>
  );
};

export default Mainlayout;
