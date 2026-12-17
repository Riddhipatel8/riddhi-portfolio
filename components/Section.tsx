"use client";

import { motion } from "motion/react";

type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, title, children }: Props) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="max-w-5xl mx-auto px-6 py-24 scroll-mt-16"
    >
      <h2 className="text-3xl font-bold mb-10">
        <span className="text-accent font-mono text-xl mr-2">#</span>
        {title}
      </h2>
      {children}
    </motion.section>
  );
}