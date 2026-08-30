import { motion } from 'framer-motion';
import {
  MapPin, BookOpen, ExternalLink,
  Code2, Database, Server, Wrench, Brain, Globe,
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

const STATS = [
  { value: '9.3', label: 'Academic Standing', sub: 'B.Tech IT · Data Science Honours' },
  { value: '4+', label: 'Projects Built', sub: 'Microservices & distributed systems' },
  { value: '300+', label: 'Community Impact', sub: 'Students managed via GDGC DYPCOE' },
  { value: '~80ms', label: 'API Optimization', sub: 'Asynchronous task offloading' },

];

const CURRENTLY = [
  {
    icon: <BookOpen size={14} strokeWidth={1.5} />,
    label: 'learning',
    value: 'system design & dsa',
  },
  {
    icon: <MapPin size={14} strokeWidth={1.5} />,
    label: 'Based in',
    value: 'Pune, India',
  },
];

const PERSONALITY = [
  { emoji: '💻', text: 'Backend & Distributed Architectures', href: null },
 { emoji: '🌱', text: 'Gardening · Hiking', href: null },
  { emoji: '🎯', text: 'Scalable Systems', href: null },
    { emoji: '📚', text: 'Continuous Learner', href: null },
];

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
  {
    icon: <Brain size={12} strokeWidth={1.5} />,
    category: 'Core Computer Science',
    items: ['Data Structures & Algorithms','DBMS','Operating Systems','Computer Networks','OOP'],
  },
];

// ─── Sub-components ───── ──────────────────────────────────────

/** Card 1 — Bio (col-span-8) */
const BioCard = () => (
  <motion.div {...cardAnim(0)} className="card p-7 col-span-12 lg:col-span-8 flex flex-col gap-5">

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
        <span className="font-mono text-accent">3–4 s → 80 ms</span>.
        
        Currently deepening system design knowledge while applying to SDE-1 roles.
      </p>
    </div>

    {/* Interest tags */}
    <div className="flex flex-wrap gap-2 pt-1">
      {[
        'Distributed Systems',
        'Backend Engineering',
        'Asynchronous Processing',
        'Vector Search',
        'Database Optimization',
      ].map(tag => (
        <span key={tag} className="skill-tag">{tag}</span>
      ))}
    </div>
  </motion.div>
);

/** Card 2 — Stats (col-span-4) */
const StatsCard = () => (
  <motion.div {...cardAnim(0.1)} className="card p-7 col-span-12 lg:col-span-4
  bg-[#065F46] border border-[#065F46]
    dark:bg-surface dark:border-border"
  >
    <p className="section-label mb-5 text-emerald-200 dark:text-accent">By the numbers</p>
    <div className="grid grid-cols-2 gap-4 h-full">
      {STATS.map(stat => (
        <div
          key={stat.label}
          className="flex flex-col justify-center p-3 rounded-lg
           bg-[rgba(23,106,83,1)] border border-white/10
           hover:bg-[#26745E]
            dark:bg-surface-elevated dark:border-border
            dark:hover:border-accent/30
            transition-colors duration-200
          "
        >
          <p className="font-display font-bold text-2xl text-white dark:text-text-primary leading-none">
            {stat.value}
          </p>
          <p className="font-body text-emerald-100 dark:text-text-primary font-medium mt-1.5">
            {stat.label}
          </p>
          <p className="font-mono text-[10px] text-emerald-300 dark:text-text-tertiary mt-0.5">
            {stat.sub}
          </p>
        </div>
      ))}
    </div>
  </motion.div>
);

/** Card 3 — Currently (col-span-4) */
const CurrentlyCard = () => (
  <motion.div {...cardAnim(0.2)} className="card p-7 col-span-12 md:col-span-6 lg:col-span-4 flex flex-col gap-5">

    <div>
      <p className="section-label mb-4">Currently</p>
      <div className="space-y-3">
        {CURRENTLY.map(item => (
          <div key={item.label} className="flex items-start gap-3">
            <span className="mt-0.5 text-accent flex-shrink-0">{item.icon}</span>
            <div>
              <p className="font-mono text-[10px] text-text-tertiary tracking-wider uppercase">
                {item.label}
              </p>
              <p className="font-body text-sm text-text-primary mt-0.5">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Divider */}
    <div className="w-full h-px bg-border" />

    {/* Personality */}
    <div>
      <p className="section-label mb-3">Interests</p>
      <div className="space-y-2">
        {PERSONALITY.map(item => (
          <div key={item.text} className="flex items-center gap-2">
            <span className="text-sm">{item.emoji}</span>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-xs text-text-secondary hover:text-accent
                           transition-colors flex items-center gap-1"
              >
                {item.text}
                <ExternalLink size={10} strokeWidth={1.5} />
              </a>
            ) : (
              <p className="font-body text-xs text-text-secondary">{item.text}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

/** Card 4 — Skills (col-span-8) */
const SkillsCard = () => (
  <motion.div {...cardAnim(0.3)} className="card p-7 col-span-12 md:col-span-6 lg:col-span-8">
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
      <p className="section-label mb-2">02 / about</p>
      <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary">
        About Me
      </h2>
    </motion.div>

    {/* Bento grid */}
    <div className="grid grid-cols-12 gap-4">
      {/* Row 1 */}
      <BioCard />
      <StatsCard />

      {/* Row 2 */}
      <CurrentlyCard />
      <SkillsCard />
    </div>
  </div>
);

export default AboutSection;