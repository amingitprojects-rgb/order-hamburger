"use client";
import { useOrderContext } from "@/context/orderContext";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

function Toppings() {
  const { hamburger, addTopping } = useOrderContext();
  const toppings = [
    "mushrooms",
    "peppers",
    "onions",
    "olives",
    "extra cheese",
    "tomatoes",
  ];
  return (
    <div className="container flex justify-center w-full h-screen">
      <div>
        <h3 className="w-full font-bold text-xl m-auto pb-2 border-b">
          Step 2: Choose Toppings
        </h3>
        <ul>
          {toppings.map((topping) => {
            const spanClass = hamburger.toppings.includes(topping)
              ? "active"
              : "";
            return (
              <motion.li
                className="p-3 cursor-pointer"
                key={topping}
                onClick={() => addTopping(topping)}
                whileHover={{ scale: 1.3, color: "#f8e112", originX: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className={spanClass}>{topping}</span>
              </motion.li>
            );
          })}
        </ul>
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
            <Link href="/base">Back</Link>
          </motion.button>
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
            <Link href="/order">Order</Link>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default Toppings;
