import React from "react";
import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      animate={{ x: [-20, 20], y: [0, -30] }}
      transition={{
        x: { duration: 0.5, repeatType: "mirror", repeat: Infinity },
        y: {duration: 0.25, repeatType: "mirror", repeat: Infinity, ease: "easeOut"}
      }}
      className="w-3 h-3 rounded-full bg-white m-auto"
    ></motion.div>
  );
}

export default Loader;
