'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import profile from '@/data/profile.json';
import Card3D from './Card3D';

const stats = [
  { number: '3+', label: '实习经历', icon: '💼' },
  { number: '5000+', label: '商品SKU', icon: '📦' },
  { number: '92%', label: '召回率', icon: '🎯' },
  { number: '40%', label: '满意度提升', icon: '📈' },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/[0.07] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/[0.04] rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid md:grid-cols-5 gap-12 lg:gap-20 items-center"
        >
          <div className="md:col-span-2">
            <motion.div
              className="relative max-w-sm mx-auto md:mx-0"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-3 rounded-2xl opacity-40"
                  style={{
                    background: 'linear-gradient(45deg, #d4a853, #e4c06a, #d4a853, transparent)',
                    backgroundSize: '300% 300%',
                  }}
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
                />

                <div className="relative aspect-[4/5] bg-[#1a1a1a] rounded-2xl overflow-hidden">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
                </div>

                <motion.div
                  className="absolute -bottom-4 -right-4 px-5 py-3 bg-primary rounded-xl shadow-lg shadow-primary/20"
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                >
                  <span className="text-[#0a0a0a] font-bold text-lg">211</span>
                </motion.div>

                <div className="absolute -top-6 -left-6 w-12 h-12 opacity-20">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 bg-primary rounded-full"
                      style={{ left: `${(i % 3) * 16}px`, top: `${Math.floor(i / 3) * 16}px` }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-3">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-primary text-sm uppercase tracking-[0.3em] mb-4 font-medium"
            >
              关于我
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-8 leading-tight"
            >
              将想法转化为
              <br />
              <span className="text-gradient">数据价值</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4 text-[#a09888] leading-relaxed text-base md:text-lg"
            >
              <p>{profile.bio}</p>
              <p>
                毕业于{profile.education.school}，{profile.education.major}专业，
                GPA {profile.education.gpa}。在校期间系统学习了Python编程、数据分析、
                人工智能、数据库原理等核心课程。
              </p>
              <p>
                曾在作业帮、智谱华章、掌上先机等公司实习，积累了AI产品运营、
                数据运营、电商ERP实施等丰富经验，擅长从数据中挖掘价值并推动产品落地。
              </p>
            </motion.div>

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
                  <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">{stat.icon}</span>
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-xs text-[#6b6560] tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}