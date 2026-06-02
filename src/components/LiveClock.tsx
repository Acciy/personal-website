'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function getTimeParts() {
  const now = new Date();
  return {
    hours: String(now.getHours()).padStart(2, '0'),
    minutes: String(now.getMinutes()).padStart(2, '0'),
    seconds: String(now.getSeconds()).padStart(2, '0'),
    date: now.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'short',
    }),
  };
}

export default function LiveClock() {
  const [time, setTime] = useState(getTimeParts());

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeParts()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="flex flex-col items-center gap-2"
    >
      <div className="flex items-center gap-1 font-mono">
        <Digit value={time.hours[0]} />
        <Digit value={time.hours[1]} />
        <Separator />
        <Digit value={time.minutes[0]} />
        <Digit value={time.minutes[1]} />
        <Separator />
        <Digit value={time.seconds[0]} />
        <Digit value={time.seconds[1]} />
      </div>
      <span className="text-xs tracking-[0.2em] text-text-muted/60 uppercase font-medium">
        {time.date}
      </span>
    </motion.div>
  );
}

function Digit({ value }: { value: string }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="inline-flex items-center justify-center w-10 h-14 text-2xl font-bold
        text-cyan-300 bg-surface rounded-lg border border-white/5
        shadow-[0_0_8px_rgba(0,212,255,0.15)]"
    >
      {value}
    </motion.span>
  );
}

function Separator() {
  return (
    <motion.span
      animate={{ opacity: [1, 0.3, 1] }}
      transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
      className="text-2xl font-bold text-cyan-400 px-0.5"
    >
      :
    </motion.span>
  );
}
