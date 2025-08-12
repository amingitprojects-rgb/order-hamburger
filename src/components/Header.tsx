"use client";
import React from "react";
import { motion } from "framer-motion";

function Header() {
  return (
    <header className="flex items-center p-10">
      <div>
        <motion.svg
          className="w-20 overflow-visible stroke-[#FFFFFF] stroke-4 stroke-linejoin-round stroke-linecap-round"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          initial={{ rotate: "-180deg" }}
          animate={{ rotate: 0 }}
          transition={{ duration: 1.2 }}
        >
          <motion.path
            fill="none"
            d="M40 40 L80 40 C80 40 80 80 40 80 C40 80 0 80 0 40 C0 40 0 0 40 0Z"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            fill="none"
            d="M50 30 L50 -10 C50 -10 90 -10 90 30 Z"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </motion.svg>
      </div>
      <div className="grow ml-5 text-lg shadow-2xl">
        <motion.h1
          initial={{ y: "-250px" }}
          animate={{ y: "-10px" }}
          transition={{ type: "spring", stiffness: 120, duration: 5 }}
          className="border-b-2 border-b-[#FFFFFF] p-2 font-bold text-xl"
        >
          McDonald
        </motion.h1>
      </div>
    </header>
  );
}

export default Header;
