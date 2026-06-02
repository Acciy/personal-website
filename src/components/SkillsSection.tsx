'use client';
import { motion } from 'framer-motion';
import skills from '@/data/skills.json';
import profile from '@/data/profile.json';
import Card3D from './Card3D';

const sk = profile.skills;

const categoryColors: Record<string, string> = {
  '数据处理': 'from-accent/20 to-accent/5',
  'AI 技术': 'from-accent-purple/20 to-accent-purple/5',
  '产品与运营': 'from-accent-pink/20 to-accent-pink/5',
  '系统开发': 'from-primary/20 to-primary/5',
};

const skillLevels: Record<string, number> = {
  'Python': 90, 'SQL': 85, 'Excel': 80, 'Tableau': 75, 'FineBI': 70, '数据清洗': 88,
  'RAG': 85, '大模型优化': 80, '随机森林': 75, 'ARIMA': 70, 'NLP': 72, '模型训练': 78,
  'RFM用户分层': 82, 'SOP梳理': 85, '电商ERP': 80, '需求分析': 88, '数据可视化': 80,
  'Django': 82, 'MySQL': 85, 'Celery': 75, 'Redis': 70, 'B/S架构': 78, 'Git': 80,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 relative overflow-hidden bg-background-alt">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,212,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-accent text-sm uppercase tracking-[0.3em] mb-4 font-medium">{sk?.label ?? '技能'}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold">{sk?.title ?? '专业技能'}</h2>
          <p className="text-text-secondary text-base mt-4 max-w-xl mx-auto">{sk?.subtitle ?? '多维度技能矩阵，全方位支撑项目落地'}</p>
          <div className="section-divider w-24 mx-auto mt-8" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: ci * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card3D className="h-full">
                <div className="glass-card rounded-2xl p-6 h-full relative overflow-hidden group">
                  <div className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-b ${categoryColors[cat.category] || 'from-accent/20 to-transparent'} opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-accent mb-6">{cat.category}</h3>
                    <div className="space-y-3">
                      {cat.items.map((item, i) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -15 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: ci * 0.08 + i * 0.05, duration: 0.4 }}
                          className="group/item"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm text-text-secondary group-hover/item:text-accent transition-colors duration-200">{item}</span>
                            <span className="text-xs text-text-muted tabular-nums">{skillLevels[item] || 70}%</span>
                          </div>
                          <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-accent/80 to-accent"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skillLevels[item] || 70}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.2, delay: ci * 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
