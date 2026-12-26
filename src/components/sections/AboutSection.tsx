import { motion } from 'framer-motion';
import {
  
  Code2, Database, Server, Wrench, Globe,
} from 'lucide-react';

// ─── Animation helpers ────────────────────────────────────────

/** Standard card entrance — triggered on scroll into view */
const cardAnim = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1], delay },
});

// ─── Data ─────────────────────────────────────────────────────







const SKILLS = [
  {
    icon: <Code2 size={12} strokeWidth={1.5} />,
    category: 'Languages',
    items: ['TypeScript', 'JavaScript','Java', 'SQL','HTML5', 'CSS3'],
  },
  {
    icon: <Globe size={12} strokeWidth={1.5} />,
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    icon: <Server size={12} strokeWidth={1.5} />,
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Fastify', 'BullMQ', 'RabbitMQ', 'Socket.IO'],
  },
  {
    icon: <Database size={12} strokeWidth={1.5} />,
    category: 'Databases',
    items: ['PostgreSQL', 'pgvector', 'Redis', 'MongoDB Atlas', 'MySQL'],
  },
  {
    icon: <Wrench size={12} strokeWidth={1.5} />,
    category: 'DevOps & Cloud',
    items: ['Docker', 'AWS (S3, EC2)', 'Linux / Bash', 'Git / GitHub'],
  },
];

// ─── Sub-components ───── ──────────────────────────────────────

/** Card 1 — Bio (col-span-8) */
const BioCard = () => (
  <motion.div {...cardAnim(0)} className="card p-7 col-span-12 flex flex-col gap-5">

    {/* Header row */}
    <div className="flex items-start gap-4">
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-accent
                        hover:border-accent-hover transition-colors duration-300">
          <img
            src="/pfp1.png"
            alt="Janhavi Ghanghav"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* Name + status */}
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-bold text-lg text-text-primary leading-tight">
          Janhavi Ghanghav
        </h3>
        <p className="font-mono text-xs text-accent mt-0.5">
          Information Technology · Data Science Honours · DYPCOE Pune
        </p>
      </div>
    </div>

    {/* Bio text */}
    <div className="space-y-3 text-sm text-text-secondary leading-relaxed">
      <p>
         I specialise in distributed backend systems and full-stack development.
        My flagship project{' '}
        <span className="text-text-primary font-medium">IdeaVault</span>
        {' '}is a distributed AI productivity system built with Node.js, Fastify,
        FastAPI, PostgreSQL, Redis, BullMQ, and Docker — moving AI enrichment off
        the request path using async job queues cut POST latency from{' '}
        <span className="font-mono text-accent">~2.2 s → 80 ms</span>.
        
        Currently deepening system design knowledge while applying to SDE-1 roles.
      </p>
    </div>
  </motion.div>
);

/** Card 4 — Skills (col-span-8) */
const SkillsCard = () => (
  <motion.div {...cardAnim(0.3)} className="card p-7 col-span-12">
    <p className="section-label mb-5">Tech stack</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
      {SKILLS.map(group => (
        <div key={group.category}>
          {/* Category label */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="text-text-tertiary">{group.icon}</span>
            <span className="font-mono text-[10px] text-text-tertiary tracking-wider uppercase">
              {group.category}
            </span>
          </div>
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {group.items.map(item => (
              <span key={item} className="skill-tag">{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

// ─── Main export ──────────────────────────────────────────────

const AboutSection = () => (
  <div>
    {/* Section header */}
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="mb-10"
    >
      <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary">
        About Me
      </h2>
    </motion.div>

    {/* Bento grid */}
    <div className="grid grid-cols-12 gap-4">
      {/* Row 1 */}
      <BioCard />

      {/* Row 2 */}
      <SkillsCard />
    </div>
  </div>
);

export default AboutSection;