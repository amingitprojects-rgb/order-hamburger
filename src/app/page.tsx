"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Loader from "@/components/Loader";

export const buttonVariants = {
  hover: {
    scale: 1.1,
    textShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
    boxShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
    transition: {
      duration: 0.3,
      repeatType: "mirror",
      repeat: Infinity,
    },
  },
};

export default function Home() {
  return (
    <div className="container flex justify-center items-center w-full h-auto mt-20">
      <motion.div
        initial={{ y: "50px", opacity: 0 }}
        animate={{ y: "0", opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        className="text-center"
      >
        <h2 className="text-5xl mb-20 font-bold">Welcome to McDonald</h2>
        <motion.button
          whileHover={{
            scale: 1.1,
            textShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
            boxShadow: "0px 0px 8px rgba(255, 255, 255, 255)",
            transition: {
              duration: 0.3,
              repeatType: "mirror",
              repeat: Infinity,
            },
          }}
          className="p-4 mt-8 text-xl tracking-widest border-2 rounded-full"
        >
          <Link href="/base">Create Your hamburger</Link>
        </motion.button>

        <div className="mt-20">
          <Loader />
        </div>
      </motion.div>
    </div>
  );
}
