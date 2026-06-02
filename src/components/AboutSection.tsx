'use client';
import { motion } from 'framer-motion';
import profile from '@/data/profile.json';

export default function AboutSection() {
  const about = profile.about;
  const stats = about?.stats ?? [];
  const interests = profile.interests;
  const tagline = about?.tagline;

  return (
    <section id="about" className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* 背景光晕 */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/[0.05] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent-purple/[0.04] rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          {/* 标签 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-accent text-sm uppercase tracking-[0.3em] mb-4 font-medium"
          >
            {about?.label ?? '关于我'}
          </motion.p>

          {/* 标题 */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-8 leading-tight"
          >
            {about?.headline1 ?? '将想法转化为'}
            <br />
            <span className="text-gradient">{about?.headline2 ?? '数据价值'}</span>
          </motion.h2>

          {/* 简介 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mx-auto text-text-secondary leading-relaxed text-base md:text-lg space-y-4"
          >
            <p>{profile.bio}</p>
          </motion.div>

          {/* 4 个方块 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
          >
            {stats.map((stat: { label: string }, i: number) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + i * 0.1 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="text-center py-6 px-4 glass-card rounded-xl group cursor-default"
              >
                <div className="text-base md:text-lg font-bold text-accent">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* tagline 斜体 */}
          {tagline && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-sm text-text-muted italic"
            >
              {tagline}
            </motion.p>
          )}

          {/* 兴趣标签 */}
          {interests && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="mt-12"
            >
              <p className="text-xs text-text-muted uppercase tracking-[0.2em] mb-4">Interests</p>
              <div className="flex flex-wrap justify-center gap-3">
                {Object.entries(interests).map(([category, items]) => (
                  <div key={category} className="flex flex-wrap gap-2 items-center">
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
        </motion.div>
      </div>
    </section>
  );
}
