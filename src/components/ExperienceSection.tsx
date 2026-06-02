'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import experience from '@/data/experience.json';
import Card3D from './Card3D';

interface Education {
  id: number;
  school: string;
  degree: string;
  major: string;
  period: string;
  gpa: string;
  courses: string[];
  achievements: string[];
}

interface Internship {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

function TimelineDot({ active }: { active?: boolean }) {
  return (
    <div className="relative flex-shrink-0">
      <motion.div
        className="w-4 h-4 rounded-full border-2 border-primary bg-[#0a0a0a]"
        whileInView={{ scale: [0, 1.2, 1] }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      />
      {active && (
        <motion.div
          className="absolute inset-0 w-4 h-4 rounded-full bg-primary/30"
          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}
    </div>
  );
}

function EducationCard({ edu, index }: { edu: Education; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card3D className="h-full">
        <div className="glass-card rounded-2xl p-7 h-full relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-primary transition-colors duration-300">
                {edu.school}
              </h3>
              <p className="text-base text-primary font-medium mt-1">{edu.degree} · {edu.major}</p>
            </div>
            <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium tracking-wider border border-primary/20">
              {edu.period}
            </span>
          </div>

          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-[#6b6560] uppercase tracking-wider">GPA</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-primary">{edu.gpa}</span>
              <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: '70%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>

          <div className="mb-5">
            <p className="text-xs text-[#6b6560] uppercase tracking-wider mb-3">核心课程</p>
            <div className="flex flex-wrap gap-2">
              {edu.courses.map((course) => (
                <span
                  key={course}
                  className="px-3 py-1.5 bg-white/[0.03] rounded-lg text-sm text-[#a09888] border border-white/[0.06] hover:border-primary/20 hover:text-primary/80 transition-all duration-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-[#6b6560] uppercase tracking-wider mb-3">校园经历</p>
            <div className="flex flex-wrap gap-2">
              {edu.achievements.map((a) => (
                <span
                  key={a}
                  className="px-3 py-1.5 bg-primary/10 rounded-lg text-sm text-primary border border-primary/20"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}

function InternshipCard({ intern, index }: { intern: Internship; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card3D className="h-full">
        <div className="glass-card rounded-2xl p-7 h-full relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-bold text-text-primary group-hover:text-primary transition-colors duration-300">
                {intern.role}
              </h3>
              <p className="text-sm text-primary font-medium mt-1">{intern.company}</p>
            </div>
            <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium tracking-wider border border-primary/20">
              {intern.period}
            </span>
          </div>

          <p className="text-[#a09888] text-sm leading-relaxed mb-5">
            {intern.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {intern.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-white/[0.03] rounded-lg text-xs text-[#6b6560] border border-white/[0.06]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 relative overflow-hidden bg-[#0d0d0d]">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/[0.05] rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/[0.03] rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-4 font-medium">经历</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold">
            教育 & 实习
          </h2>
          <p className="text-[#a09888] text-base mt-4 max-w-xl mx-auto">
            学术背景与职业经历的双重积累
          </p>
          <div className="section-divider w-24 mx-auto mt-8" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center border border-primary/20">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v7m0 0l-3-3m3 3l3-3" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary">教育背景</h3>
                <p className="text-xs text-[#6b6560] tracking-wider">ACADEMIC BACKGROUND</p>
              </div>
            </motion.div>

            <div className="relative">
              <motion.div
                className="absolute left-[7px] top-8 bottom-8 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                style={{ transformOrigin: 'top' }}
              />

              <div className="space-y-6 pl-10">
                {experience.education.map((edu, i) => (
                  <div key={edu.id} className="relative">
                    <div className="absolute -left-10 top-8">
                      <TimelineDot active />
                    </div>
                    <EducationCard edu={edu} index={i} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center border border-primary/20">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary">实习经历</h3>
                <p className="text-xs text-[#6b6560] tracking-wider">INTERNSHIP EXPERIENCE</p>
              </div>
            </motion.div>

            <div className="relative">
              <motion.div
                className="absolute left-[7px] top-8 bottom-8 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                style={{ transformOrigin: 'top' }}
              />

              <div className="space-y-6 pl-10">
                {experience.internships.map((intern, i) => (
                  <div key={intern.id} className="relative">
                    <div className="absolute -left-10 top-8">
                      <TimelineDot />
                    </div>
                    <InternshipCard intern={intern} index={i} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}