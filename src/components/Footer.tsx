'use client';
import { motion } from 'framer-motion';
import profile from '@/data/profile.json';

const navItems = [
  { label: '首页', id: 'home' },
  { label: '关于', id: 'about' },
  { label: '经历', id: 'experience' },
  { label: '项目', id: 'projects' },
  { label: '技能', id: 'skills' },
  { label: '联系', id: 'contact' },
];

export default function Footer() {
  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <footer className="py-16 px-6 border-t border-white/[0.04] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-40 bg-primary/[0.04] blur-[80px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl font-serif font-bold text-gradient mb-2">{profile.name}</h3>
            <p className="text-[#6b6560] text-sm">{profile.title}</p>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-1"
          >
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                whileHover={{ y: -2, color: '#d4a853' }}
                className="px-4 py-2 text-sm text-[#6b6560] hover:text-primary transition-colors duration-300 rounded-lg hover:bg-white/[0.02]"
              >
                {item.label}
              </motion.button>
            ))}
          </motion.nav>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center text-xs text-[#6b6560] space-y-1"
          >
            <p>&copy; {new Date().getFullYear()} {profile.name}. 保留所有权利。</p>
            <p>用心设计与构建</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}