"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      className="text-center py-20"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="text-4xl font-bold mb-4">
        Hi, I'm [Your Name]
      </h1>
      <p className="text-lg mb-6">
        Web Developer | AI Engineer | Data Scientist
      </p>
    </motion.section>
  );
}