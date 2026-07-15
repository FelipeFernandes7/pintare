"use client";

import { motion } from "framer-motion";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function NavLink({ href, children, onClick }: NavLinkProps) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="relative py-1 text-[0.9rem] font-medium text-ink/70 outline-none transition-colors duration-200 hover:text-ink dark:text-cream/70 dark:hover:text-cream"
    >
      {children}
      <motion.span
        variants={{
          rest: { scaleX: 0, opacity: 0 },
          hover: { scaleX: 1, opacity: 1 },
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="absolute -bottom-0.5 left-0 h-[1.5px] w-full rounded-full bg-magenta"
      />
    </motion.a>
  );
}
