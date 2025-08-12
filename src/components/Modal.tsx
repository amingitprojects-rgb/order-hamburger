"use client";
import { useOrderContext } from "@/context/orderContext";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import React from "react";

function Modal() {
  const { handleShowModal } = useOrderContext();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          y: "-100vh",
          opacity: 0,
          transition: {
            duration: 1.5,
          },
        }}
        animate={{
          y: "0",
          opacity: 1,
          transition: {
            delay: 0.5,
            type: "spring",
            stiffness: 130
          },
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-20"
      >
        <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
          <div className="flex justify-between text-center items-center px-6 py-4">
            <h3 style={{ color: "black" }} className="text-lg text-gray-900">
              Do you want to order another hamburger?
            </h3>
            <button
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
              aria-label="Close modal"
              onClick={handleShowModal}
              style={{ color: "red" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="flex justify-center px-6 py-3">
            <Link
              href="/"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Start Again
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default Modal;
