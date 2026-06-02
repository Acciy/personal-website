'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { TIMELINE } from '@/lib/animationTimeline';

interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

interface SocialIconsProps {
  links: SocialLink[];
}

// ── SVG Icons ──

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WeChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.952-7.062-6.122zm-2.18 2.769c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982z" />
    </svg>
  );
}

function SocialIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'github': return <GitHubIcon />;
    case 'email': return <EmailIcon />;
    case 'linkedin': return <LinkedInIcon />;
    case 'wechat': return <WeChatIcon />;
    default: return null;
  }
}

// ── Animations ──

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: TIMELINE.socialIconsEntrance },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.8 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

// ── WeChat QR Modal ──

function WeChatQRModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-sm bg-[#0d0d1a] border border-accent/20 rounded-2xl p-8
                       shadow-[0_0_60px_rgba(0,212,255,0.08)] backdrop-blur-xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              autoFocus
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full
                         text-text-muted hover:text-accent hover:bg-accent/10 transition-all duration-200"
              aria-label="关闭"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Title */}
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-text-primary mb-1">微信扫码添加</h3>
              <p className="text-text-muted text-xs">添加好友时请备注来意</p>
            </div>

            {/* QR Code */}
            <div className="relative mx-auto w-48 h-48 rounded-xl overflow-hidden border-2 border-white/10
                            shadow-[0_0_30px_rgba(0,212,255,0.1)] mb-6">
              <Image
                src="/images/微信联系方式.png"
                alt="微信联系方式二维码"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>

            {/* Guide text */}
            <div className="text-center px-2">
              <p className="text-sm text-text-secondary leading-relaxed">
                💬 请各位老师或是小伙伴们<strong className="text-accent">备注好来意</strong>哦~
              </p>
              <p className="text-xs text-text-muted mt-2">
                期待与您交流合作 🤝
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Main Component ──

export default function SocialIcons({ links }: SocialIconsProps) {
  const [showWechatQR, setShowWechatQR] = useState(false);

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex items-center justify-center lg:justify-start gap-4 mt-8"
      >
        {links.map((link) => {
          const isWechat = link.icon === 'wechat';

          if (isWechat) {
            return (
              <motion.button
                key={link.name}
                variants={itemVariants}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowWechatQR(true)}
                aria-label={`通过${link.name}联系`}
                className="group relative flex items-center justify-center w-11 h-11 rounded-full
                           border border-white/10 bg-white/[0.03] backdrop-blur-sm
                           text-text-secondary hover:text-accent hover:border-accent/40
                           transition-all duration-300 cursor-pointer"
                title={link.name}
              >
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent/10 blur-md" />
                <span className="relative z-10">
                  <SocialIcon icon={link.icon} />
                </span>
              </motion.button>
            );
          }

          return (
            <motion.a
              key={link.name}
              href={link.url}
              target={link.icon !== 'email' ? '_blank' : undefined}
              rel={link.icon !== 'email' ? 'noopener noreferrer' : undefined}
              variants={itemVariants}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`通过${link.name}联系`}
              className="group relative flex items-center justify-center w-11 h-11 rounded-full
                         border border-white/10 bg-white/[0.03] backdrop-blur-sm
                         text-text-secondary hover:text-accent hover:border-accent/40
                         transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent/10 blur-md" />
              <span className="relative z-10">
                <SocialIcon icon={link.icon} />
              </span>
            </motion.a>
          );
        })}
      </motion.div>

      <WeChatQRModal isOpen={showWechatQR} onClose={() => setShowWechatQR(false)} />
    </>
  );
}
