import { Download, Mail, Globe, Linkedin, Github, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackResumeView } from '@/lib/analytics';
import { useEffect } from 'react';

// ─── Print handler ─────────────────────────────────────────────
const handlePrint = () => {
  const el = document.getElementById('resume-content');
  if (!el) return;

  const win = window.open('', '_blank');
  if (!win) return;

  win.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Janhavi Ghanghav — Resume</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Arial', sans-serif;
            font-size: 11px;
            line-height: 1.5;
            color: #111;
            background: white;
            padding: 0.5in;
          }
          .resume { max-width: 8.5in; margin: 0 auto; }

          /* Header */
          .r-header { text-align: center; margin-bottom: 14px; }
          .r-name { font-size: 22px; font-weight: 700; letter-spacing: -0.3px; margin-bottom: 6px; }
          .r-contacts { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px 18px; font-size: 10px; color: #444; }
          .r-contacts a { color: #444; text-decoration: none; }

          /* Section */
          .r-section { margin-bottom: 14px; }
          .r-section-title {
            font-size: 11px; font-weight: 700; text-transform: uppercase;
            letter-spacing: 0.08em; border-bottom: 1.5px solid #111;
            padding-bottom: 2px; margin-bottom: 8px;
          }

          /* Entry */
          .r-entry { margin-bottom: 10px; }
          .r-entry-header { display: flex; justify-content: space-between; align-items: flex-start; }
          .r-entry-title { font-weight: 700; font-size: 11px; }
          .r-entry-sub { font-size: 10px; color: #555; margin: 1px 0 4px; }
          .r-entry-date { font-size: 10px; color: #555; white-space: nowrap; }

          /* Bullets */
          .r-bullets { padding-left: 14px; }
          .r-bullets li { margin-bottom: 2px; font-size: 10.5px; }

          /* Tech */
          .r-tech-row { margin-bottom: 4px; font-size: 10.5px; }
          .r-tech-row strong { font-weight: 700; }

          @media print {
            body { padding: 0.4in; }
          }
        </style>
      </head>
      <body>
        ${el.innerHTML}
      </body>
    </html>
  `);
  win.document.close();
  win.print();
  win.close();
};

// ─── Component ─────────────────────────────────────────────────

const Resume = () => {
  useEffect(() => {
    trackResumeView();
  }, []);

  return (
    <div className="min-h-screen bg-bg py-8 px-4">

      {/* Top bar */}
      <div className="max-w-4xl mx-auto mb-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-1.5 font-mono text-xs text-text-secondary
                   hover:text-accent transition-colors"
        >
          <ArrowLeft size={13} strokeWidth={1.5} />
          Back to portfolio
        </Link>

        <button
          onClick={handlePrint}
          className="btn-primary"
        >
          <Download size={14} strokeWidth={1.5} />
          Download PDF
        </button>
      </div>

      {/* Resume card */}
      <div className="max-w-4xl mx-auto bg-white shadow-elevated rounded-lg overflow-hidden">
        <div id="resume-content" className="resume p-10 text-[#111] font-sans">

          {/* ── Header ───────────────────────────────────────── */}
          <div className="r-header text-center mb-6">
            <h1 className="r-name text-2xl font-bold tracking-tight mb-3">
              Janhavi Ghanghav
            </h1>
            <div className="r-contacts flex justify-center flex-wrap gap-x-5 gap-y-1
                            text-[11px] text-gray-500">
              <a href="mailto:janhavighanghav2@gmail.com"
                 className="flex items-center gap-1 hover:text-gray-800">
                <Mail size={11} /> janhavighanghav2@gmail.com
              </a>
              <a href="https://janhavi-ghanghav.github.io"
                 target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-1 hover:text-gray-800">
                <Globe size={11} /> Portfolio
              </a>
              <a href="https://linkedin.com/in/janhavi-ghanghav"
                 target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-1 hover:text-gray-800">
                <Linkedin size={11} /> linkedin.com/in/janhavi-ghanghav
              </a>
              <a href="https://github.com/quynx-dot"
                 target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-1 hover:text-gray-800">
                <Github size={11} /> github.com/quynx-dot
              </a>
              <span className="flex items-center gap-1">
                Pune, India
              </span>
            </div>
          </div>

          {/* ── Profile Summary ───────────────────────────────── */}
          <Section title="Profile Summary">
            <p className="text-[11px] leading-relaxed text-gray-700">
              Information Technology undergraduate at D.Y. Patil College of Engineering, Pune (CGPA 9.28/10) with a Data Science Honours specialisation. Experienced in building distributed backend systems, microservices, and full-stack applications with modern tools including Node.js, Fastify, FastAPI, PostgreSQL, Redis, and BullMQ. Proven track record of leadership as Management Lead at GDGC DYPCOE.
            </p>
          </Section>

          {/* ── Education ─────────────────────────────────────── */}
          <Section title="Education">
            <Entry
              title="B.Tech · Information Technology"
              sub="D.Y. Patil College of Engineering, Pune"
              date="2023 – 2027"
              bullets={[
                'CGPA: 9.28 / 10.0',
                'HSC (2023): 90.00% | SSC (2021): 98.40%',
                'Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, OOP, Concurrency, Microservices',
              ]}
            />
            <Entry
              title="Honours Degree · Data Science and Visualization"
              sub="D.Y. Patil College of Engineering, Pune · Concurrent with B.Tech"
              date="2025 – 2027"
              bullets={[
                'Specialised coursework covering statistical analysis, predictive modeling, data visualization, and big data systems.',
              ]}
            />
          </Section>

          {/* ── Experience & Leadership ──────────────────────── */}
          <Section title="Experience & Leadership">
            <Entry
              title="Management Lead"
              sub="Google Developer Groups on Campus (GDGC) DYPCOE, Pune"
              date="2025 – Present"
              bullets={[
                'Led end-to-end operations for 5+ technical summits and hackathons, coordinating logistics, sponsors, and speakers for 300+ student participants.',
                'Grew the developer community through technical outreach and open-source collaboration initiatives, driving repeat attendance across events.',
              ]}
            />
            <Entry
              title="Frontend Developer Intern"
              sub="PriyaQubit Pvt. Ltd."
              date="Jan 2026 – Feb 2026"
              bullets={[
                'Developed a React.js SPA with a component-based architecture, cutting duplicated UI logic by adopting modular design patterns and reusable components.',
                'Built scalable frontend modules in JavaScript, HTML5, and CSS3, adding session handling and Regex-based input validation to reduce invalid form submissions.',
                'Partnered with designers and backend engineers to convert Figma prototypes into pixel-accurate, responsive layouts, using Git-based workflows for code review and releases.',
              ]}
            />
          </Section>

          {/* ── Projects ──────────────────────────────────────── */}
          <Section title="Projects">
            <Entry
              title="Idea Vault — Personal Clarity OS"
              sub="Next.js · Fastify · FastAPI · PostgreSQL · Redis · BullMQ · Socket.io · pgvector · Docker · OpenTelemetry"
              date="April 2026 – Present"
              link="github.com/quynx-dot/ideavault"
              bullets={[
                'Architected a monorepo with asynchronous, queue-backed processing (BullMQ), cutting idea-creation latency from 3-4s to ~80ms through decoupled request/worker flows.',
                'Engineered fault-tolerant background job processing with exponential backoff retries (2s/10s/30s), idempotent consumers, and dead-letter queue handling.',
                'Implemented Redis cache-aside caching with TTL-based invalidation for dashboard reads, minimizing repeated PostgreSQL queries and improving response performance.',
                'Developed secure RESTful APIs with JWT authentication using Clerk, validating tokens in Fastify middleware and synchronizing users through Svix-signed webhooks.',
              ]}
            />
            <Entry
              title="OrderSync — Distributed Microservices Delivery Platform"
              sub="Node.js · TypeScript · React 19 · MongoDB · RabbitMQ · Socket.IO · Docker"
              date="Jan 2026 – Apr 2026"
              link="github.com/quynx-dot/OrderSync"
              bullets={[
                'Architected a microservices-based delivery platform in Node.js and Docker, applying strict OOAD principles to decouple services and independently scale order, payment, and tracking workloads.',
                'Designed fault-tolerant, asynchronous communication via RabbitMQ message queues, keeping distributed services responsive under heavy concurrent load.',
                'Built JWT-based RBAC authentication and integrated Stripe & Razorpay APIs to secure end-to-end transaction flows and manage state transitions.',
              ]}
            />
            <Entry
              title="Tripio — Travel Listing Platform"
              sub="Node.js · Express · MongoDB · EJS · AWS S3 · Passport.js"
              date="Oct 2024 – Dec 2024"
              link="github.com/quynx-dot/Tripio"
              bullets={[
                'Engineered an MVC-based full-stack application using Express.js and MongoDB; designed RESTful APIs with centralized middleware for error handling and RBAC.',
                'Implemented secure ownership authorization middleware and session persistence using connect-mongo backed by MongoDB Atlas.',
              ]}
            />
            <Entry
              title="Employee Leave Management System"
              sub="Node.js · Express.js · MongoDB · EJS · Bootstrap 5"
              date="Jan 2026"
              link="github.com/quynx-dot/EmployeeLeaveManagement"
              bullets={[
                'Streamlined employee leave requests and approvals with secure role-based access control (Admin/Employee) using bcryptjs and express-session.',
                'Centralised administrative dashboard featuring advanced search, filtering, and pagination for handling large datasets.',
              ]}
            />
          </Section>

          {/* ── Technologies ──────────────────────────────────── */}
          <Section title="Technologies">
            <div className="space-y-1.5 text-[11px]">
              {[
                { label: 'Languages', value: 'Java, JavaScript, TypeScript, HTML, CSS' },
                { label: 'Core CS Foundations', value: 'Operating Systems, Computer Networks, DBMS, Data Structures & Algorithms, OOP, Concurrency, Microservices' },
                { label: 'Frameworks & Libraries', value: 'React, Next.js, Node.js, Express.js, Tailwind CSS' },
                { label: 'Databases & Cloud', value: 'MongoDB, PostgreSQL (Foundational), Redis' },
                { label: 'Tools & Technologies', value: 'Docker, RabbitMQ, BullMQ, Redis, Git, GitHub, Postman' },
              ].map(row => (
                <div key={row.label} className="r-tech-row">
                  <span className="font-bold">{row.label}: </span>
                  <span className="text-gray-700">{row.value}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* ── Certifications ────────────────────────────────── */}
          <Section title="Certifications">
            <div className="space-y-1 text-[11px] text-gray-700">
              {[
                'AWS Cloud Practitioner Essentials — AWS Training & Certification · June 2026',
              ].map(cert => (
                <div key={cert} className="flex gap-2">
                  <span className="text-gray-400 flex-shrink-0">·</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </Section>

        </div>
      </div>
    </div>
  );
};

// ─── Small sub-components ──────────────────────────────────────

const Section = ({
  title, children,
}: {
  title: string; children: React.ReactNode;
}) => (
  <div className="mb-5">
    <h2 className="text-[11px] font-bold uppercase tracking-widest
                   border-b border-gray-800 pb-0.5 mb-3">
      {title}
    </h2>
    {children}
  </div>
);

const Entry = ({
  title, sub, date, bullets, link,
}: {
  title: string;
  sub: string;
  date: string;
  bullets: string[];
  link?: string;
}) => (
  <div className="mb-3">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-[11px] font-bold leading-snug">{title}</p>
        <p className="text-[10px] text-gray-500 mt-0.5">
          {sub}
          {link && <span className="ml-2 text-gray-400">· {link}</span>}
        </p>
      </div>
      <span className="text-[10px] text-gray-500 whitespace-nowrap flex-shrink-0">
        {date}
      </span>
    </div>
    <ul className="mt-1.5 ml-3.5 space-y-0.5">
      {bullets.map((b, i) => (
        <li key={i} className="text-[10.5px] text-gray-700 list-disc">{b}</li>
      ))}
    </ul>
  </div>
);

export default Resume;