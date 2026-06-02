'use client';
import { motion } from 'framer-motion';
import { TIMELINE } from '@/lib/animationTimeline';

interface SkillTagCloudProps {
  tags: string[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: TIMELINE.skillTagsStart,
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

export default function SkillTagCloud({ tags }: SkillTagCloudProps) {
  if (!tags || tags.length === 0) return null;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex items-center justify-center lg:justify-start flex-wrap gap-2 mt-5 max-w-xl"
    >
      {tags.map((tag) => (
        <motion.span
          key={tag}
          variants={tagVariants}
          whileHover={{ scale: 1.08, y: -2 }}
          className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-full
                     border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm
                     text-text-muted hover:text-accent hover:border-accent/30
                     transition-colors duration-300 cursor-default"
        >
          <span className="mr-1.5 text-[10px] opacity-50">#</span>
          {tag}
        </motion.span>
      ))}
    </motion.div>
  );
}
