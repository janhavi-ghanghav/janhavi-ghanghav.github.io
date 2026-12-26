import { Download, Mail, Globe, Linkedin, Github, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackResumeView } from '@/lib/analytics';
import { useEffect } from 'react';

const Resume = () => {
  useEffect(() => {
    trackResumeView();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-bg py-8 px-4 print:bg-white print:p-0">
      <style>{`
        @page {
          size: A4;
          margin: 10mm 12mm;
        }
        @media print {
          html, body {
            background: #fff !important;
            color: #000 !important;
            font-size: 10pt;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .no-print {
            display: none !important;
          }
          .resume-sheet {
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            max-width: 100% !important;
          }
        }
      `}</style>

      {/* Action Bar */}
      <div className="no-print max-w-4xl mx-auto mb-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent transition-colors"
        >
          <ArrowLeft size={13} strokeWidth={1.5} />
          Back to portfolio
        </Link>

        <button onClick={handlePrint} className="btn-primary">
          <Download size={14} strokeWidth={1.5} />
          Print / Save PDF
        </button>
      </div>

      {/* Resume Document */}
      <div className="resume-sheet max-w-4xl mx-auto bg-white border border-border shadow-elevated rounded-lg p-8 md:p-12 text-[#111] font-sans">
        
        {/* Header */}
        <div className="text-center mb-4 pb-3 border-b border-gray-300">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-1.5">
            Janhavi Ghanghav
          </h1>
          <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
            <a href="mailto:janhavighanghav2@gmail.com" className="flex items-center gap-1 hover:text-black">
              <Mail size={12} /> janhavighanghav2@gmail.com
            </a>
            <a href="https://janhavi-ghanghav.github.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-black">
              <Globe size={12} /> Portfolio
            </a>
            <a href="https://linkedin.com/in/janhavi-ghanghav" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-black">
              <Linkedin size={12} /> linkedin.com/in/janhavi-ghanghav
            </a>
            <a href="https://github.com/janhavi-ghanghav" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-black">
              <Github size={12} /> github.com/janhavi-ghanghav
            </a>
            <span>Pune, India</span>
          </div>
        </div>

        {/* Profile Summary */}
        <section className="mb-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-900 border-b border-gray-800 pb-0.5 mb-1.5">
            Profile Summary
          </h2>
          <p className="text-[11px] leading-relaxed text-gray-700">
            Information Technology undergraduate at D.Y. Patil College of Engineering, Pune (CGPA 9.28/10) with a Data Science Honours specialisation. Experienced in building distributed backend systems, microservices, and full-stack applications with modern tools including Node.js, Fastify, FastAPI, PostgreSQL, Redis, and BullMQ. Proven track record of leadership as Management Lead at GDGC DYPCOE.
          </p>
        </section>

        {/* Education */}
        <section className="mb-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-900 border-b border-gray-800 pb-0.5 mb-1.5">
            Education
          </h2>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-gray-900">B.Tech · Information Technology</span>
                <span className="text-[10px] text-gray-500 font-mono">2023 – 2027</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-600 mb-0.5">
                <span>D.Y. Patil College of Engineering, Pune</span>
                <span className="font-semibold text-gray-800">CGPA: 9.28 / 10.0</span>
              </div>
              <p className="text-[10.5px] text-gray-600">
                Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, OOP, Concurrency, Microservices
              </p>
            </div>
            <div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-gray-900">Honours Degree · Data Science and Visualization</span>
                <span className="text-[10px] text-gray-500 font-mono">2025 – 2027</span>
              </div>
              <p className="text-[11px] text-gray-600">D.Y. Patil College of Engineering, Pune · Concurrent with B.Tech</p>
            </div>
          </div>
        </section>

        {/* Experience & Leadership */}
        <section className="mb-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-900 border-b border-gray-800 pb-0.5 mb-1.5">
            Experience & Leadership
          </h2>
          <div className="space-y-2.5">
            <div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-gray-900">Management Lead</span>
                <span className="text-[10px] text-gray-500 font-mono">2025 – Present</span>
              </div>
              <p className="text-[11px] text-gray-600 mb-1">Google Developer Groups on Campus (GDGC) DYPCOE, Pune</p>
              <ul className="list-disc ml-4 space-y-0.5 text-[10.5px] text-gray-700 leading-normal">
                <li>Led end-to-end operations for 5+ technical summits and hackathons, coordinating logistics, sponsors, and speakers for 300+ student participants.</li>
                <li>Grew developer community through technical outreach and open-source collaboration initiatives, driving repeat attendance across events.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-gray-900">Frontend Developer Intern</span>
                <span className="text-[10px] text-gray-500 font-mono">Jan 2026 – Feb 2026</span>
              </div>
              <p className="text-[11px] text-gray-600 mb-1">PriyaQubit Pvt. Ltd.</p>
              <ul className="list-disc ml-4 space-y-0.5 text-[10.5px] text-gray-700 leading-normal">
                <li>Developed React.js SPA with component-based architecture, cutting duplicated UI logic via modular design patterns.</li>
                <li>Engineered form handling with regex validation, reducing invalid submissions and improving UX.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-900 border-b border-gray-800 pb-0.5 mb-1.5">
            Projects
          </h2>
          <div className="space-y-2.5">
            <div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-gray-900">Idea Vault — Personal Clarity OS</span>
                <span className="text-[10px] text-gray-500 font-mono">April 2026 – Present</span>
              </div>
              <p className="text-[10px] text-gray-600 mb-1 font-mono">
                Next.js · Fastify · FastAPI · PostgreSQL · Redis · BullMQ · Socket.io · pgvector · Docker · OpenTelemetry
              </p>
              <ul className="list-disc ml-4 space-y-0.5 text-[10.5px] text-gray-700 leading-normal">
                <li>Monorepo architecture with asynchronous BullMQ processing, cutting idea-creation latency from ~2.2s to ~80ms.</li>
                <li>Fault-tolerant background job execution with exponential backoff retries (2s/10s/30s), idempotent workers, and DLQs.</li>
                <li>Integrated Redis cache-aside caching with TTL invalidation, minimizing PostgreSQL read contention.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-gray-900">OrderSync — Distributed Microservices Platform</span>
                <span className="text-[10px] text-gray-500 font-mono">Jan 2026 – Apr 2026</span>
              </div>
              <p className="text-[10px] text-gray-600 mb-1 font-mono">
                Node.js · TypeScript · React 19 · MongoDB · RabbitMQ · Socket.IO · Docker
              </p>
              <ul className="list-disc ml-4 space-y-0.5 text-[10.5px] text-gray-700 leading-normal">
                <li>Microservices delivery platform decoupling order, payment, and tracking services under heavy concurrent load.</li>
                <li>Asynchronous event-driven messaging via RabbitMQ and real-time order tracking using Socket.IO.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-900 border-b border-gray-800 pb-0.5 mb-1.5">
            Technical Skills
          </h2>
          <div className="space-y-1 text-[10.5px] text-gray-700">
            <div><strong className="text-gray-900">Languages:</strong> Java, JavaScript, TypeScript, SQL, HTML, CSS</div>
            <div><strong className="text-gray-900">Backend & Systems:</strong> Node.js, Express.js, Fastify, BullMQ, RabbitMQ, Socket.IO, REST APIs</div>
            <div><strong className="text-gray-900">Databases & Cloud:</strong> PostgreSQL, Redis, MongoDB Atlas, AWS (S3, EC2), Docker</div>
            <div><strong className="text-gray-900">Core CS:</strong> Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, OOP</div>
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-900 border-b border-gray-800 pb-0.5 mb-1.5">
            Certifications
          </h2>
          <p className="text-[10.5px] text-gray-700">
            • AWS Cloud Practitioner Essentials — AWS Training & Certification (2026)
          </p>
        </section>

      </div>
    </div>
  );
};

export default Resume;