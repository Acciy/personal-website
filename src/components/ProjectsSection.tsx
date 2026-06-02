'use client';
import { motion } from 'framer-motion';
import projects from '@/data/projects.json';
import Card3D from './Card3D';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

const projectIcons = ['🏥', '📊', '💰'];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card3D className="h-full">
        <div className="group glass-card rounded-2xl overflow-hidden hover:border-primary/25 transition-all duration-500 flex flex-col h-full">
          <div className="relative aspect-[3/2] bg-gradient-to-br from-[#1a1a1a] to-[#111111] overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[60px] group-hover:bg-primary/20 transition-all duration-700" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full blur-[40px] group-hover:bg-primary/15 transition-all duration-700" />
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                className="text-7xl md:text-8xl font-serif font-bold text-white/[0.03] group-hover:text-primary/10 transition-colors duration-700 select-none"
              >
                {String(index + 1).padStart(2, '0')}
              </motion.span>
            </div>

            <motion.div
              className="absolute top-6 left-6 text-4xl"
              whileHover={{ scale: 1.2, rotate: 10 }}
            >
              {projectIcons[index] || '📁'}
            </motion.div>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 bg-primary/40 rounded-full"
                  style={{
                    left: `${15 + i * 14}%`,
                    top: `${25 + (i % 3) * 20}%`,
                  }}
                  animate={{
                    y: [-8, 8, -8],
                    opacity: [0.2, 0.6, 0.2],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2 + i * 0.4,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#111111] to-transparent" />
          </div>

          <div className="p-6 md:p-7 flex-1 flex flex-col">
            <h3 className="text-lg md:text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300 leading-snug">
              {project.title}
            </h3>
            <p className="text-[#a09888] text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <motion.span
                  key={t}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-2.5 py-1 text-xs bg-white/[0.03] rounded-md text-[#6b6560] border border-white/[0.06] hover:border-primary/20 hover:text-primary/80 transition-all duration-300"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/[0.03] rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-4 font-medium">项目</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold">精选项目</h2>
          <p className="text-[#a09888] text-base mt-4 max-w-xl mx-auto">
            每一个项目都是一次创新的尝试
          </p>
          <div className="section-divider w-24 mx-auto mt-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}