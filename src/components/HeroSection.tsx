'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import profile from '@/data/profile.json';
import Typewriter from './Typewriter';
import LiveClock from './LiveClock';
import SocialIcons from './SocialIcons';
import SkillTagCloud from './SkillTagCloud';
import Avatar3D from './Avatar3D';

const hero = profile.hero;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // ── 4层视差变换 ──
  const layerMinus2Y = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);
  const layerMinus2Opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const layerMinus1Y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const layerMinus1Opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const layer0Y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const layer0Opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const layerPlus1Y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const avatarScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Layer -2：深空背景 + 网格（最慢 0.1x）── */}
      <motion.div
        style={{ y: layerMinus2Y, opacity: layerMinus2Opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060e] via-[#0a0a16] to-background" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,212,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.2) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </motion.div>

      {/* ── Layer -1：霓虹光晕（慢 0.3x）── */}
      <motion.div
        style={{ y: layerMinus1Y, opacity: layerMinus1Opacity }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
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

      {/* ── Layer 0：主内容 - 头像 + 文字（基准 1x）── */}
      <motion.div
        style={{ y: layer0Y, opacity: layer0Opacity }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6"
      >
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          {/* 左侧：头像 + 时钟 */}
          <div className="flex flex-col items-center gap-6 shrink-0">
            <motion.div style={{ scale: avatarScale }}>
              <Avatar3D avatarSrc={profile.avatar} alt={profile.name} />
            </motion.div>
            <LiveClock />
          </div>

          {/* 右侧：文字内容 */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-accent/20 bg-accent/5 mb-8"
            >
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 rounded-full bg-accent shadow-[0_0_6px_rgba(0,212,255,0.6)]"
              />
              <span className="text-accent text-sm tracking-wider font-medium">
                {hero?.badge ?? '欢迎访问我的个人主页'}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.15] mb-6"
            >
              <span className="block text-text-primary">{profile.name}</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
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
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-text-secondary text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mb-10 lg:mb-12"
            >
              {profile.tagline}
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* ── Layer +1：按钮 + 社交图标（略快 1.1x）── */}
      <motion.div
        style={{ y: layerPlus1Y, opacity: layer0Opacity }}
        className="relative z-20 w-full max-w-6xl mx-auto px-6"
      >
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          {/* Spacer to align with text column */}
          <div className="hidden lg:flex flex-col items-center gap-6 shrink-0 w-36 sm:w-44" />
          <div className="flex-1 text-center lg:text-left">
            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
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
            <SocialIcons links={profile.socialLinks ?? []} />
            <SkillTagCloud tags={profile.heroSkillTags ?? []} />
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
            {hero?.scrollHint ?? '向下滚动'}
          </span>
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
