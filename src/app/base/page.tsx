"use client";
import { useOrderContext } from "@/context/orderContext";
import { motion } from "framer-motion";
import Link from "next/link";
import React, { useState } from "react";

export const buttonNextVariants = {
  visible: {
    marginLeft: 10,
  },
  hover: {
    scale: 1.1,
    textShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
    boxShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
    transition: {
      repeatType: "mirror",
      repeat: Infinity,
    },
  },
};

function Base() {
  const { hamburger, addBase } = useOrderContext();
  const [showButton, setShowButton] = useState(false);
  const bases = ["Classic", "Thin & Crispy", "Thick Crust"];

  return (
    <motion.div
      initial={{ opacity: 0, x: "150vh" }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 110 }}
      className="container flex justify-center w-full h-screen"
    >
      <div>
        <h3 className="w-full font-bold text-xl m-auto pb-2 border-b">
          Step 1: Choose Your Base
        </h3>
        <ul>
          {bases.map((base) => {
            const spanClass = hamburger.base === base ? "active" : "";
            return (
              <motion.li
                className="p-3 cursor-pointer"
                key={base}
                onClick={() => addBase(base)}
                whileHover={{ scale: 1.3, color: "#f8e112", originX: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className={spanClass} onClick={() => setShowButton(true)}>
                  {base}
                </span>
              </motion.li>
            );
          })}
        </ul>

        {showButton && (
          <motion.div
            initial={{ x: "-150vh" }}
            animate={{ x: 0 }}
            transition={{ type: "spring", duration: 1.2 }}
            className="mt-10"
          >
            <motion.button
              animate={{ marginLeft: 10 }}
              whileHover={{
                scale: 1.1,
                textShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
                boxShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
                transition: {
                  repeatType: "mirror",
                  repeat: Infinity,
                },
              }}
              className="btn"
            >
              <Link href="/">Back</Link>
            </motion.button>
            <motion.button
              className="btn"
              animate={{ marginLeft: 10 }}
              whileHover={{
                scale: 1.1,
                textShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
                boxShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
                transition: {
                  repeatType: "mirror",
                  repeat: Infinity,
                },
              }}
            >
              <Link href="toppings">Next</Link>
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default Base;
