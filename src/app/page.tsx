"use client";

import Image from "next/image";
import Container from "@/components/Container";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <Container>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
          Welcome to My Portfolio
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Hi, I’m Areeba 👩‍💻 – passionate about web development using Next.js & TailwindCSS.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div whileHover={{ scale: 1.05 }}>
          <Image src="/pic.jpg" alt="Home 1" width={500} height={350} className="rounded-lg shadow-lg" />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }}>
          <Image src="/img.jpg" alt="Home 2" width={500} height={350} className="rounded-lg shadow-lg" />
        </motion.div>
      </div>
    </Container>
  );
}
