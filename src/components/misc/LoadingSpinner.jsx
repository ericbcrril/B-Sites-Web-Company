import React from "react";
import { motion } from "framer-motion";

const LoadingSpinner = ({
  size = "medium",
  fullScreen = false,
  message = "Cargando...",
  variant = "spinner",
}) => {
  // Size variants
  const sizeConfig = {
    small: { size: 30, container: 60 },
    medium: { size: 50, container: 100 },
    large: { size: 80, container: 160 },
  };

  const config = sizeConfig[size] || sizeConfig.medium;

  // Spinner animation variants
  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  // Pulse animation variants
  const pulseVariants = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  // Dots animation variants
  const dotsVariants = {
    animate: (i) => ({
      y: [0, -10, 0],
      transition: {
        duration: 1.2,
        repeat: Infinity,
        delay: i * 0.1,
      },
    }),
  };

  const containerClass = fullScreen
    ? "w-full h-screen flex flex-col items-center justify-center bg-white bg-opacity-90"
    : "flex flex-col items-center justify-center gap-4";

  return (
    <div className={containerClass}>
      {variant === "spinner" && (
        <motion.div
          className="border-4 border-gray-200 border-t-blue-500 rounded-full"
          style={{
            width: config.container,
            height: config.container,
          }}
          variants={spinnerVariants}
          animate="animate"
        />
      )}

      {variant === "pulse" && (
        <motion.div
          className="bg-blue-500 rounded-full"
          style={{
            width: config.container,
            height: config.container,
          }}
          variants={pulseVariants}
          animate="animate"
        />
      )}

      {variant === "dots" && (
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="bg-blue-500 rounded-full"
              style={{
                width: config.size / 3,
                height: config.size / 3,
              }}
              variants={dotsVariants}
              animate="animate"
              custom={i}
            />
          ))}
        </div>
      )}

      {message && (
        <motion.p
          className="text-gray-600 text-center text-sm mt-2"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {message}
        </motion.p>
      )}
    </div>
  );
};

export default LoadingSpinner;
