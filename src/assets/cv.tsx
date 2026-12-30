"use client";

export default function CV() {
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <>
      {/* Print styles */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }

          html {
            font-size: 70%;}

          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            height: 296mm !important;
            overflow: hidden !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .no-print {
            display: none !important;
          }

          .cv-wrapper {
            padding: 0 !important;
            margin: 0 !important;
            background: white !important;
            min-height: unset !important;
            height: 296mm !important;
            width: 210mm !important;
            overflow: hidden !important;
          }

          .cv-card {
            box-shadow: none !important;
            border: none !important;
            max-width: none !important;
            width: 210mm !important;
            padding: 12mm 15mm !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>

      <div className="cv-wrapper min-h-screen bg-gray-900 py-14 px-8">
        <div className="cv-card max-w-5xl mx-auto shadow-2xl flex bg-white">
          {/* LEFT PANEL — ~1/3 width, muted grey background */}
          <aside className="w-1/3 bg-gray-100 p-10 flex flex-col gap-8">
            {/* Name */}
            <div>
              <h1 className="text-2xl font-bold text-teal-600 leading-tight">
                Shaun Halliday
              </h1>
              <p className="text-sm text-teal-700 font-medium mt-1">
                Technical Project Manager
              </p>
              <p className="text-sm text-teal-800">
                Frontend Engineer & UX/Usability Specialist
              </p>
            </div>

            {/* Skills */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-3">
                Skills
              </h2>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Agile | Scrum</li>
                <li>React | Next.js | TypeScript</li>
                <li>HTML | CSS | Python</li>
                <li>Tailwind | Sass | Bootstrap</li>
                <li>Figma | Framer</li>
                <li>Storybook | Design Systems</li>
                <li>Twilio | API Integration</li>
                <li>GitHub</li>
                <li>WCAG 2.1 | 2.2 Accessibility</li>
                <li>Usability Testing</li>
              </ul>
            </section>

            {/* Areas of Expertise */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-3">
                Areas of Expertise
              </h2>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Project & Delivery Management</li>
                <li>Stakeholder & Client Management</li>
                <li>Requirements Gathering & Analysis</li>
                <li>Risk & Issue Management</li>
                <li>Cross-functional Team Coordination</li>
                <li>Front End Architecture</li>
                <li>Solutions Engineering</li>
                <li>UX Research & Methodology</li>
                <li>End-User Training & Testing</li>
              </ul>
            </section>

            {/* Activities */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-3">
                Activities
              </h2>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>
                  <span className="font-medium text-gray-700">
                    UX/Dev Volunteer
                  </span>
                  <br />
                  LGBTQ+ Safety App — pre-funding startup
                </li>
                <li>
                  <span className="font-medium text-gray-700">
                    Archery Club Web Maintainer
                  </span>
                  <br />
                  Ongoing pro bono site maintenance
                </li>
                <li>
                  <span className="font-medium text-gray-700">
                    Passion Projects
                  </span>
                  <br />
                  Collaborative dev projects with peers
                </li>
              </ul>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-3">
                Education
              </h2>
              <div className="text-sm text-gray-600 space-y-4">
                <div>
                  <p className="font-semibold text-gray-700">
                    BSc Web Design & Development
                  </p>
                  <p>Edge Hill University</p>
                  <p className="text-gray-400">
                    2018 - 2021 · First Class Honours
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">
                    Diploma of Higher Education
                  </p>
                  <p>The Open University</p>
                  <p className="text-gray-400">2015 - 2018 · Computing & IT</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">6 GCSEs (A - C)</p>
                  <p>Albany High School</p>
                  <p className="text-gray-400">1992 - 1997</p>
                </div>
              </div>
            </section>
          </aside>

          {/* RIGHT PANEL — ~2/3 width */}
          <main className="w-2/3 p-10 flex flex-col gap-8">
            {/* Contact row */}
            <div className="flex flex-wrap items-center gap-x-4 text-sm text-gray-500">
              <span>Coates, Cambridgeshire</span>
              <span className="text-gray-300">|</span>
              <span>shaunuxuidev@gmail.com</span>
            </div>

            <div
              className="flex flex-wrap items-center gap-x-8 text-sm text-gray-500"
              style={{ marginTop: "-1rem" }}
            >
              <a
                href="https://www.linkedin.com/in/shaun-halliday-5001a6b2"
                className="underline text-teal-600 hover:text-teal-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <span className="text-gray-300">|</span>
              <a
                href="http://www.shaunhalliday.co.uk/"
                className="underline text-teal-600 hover:text-teal-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio
              </a>
              <span className="text-gray-300">|</span>
              <a
                href="http://github.com/smolCat1512"
                className="underline text-teal-600 hover:text-teal-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>

            {/* Profile Summary */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-3">
                Profile
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Technical Project Manager with 2+ years' experience leading
                delivery for major clients including UNHCR and Shelter, combined
                with a first-class degree in Web Design & Development and 5+
                years of hands-on Front End Engineering and UX practice.
                Comfortable operating across the full delivery lifecycle —
                gathering and translating requirements, running stakeholder
                conversations, and staying close enough to the technical detail
                to plan, scope, and troubleshoot alongside the team, not just
                report on it. Brings a grounded, human perspective to complex
                problems, shaped by 21 years of team leadership, operational
                management, and client-facing roles across diverse industries
                prior to re-training in tech.
              </p>
            </section>

            {/* Work Experience */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-4">
                Work Experience
              </h2>

              {/* Ciptex */}
              <div className="mb-6">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-800">
                    Technical Project Manager & Frontend Engineer
                  </h3>
                  <span className="text-sm text-gray-400">
                    June 2021 - Present
                  </span>
                </div>
                <p className="text-sm text-teal-600 font-medium mb-2">
                  Ciptex · Manchester
                </p>
                <ul className="text-sm text-gray-500 space-y-1 list-disc list-inside">
                  <li>
                    Led project delivery for major clients including{" "}
                    <span className="text-gray-700 font-medium">UNHCR</span> and{" "}
                    <span className="text-gray-700 font-medium">Shelter</span> —
                    owning planning, scoping, stakeholder communication, and
                    risk management from kickoff through to release.
                  </li>
                  <li>
                    Ran requirements gathering and stakeholder workshops,
                    translating client needs into actionable delivery plans and
                    technical specifications for cross-functional teams.
                  </li>
                  <li>
                    Stayed hands-on with the technical build — developing
                    React/TypeScript frontends and design systems via Storybook
                    and npm, with API integrations using the Twilio
                    communications platform — to plan realistically and
                    troubleshoot alongside developers.
                  </li>
                  <li>
                    Conducted usability testing and accessibility audits to WCAG
                    2.1 standards; produced test scripts and delivered end-user
                    training sessions.
                  </li>
                </ul>
              </div>
            </section>

            {/* Projects */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-4">
                Projects
              </h2>

              <div className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-800">
                    LGBTQ+ Safety App
                  </h3>
                  <span className="text-sm text-gray-400">2024 - 2025</span>
                </div>
                <p className="text-sm text-teal-600 font-medium mb-1">
                  Pre-funding Startup · Volunteer UX/Dev
                </p>
                <p className="text-sm text-gray-500">
                  Contributing UX research, design, frontend development,
                  testing and deployment for a safety-focused app aimed at
                  LGBTQ+ users. Full SDLC involvement at pre-funding stage.
                </p>
              </div>

              <div className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-800">
                    Student Information Web App
                  </h3>
                  <span className="text-sm text-gray-400">
                    2021 · Final Year Project
                  </span>
                </div>
                <p className="text-sm text-teal-600 font-medium mb-1">
                  Edge Hill University
                </p>
                <p className="text-sm text-gray-500">
                  Full SDLC project — user research, React build, and delivery
                  of a web application to support first-year Computer Science
                  students. Achieved first-class marks.
                </p>
              </div>
            </section>

            {/* Previous Experience */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-700 border-b border-teal-200 pb-1 mb-4">
                Previous Experience
              </h2>
              <p className="text-xs text-gray-400 mb-3 italic">
                21 years across operational, leadership and management roles —
                the foundation Technical Project Management now builds on.
              </p>

              <div className="mb-3">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-800">
                    Senior Works Coordinator
                  </h3>
                  <span className="text-sm text-gray-400">
                    Aug 2015 - Sep 2018
                  </span>
                </div>
                <p className="text-sm text-teal-600 font-medium mb-1">
                  Telent Communications · Chorley
                </p>
                <p className="text-sm text-gray-500">
                  Led project management on a national software suite rollout —
                  planning, coordinating, and reporting across teams, the early
                  proving ground for the delivery skills now applied as a
                  Technical Project Manager. Managed Openreach systems and
                  production reporting, and coached a team through the
                  transition. Contributions credited with helping retain
                  Openreach within BT following Ofcom scrutiny.
                </p>
              </div>

              <div className="mb-3">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-800">
                    Company Director
                  </h3>
                  <span className="text-sm text-gray-400">
                    Apr 2013 - May 2014
                  </span>
                </div>
                <p className="text-sm text-teal-600 font-medium mb-1">
                  Global Guarding · Preston
                </p>
                <p className="text-sm text-gray-500">
                  Founded and ran a security company operating across the UK —
                  owning client relationships, operations, staffing, and
                  business development end-to-end. Built the stakeholder
                  management and business ownership instincts now brought to
                  client-facing delivery work.
                </p>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Floating PDF Export Button */}
      <button
        onClick={handleExportPDF}
        className="no-print fixed bottom-8 right-8 flex items-center gap-2 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-lg transition-all duration-200 group"
        aria-label="Download CV as PDF"
      >
        {/* Download icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
          />
        </svg>
        Download PDF
      </button>
    </>
  );
}
