import React, { useContext } from "react";
import { ToastContext } from "../context/ToastContext";
import { motion } from "framer-motion";

const ToastMessage = () => {
  const toastVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };
  const { toastMessage } = useContext(ToastContext);
  if (!toastMessage) return null;
  return (
    <motion.div
      key={toastMessage}
      variants={toastVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed bottom-20 right-20 bg-white! text-black! p-2 rounded-lg"
    >
      {toastMessage}
    </motion.div>
  );
};

export default ToastMessage;
