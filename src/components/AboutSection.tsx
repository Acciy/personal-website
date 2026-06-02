'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import profile from '@/data/profile.json';

interface CountUpProps {
  target: string;
  duration?: number;
  className?: string;
}

function CountUp({ target, duration = 2, className }: CountUpProps) {
  const [hasAnimated, setHasAnimated] = useState(false);
  // Extract number from string like "3+" → 3, "92%" → 92
  const numMatch = target.match(/^(\d+)/);
  const suffix = target.replace(/^\d+/, '');
  const targetNum = numMatch ? parseInt(numMatch[1], 10) : 0;

  return (
    <motion.span
      className={className}
      onViewportEnter={() => setHasAnimated(true)}
      viewport={{ once: true }}
    >
      {hasAnimated ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {target}
        </motion.span>
      ) : (
        <AnimatedCount target={targetNum} suffix={suffix} duration={duration} />
      )}
    </motion.span>
  );
}

function AnimatedCount({ target, suffix, duration }: { target: number; suffix: string; duration: number }) {
  const [count, setCount] = useState(0);

  useState(() => {
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * target));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  });

  return <>{count}{suffix}</>;
}

export default function AboutSection() {
  const about = profile.about;
  const stats = about?.stats ?? [];
  const interests = profile.interests;

  return (
    <section id="about" className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* 背景光晕 */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/[0.05] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent-purple/[0.04] rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid md:grid-cols-5 gap-12 lg:gap-20 items-center"
        >
          {/* 头像区 */}
          <div className="md:col-span-2">
            <motion.div
              className="relative max-w-sm mx-auto md:mx-0"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative">
                {/* 旋转渐变光环 */}
                <div className="absolute -inset-3 rounded-2xl opacity-30 animate-glow-rotate"
                  style={{
                    background: 'conic-gradient(from 0deg, #00d4ff, #a855f7, #ec4899, #00d4ff)',
                  }}
                />

                {/* 头像容器 */}
                <div className="relative aspect-[4/5] bg-surface rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
                </div>

                {/* 学校标签 */}
                <motion.div
                  className="absolute -bottom-4 -right-4 px-5 py-3 bg-accent rounded-xl shadow-lg shadow-accent/20"
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                >
                  <span className="text-background font-bold text-lg">{about?.schoolBadge ?? '211'}</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* 文字区 */}
          <div className="md:col-span-3">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-accent text-sm uppercase tracking-[0.3em] mb-4 font-medium"
            >
              {about?.label ?? '关于我'}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-8 leading-tight"
            >
              {about?.headline1 ?? '将想法转化为'}
              <br />
              <span className="text-gradient">{about?.headline2 ?? '数据价值'}</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4 text-text-secondary leading-relaxed text-base md:text-lg"
            >
              <p>{profile.bio}</p>
            </motion.div>

            {/* 统计数据 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  className="text-center p-4 glass-card rounded-xl group cursor-default"
                >
                  <div className="text-2xl md:text-3xl font-bold text-accent mb-1">
                    <CountUp target={stat.value} className="font-mono" />
                  </div>
                  <div className="text-xs text-text-muted tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* 兴趣标签 */}
            {interests && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
                className="mt-10"
              >
                <p className="text-xs text-text-muted uppercase tracking-[0.2em] mb-3">Interests</p>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(interests).map(([category, items]) => (
                    <div key={category} className="flex flex-wrap gap-2">
                      <span className="text-xs text-accent-purple px-2 py-1 rounded-full border border-accent-purple/20 bg-accent-purple/5">
                        {category}
                      </span>
                      {(items as string[]).map((item) => (
                        <motion.span
                          key={item}
                          whileHover={{ scale: 1.05, borderColor: 'rgba(0, 212, 255, 0.4)' }}
                          className="text-xs text-text-secondary px-2 py-1 rounded-full border border-white/10 bg-surface hover:border-accent/30 hover:text-accent transition-colors cursor-default"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
