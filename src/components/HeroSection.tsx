'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import profile from '@/data/profile.json';
import Typewriter from './Typewriter';
import LiveClock from './LiveClock';
import SocialIcons from './SocialIcons';
import SkillTagCloud from './SkillTagCloud';

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const avatarScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);

  const hero = profile.hero;

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 深空背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#06060e] via-[#0a0a16] to-background z-0" />

      {/* 霓虹光晕 */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.15, 0.35, 0.15] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.25, 0.1] }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-purple/15 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/8 rounded-full blur-[150px]"
        />
      </motion.div>

      {/* 网格线（弱化） */}
      <div
        className="absolute inset-0 z-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,212,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.2) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* 主内容 */}
      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          {/* 左侧：头像 + 时钟 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-6 shrink-0"
          >
            {/* 头像 + 霓虹光环 */}
            <motion.div style={{ scale: avatarScale }} className="relative">
              {/* 旋转渐变光环 */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-accent via-accent-purple to-accent-pink opacity-40 blur-sm animate-glow-rotate" />
              {/* 外层发光 */}
              <div className="absolute -inset-2 rounded-full border-2 border-accent/20 shadow-[0_0_30px_rgba(0,212,255,0.2)]" />
              {/* 头像容器 */}
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-white/10 shadow-[0_0_40px_rgba(0,212,255,0.1)]">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 144px, 176px"
                  priority
                />
              </div>
              {/* 在线指示点 */}
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-background shadow-[0_0_10px_rgba(34,197,94,0.5)]"
              />
            </motion.div>

            {/* 实时时钟 */}
            <LiveClock />
          </motion.div>

          {/* 右侧：文字内容 */}
          <div className="flex-1 text-center lg:text-left">
            {/* 标签 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-accent/20 bg-accent/5 mb-8"
            >
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 rounded-full bg-accent shadow-[0_0_6px_rgba(0,212,255,0.6)]"
              />
              <span className="text-accent text-sm tracking-wider font-medium">{hero?.badge ?? '欢迎访问我的个人主页'}</span>
            </motion.div>

            {/* 姓名 */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.15] mb-6"
            >
              <span className="block text-text-primary">{profile.name}</span>
            </motion.h1>

            {/* Typewriter 霓虹版 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6"
            >
              <span className="text-gradient-cyan">
                <Typewriter
                  texts={hero?.typewriterTexts ?? ['数据分析师', 'AI产品运营', '数据驱动决策者']}
                  speed={120}
                  deleteSpeed={60}
                  pauseTime={2500}
                />
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-text-secondary text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mb-10 lg:mb-12"
            >
              {profile.tagline}
            </motion.p>

            {/* CTA 按钮 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-5 flex-wrap"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0, 212, 255, 0.35)' }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-10 py-4 bg-accent text-background font-semibold rounded-full overflow-hidden transition-all duration-300 text-base"
              >
                <span className="relative z-10">{hero?.ctaPrimary ?? '查看项目'}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent-purple to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, borderColor: 'rgba(0, 212, 255, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border border-white/10 text-text-primary font-semibold rounded-full hover:border-accent/50 hover:text-accent transition-all duration-300 text-base"
              >
                {hero?.ctaSecondary ?? '联系我'}
              </motion.a>
            </motion.div>

            {/* 社交图标 */}
            <SocialIcons links={profile.socialLinks ?? []} />

            {/* 技能标签云 */}
            <SkillTagCloud tags={profile.heroSkillTags ?? []} />
          </div>
        </div>
      </motion.div>

      {/* 向下滚动指示器 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-text-muted text-xs tracking-[0.3em] uppercase">{hero?.scrollHint ?? '向下滚动'}</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="w-1 h-1 bg-accent rounded-full shadow-[0_0_6px_rgba(0,212,255,0.6)]"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
