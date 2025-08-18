"use client";
import Loader from "@/components/Loader";
import Modal from "@/components/Modal";
import { useOrderContext } from "@/context/orderContext";
import { motion } from "framer-motion";
import { useEffect } from "react";



const containerVariants = {
  hidden: { opacity: 0, x: "150vh" },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      mass: 0.4,
      damping: 8,
      when: "beforeChildren",
      staggerChildren: 0.4,
    },
  },
};

const childVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
  },
};

function Order() {
  const { hamburger, showModal, setShowModal } = useOrderContext();

  setTimeout(() => {
    setShowModal(true);
  }, 4000);
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex justify-center w-full h-screen"
    >
      <div className="text-center">
        <h2 className="text-4xl">Thank you for your order :)</h2>

        <motion.p variants={childVariants} className="mt-6">
          You ordered a <strong>{hamburger.base}</strong> hamburger with:
        </motion.p>

        <motion.div variants={childVariants} className="mt-2 text-white">
          {hamburger.toppings.map((topping) => (
            <div key={topping}>{topping}</div>
          ))}
        </motion.div>
        <motion.div variants={childVariants} className="mt-20">
          <Loader />
        </motion.div>
      </div>

      {showModal && <Modal />}
    </motion.div>
  );
}

export default Order;
