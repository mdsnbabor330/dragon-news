import React from "react";
import Header from "@/components/shared/Header";

import BreakingNews from "@/components/shared/BreakingNews";
import Navbar from "@/components/shared/Navbar";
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
