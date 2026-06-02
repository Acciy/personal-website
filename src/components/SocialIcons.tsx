'use client';
import { motion } from 'framer-motion';

interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

interface SocialIconsProps {
  links: SocialLink[];
}

// SVG Icon paths for social icons
function SocialIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      );
    case 'email':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'wechat':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M8 10.9c2.4-2.4 6.3-2.4 8.7 0" />
          <path d="M9.7 13.9c1.2-1.2 3.1-1.2 4.3 0" />
          <path d="M2 18.5V12a8 8 0 0 1 13.6-5.7" />
          <path d="M22 14v4.5a2.5 2.5 0 0 1-4.2 1.8L16 18.5" />
          <circle cx="8.5" cy="12.5" r="1.5" fill="currentColor" stroke="none" className="opacity-60" />
          <circle cx="13.5" cy="12.5" r="1.5" fill="currentColor" stroke="none" className="opacity-60" />
        </svg>
      );
    default:
      return null;
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 1.4,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.8 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export default function SocialIcons({ links }: SocialIconsProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex items-center justify-center lg:justify-start gap-4 mt-8"
    >
      {links.map((link) => (
        <motion.a
          key={link.name}
          href={link.url}
          target={link.icon !== 'wechat' && link.icon !== 'email' ? '_blank' : undefined}
          rel={link.icon !== 'wechat' && link.icon !== 'email' ? 'noopener noreferrer' : undefined}
          variants={itemVariants}
          whileHover={{ scale: 1.15, y: -2 }}
          whileTap={{ scale: 0.9 }}
          className="group relative flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm text-text-secondary hover:text-accent hover:border-accent/40 transition-all duration-300"
          title={link.name}
        >
          {/* Hover glow */}
          <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent/10 blur-md" />
          <span className="relative z-10">
            <SocialIcon icon={link.icon} />
          </span>
        </motion.a>
      ))}
    </motion.div>
  );
}
