import { motion } from 'framer-motion';
import { GraduationCap, Users, Briefcase, MapPin, Calendar } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────

type TimelineItemType = 'work' | 'leadership' | 'education';

interface TimelineItem {
  type:         TimelineItemType;
  title:        string;
  institution:  string;
  location?:    string;
  period:       string;
  points?:      string[];
  tags?:        string[];
  highlight?:   string;
}

// ─── Data ─────────────────────────────────────────────────────

const TIMELINE: TimelineItem[] = [
  {
    type:        'leadership',
    title:       'Management Lead',
    institution: 'Google Developer Groups on Campus (GDGC) DYPCOE',
    location:    'Pune, India',
    period:      '2025 – Present',
    highlight:   'DevSummit Lead',
    points: [
      'Organized and executed 5+ major hackathons and technical summits, directly coordinating logistics and technical tracks for 300+ students.',
      'Spearheaded DevSummit — a national-scale flagship technical summit featuring 20+ keynote speakers from top tech firms across India; directed end-to-end operations, speaker logistics, and real-time contingency execution.',
      'Facilitated industry speaker sessions and hands-on workshops covering modern web technologies and cloud infrastructure.',
    ],
    tags:        ['Leadership', 'Event Operations', 'Technical Mentorship', 'Community Building'],
  },
  {
    type:        'work',
    title:       'Frontend Developer Intern',
    institution: 'PriyaQubit Pvt. Ltd.',
    location:    'Remote',
    period:      'Jan 2026 – Feb 2026',
    highlight:   'React.js SPA',
    points: [
      'Developed a React.js SPA with a component-based architecture, cutting duplicated UI logic by adopting modular design patterns and reusable components.',
      'Built scalable frontend modules in JavaScript, HTML5, and CSS3, adding session handling and Regex-based input validation to reduce invalid form submission.',
      'Partnered with designers and backend engineers to convert Figma prototypes into pixel-accurate, responsive layouts, using Git-based workflows for code review and releases.',
    ],
    tags:        ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'UI/UX'],
  },
  {
    type:        'education',
    title:       'B.Tech in Information Technology + Data Science Honours',
    institution: 'D.Y. Patil College of Engineering (DYPCOE)',
    location:    'Pune, India',
    period:      '2023 – 2027',
    highlight:   '9.3 CGPA',
    points: [
      'Maintaining an outstanding 9.3 / 10.0 CGPA, ranked in the top percentile of the department.',
      'Completed comprehensive coursework in Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Distributed Computing, and Computer Networks.',
      'Pursuing a specialized concurrent Honours Degree in Data Science & Visualization.',
    ],
    tags:        ['DSA', 'DBMS', 'Operating Systems', 'Computer Networks', 'Data Science'],
  },
   {
    type:        'education',
    title:       'School: HSC 90.00% and SSC 98.40%',
    institution: 'Mahaveer Jain High School',
    location:    'Lasalgaon',
    period:      '2021 – 2023',
  }
];

// ─── Icon per type ─────────────────────────────────────────────

const TYPE_CONFIG: Record<
  TimelineItemType,
  { icon: React.ReactNode; dotClass: string; badgeClass: string; label: string }
> = {
  work: {
    icon:       <Briefcase size={14} strokeWidth={1.5} />,
    dotClass:   'bg-accent border-accent/30',
    badgeClass: 'bg-accent-muted text-accent',
    label:      'Work',
  },
  leadership: {
    icon:       <Users size={14} strokeWidth={1.5} />,
    dotClass:   'bg-amber-400 border-amber-400/30 dark:bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    label:      'Leadership',
  },
  education: {
    icon:       <GraduationCap size={14} strokeWidth={1.5} />,
    dotClass:   'bg-info border-info/30',
    badgeClass: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    label:      'Education',
  },
};

// ─── Animation ────────────────────────────────────────────────

const itemAnim = (delay = 0) => ({
  initial:     { opacity: 0, x: -16 },
  whileInView: { opacity: 1, x: 0 },
  viewport:    { once: true, margin: '-40px' },
  transition:  { duration: 0.5, ease: [0.4, 0, 0.2, 1], delay },
});

// ─── Single timeline item ─────────────────────────────────────

const TimelineEntry = ({
  item,
  delay,
  isLast,
}: {
  item:   TimelineItem;
  delay:  number;
  isLast: boolean;
}) => {
  const config = TYPE_CONFIG[item.type];

  return (
    <motion.div {...itemAnim(delay)} className="relative flex gap-5">
      {/* Left column: dot + vertical line */}
      <div className="flex flex-col items-center flex-shrink-0 w-8">
        <div
          className={`
            relative z-10 flex items-center justify-center
            w-8 h-8 rounded-full border-2 text-white
            flex-shrink-0 ${config.dotClass}
          `}
        >
          {config.icon}
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-border mt-2 min-h-[2rem]" />
        )}
      </div>

      {/* Right column: card content */}
      <div
        className={`
          card p-5 flex-1 mb-4
          hover:border-accent/20
          transition-colors duration-200
        `}
      >
        {/* Top row */}
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span
                className={`
                  font-mono text-[9px] tracking-wider uppercase
                  px-2 py-0.5 rounded-sm ${config.badgeClass}
                `}
              >
                {config.label}
              </span>
              {item.highlight && (
                <span className="font-mono text-[10px] text-accent tracking-wide">
                  · {item.highlight}
                </span>
              )}
            </div>
            <h3 className="font-display font-semibold text-base text-text-primary leading-snug">
              {item.title}
            </h3>
          </div>

          {/* Period */}
          <div className="flex items-center gap-1 text-text-tertiary flex-shrink-0">
            <Calendar size={11} strokeWidth={1.5} />
            <span className="font-mono text-[10px]">{item.period}</span>
          </div>
        </div>

        {/* Institution & Location */}
        <div className="flex items-center gap-4 mt-2 flex-wrap">
          <div className="flex items-center gap-1 text-text-secondary">
            {item.type === 'education' ? (
              <GraduationCap size={11} strokeWidth={1.5} />
            ) : item.type === 'work' ? (
              <Briefcase size={11} strokeWidth={1.5} />
            ) : (
              <Users size={11} strokeWidth={1.5} />
            )}
            <span className="font-body text-xs">{item.institution}</span>
          </div>

          {item.location && (
            <div className="flex items-center gap-1 text-text-tertiary">
              <MapPin size={11} strokeWidth={1.5} />
              <span className="font-body text-xs">{item.location}</span>
            </div>
          )}
        </div>

        {/* Bullet Points */}
        {item.points && item.points.length > 0 && (
          <ul className="space-y-1.5 mt-3 text-xs text-text-secondary">
            {item.points.slice(0, 2).map((point, pIdx) => (
              <li key={pIdx} className="flex items-start gap-2">
                <span className="text-accent mt-1.5 h-1 w-1 rounded-full bg-accent flex-shrink-0" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tags */}
      </div>
    </motion.div>
  );
};

// ─── Main export ──────────────────────────────────────────────

const ExperienceSection = () => (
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
        Experience & Education
      </h2>
    </motion.div>

    {/* Two-column layout */}
    <div className="grid grid-cols-12 gap-6 items-start">
      {/* Left — timeline (7/12) */}
      <div className="col-span-12 max-w-3xl">
        {TIMELINE.map((item, i) => (
          <TimelineEntry
            key={`${item.type}-${item.title}`}
            item={item}
            delay={i * 0.08}
            isLast={i === TIMELINE.length - 1}
          />
        ))}
      </div>
    </div>
  </div>
);

export default ExperienceSection;