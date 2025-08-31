/*import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  BookOpen,
  Code,
  User,
  Star,
  Globe,
  Smile,
} from "lucide-react";

// RigalHome.jsx — remastered dark UI
// - Pure-black cards
// - Dusty particle background (canvas)
// - Improved layout, spacing and typography
// - Progress celebration animation when bar reaches 100%
// - More descriptive feature cards and smoother micro-interactions

const COLORS = {
  primary: "#7C3AED",
  accent: "#06B6D4",
  highlight: "#FFD166",
  bg: "#000000",
  card: "#000000", // requested: cards pure black
  surface: "#071021",
  text: "#E6EEF8",
  muted: "#8B97A8",
};

function ParticleBackground({ density = 80 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const particles = [];
    for (let i = 0; i < density; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.2,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        alpha: Math.random() * 0.7 + 0.08,
      });
    }

    let raf = null;
    function render() {
      ctx.clearRect(0, 0, w, h);
      // subtle gradient overlay
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(124,58,237,0.02)");
      g.addColorStop(1, "rgba(6,182,212,0.02)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    }

    function handleResize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }

    window.addEventListener("resize", handleResize);
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden
    />
  );
}

function Confetti({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <div className="pointer-events-none absolute inset-0 z-40">
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(28)].map((_, i) => (
              <motion.span
                key={i}
                initial={{ y: -20, opacity: 0, rotate: 0 }}
                animate={{ y: 1200, opacity: 1, rotate: 360 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.03, duration: 1.8, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  left: `${(i * 3.6) % 100}%",
                  top: "-10%",
                  width: 10,
                  height: 18,
                  background: linear-gradient(135deg, ${i % 3 === 0 ? COLORS.primary : i % 3 === 1 ? COLORS.accent : COLORS.highlight}, rgba(255,255,255,0.05))`,
                  transformOrigin: "center",
                  borderRadius: 2,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

function FeatureCard({ icon, title, desc, extra }) {
  return (
    <motion.div
      whileHover={{ translateY: -6, boxShadow: "0 10px 30px rgba(2,6,23,0.6)" }}
      className="rounded-2xl p-6 border"
      style={{ background: COLORS.card, borderColor: "rgba(255,255,255,0.04)" }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: "rgba(124,58,237,0.06)" }}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg" style={{ color: COLORS.text }}>{title}</h3>
          <p className="text-sm mt-1" style={{ color: COLORS.muted }}>{desc}</p>
        </div>
      </div>
      <div className="mt-4 text-sm" style={{ color: COLORS.muted }}>{extra}</div>
    </motion.div>
  );
}

export default function RigalHome() {
  const features = [
    {
      title: "AI Resume Suite",
      desc: "ATS-safe templates, keyword optimisation, and instant scoring.",
      extra: "Export DOCX / PDF • Role-specific tailoring",
      icon: <CheckCircle size={18} style={{ color: COLORS.primary }} />,
    },
    {
      title: "Interactive AI Tutor",
      desc: "Syllabus maps, micro-lessons and adaptive quizzes.",
      extra: "Personal study plan • 24/7 chat help",
      icon: <BookOpen size={18} style={{ color: COLORS.primary }} />,
    },
    {
      title: "Coding Playground",
      desc: "Run code, get hints and compare against sample solutions.",
      extra: "Testcases • Time-trials • Leaderboards",
      icon: <Code size={18} style={{ color: COLORS.primary }} />,
    },
    {
      title: "Project Generator",
      desc: "One-click real-world mini-projects tuned to your skill-level.",
      extra: "Project briefs • Interview talking points",
      icon: <Star size={18} style={{ color: COLORS.primary }} />,
    },
    {
      title: "English Coach",
      desc: "Pronunciation scoring, fluency drills and role-play practice.",
      extra: "Audio feedback • Suggested scripts",
      icon: <User size={18} style={{ color: COLORS.primary }} />,
    },
    {
      title: "Mock Interviews",
      desc: "Live simulations, scoring and AI-curated feedback.",
      extra: "Video + transcript • Scorecards",
      icon: <Globe size={18} style={{ color: COLORS.primary }} />,
    },
  ];

  const [active, setActive] = useState("aptitude");
  const [progress, setProgress] = useState(64);
  const [typingIdx, setTypingIdx] = useState(0);
  const rotating = ["AI Resume Suite", "AI Tutor & Quizzes", "Coding Playground", "AI Mock Interviews"];

  useEffect(() => {
    const t = setInterval(() => setTypingIdx((i) => (i + 1) % rotating.length), 2600);
    return () => clearInterval(t);
  }, []);

  const celebrate = progress >= 100;

  return (
    <div style={{ background: COLORS.bg, color: COLORS.text, minHeight: "100vh", fontFamily: "Inter, ui-sans-serif, system-ui" }} className="relative overflow-hidden">
  
      <div className="absolute inset-0 z-0 opacity-90">
        <ParticleBackground density={90} />
      </div>

      <Confetti show={celebrate} />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
       
          <section className="lg:col-span-2">
            <p className="inline-flex items-center gap-3 text-sm mb-4" style={{ color: COLORS.muted }}>
              <span className="px-3 py-1 rounded-full text-[12px]" style={{ background: "rgba(124,58,237,0.08)", color: COLORS.primary }}>AI-first</span>
              Trusted by campuses & bootcamps
            </p>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight" style={{ color: COLORS.text }}>
              The Complete Placement Toolkit — <span className="text-base font-medium ml-2" style={{ color: COLORS.muted }}>Helping graduates get hired</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg" style={{ color: COLORS.muted }}>
              <strong style={{ color: COLORS.text }}>Rigal</strong> combines AI-powered resumes, personalised learning paths, coding practice and real interview simulations — everything a student needs to go from application to offer.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold" style={{ background: '#FFFFFF', color: COLORS.bg }}>Get started</a>
              <a href="#features" className="text-sm" style={{ color: COLORS.muted }}>See features →</a>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="rounded-xl p-4" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))" }}>
                <p className="text-3xl font-extrabold">65%</p>
                <p className="text-xs mt-1" style={{ color: COLORS.muted }}>of Indian graduates are currently unemployable*</p>
              </div>

              <div className="rounded-xl p-4" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))" }}>
                <p className="text-3xl font-extrabold">1000+</p>
                <p className="text-xs mt-1" style={{ color: COLORS.muted }}>questions & curated projects</p>
              </div>

              <div className="rounded-xl p-4" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))" }}>
                <p className="text-3xl font-extrabold">300+</p>
                <p className="text-xs mt-1" style={{ color: COLORS.muted }}>campus deployments</p>
              </div>

              <div className="rounded-xl p-4" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))" }}>
                <p className="text-3xl font-extrabold">₹0</p>
                <p className="text-xs mt-1" style={{ color: COLORS.muted }}>student trial</p>
              </div>
            </div>

         
            <div className="mt-6 text-sm" style={{ color: COLORS.muted }}>
              <span className="font-medium mr-2" style={{ color: COLORS.primary }}>{rotating[typingIdx]}</span> — powered by AI, improved by educators.
            </div>

           
            <div className="mt-8 rounded-2xl p-6 border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.04)' }}>
              <h3 className="text-lg font-semibold" style={{ color: COLORS.text }}>Why trust Rigal</h3>
              <ul className="mt-3 text-sm" style={{ color: COLORS.muted, lineHeight: 1.8 }}>
                <li>• Built with educators & hiring experts</li>
                <li>• Adaptive practice based on your gap analysis</li>
                <li>• Campus-grade privacy & admin controls</li>
                <li>• Measurable outcomes: placement rate tracking</li>
              </ul>
            </div>
          </section>

       
          <aside className="w-full">
            <motion.div className="rounded-3xl p-6 relative overflow-hidden border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.04)' }} initial={{ y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center" style={{ background: 'rgba(124,58,237,0.06)' }}><BookOpen size={18} style={{ color: COLORS.primary }} /></div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: COLORS.text }}>AI Tutor</p>
                    <p className="text-xs" style={{ color: COLORS.muted }}>Syllabus • Quizzes • Chat</p>
                  </div>
                </div>
                <div className="text-xs" style={{ color: COLORS.muted }}>Progress</div>
              </div>

              <div className="rounded-xl p-4 border" style={{ background: `linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))`, borderColor: 'rgba(255,255,255,0.02)' }}>
                <div className="h-3 rounded-full overflow-hidden bg-[rgba(255,255,255,0.04)]">
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ duration: 0.8 }}
                    style={{ background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})` }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    { id: 'aptitude', name: 'Aptitude', desc: 'Timed quizzes' },
                    { id: 'coding', name: 'Coding', desc: 'Live problems' },
                    { id: 'projects', name: 'Projects', desc: 'Mini briefs' },
                    { id: 'interview', name: 'Interviews', desc: 'Mock and review' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setActive(m.id)}
                      className={`p-3 rounded-lg text-left border text-sm`}
                      style={active === m.id ? { background: 'rgba(124,58,237,0.04)', borderColor: 'rgba(124,58,237,0.12)', color: COLORS.text } : { background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)', color: COLORS.muted }}
                    >
                      <div className="font-semibold">{m.name}</div>
                      <div className="text-xs mt-1" style={{ color: active === m.id ? COLORS.text : COLORS.muted }}>{m.desc}</div>
                    </button>
                  ))}
                </div>

                <div className="mt-4">
                  {active === 'aptitude' && (
                    <div>
                      <p className="text-sm" style={{ color: COLORS.text }}>Next: Timed aptitude quiz — 10 Qs</p>
                      <div className="mt-3 flex items-center gap-3">
                        <button onClick={() => setProgress((p) => Math.min(100, p + 8))} className="px-3 py-2 rounded-md text-sm" style={{ background: '#FFFFFF', color: COLORS.bg }}>Start Practice</button>
                        <button className="px-3 py-2 rounded-md border text-sm" style={{ borderColor: 'rgba(255,255,255,0.04)', color: COLORS.muted }}>View syllabus</button>
                      </div>
                    </div>
                  )}

                  {active === 'coding' && (
                    <div>
                      <p className="text-sm" style={{ color: COLORS.text }}>Next: 2 medium coding problems with hints</p>
                      <div className="mt-3 flex items-center gap-3">
                        <button onClick={() => setProgress((p) => Math.min(100, p + 6))} className="px-3 py-2 rounded-md text-sm" style={{ background: '#FFFFFF', color: COLORS.bg }}>Start Practice</button>
                        <button className="px-3 py-2 rounded-md border text-sm" style={{ borderColor: 'rgba(255,255,255,0.04)', color: COLORS.muted }}>View leaderboard</button>
                      </div>
                    </div>
                  )}

                  {active === 'projects' && (
                    <div>
                      <p className="text-sm" style={{ color: COLORS.text }}>Generate a 1-week mini project for interviews</p>
                      <div className="mt-3 flex items-center gap-3">
                        <button onClick={() => setProgress((p) => Math.min(100, p + 10))} className="px-3 py-2 rounded-md text-sm" style={{ background: '#FFFFFF', color: COLORS.bg }}>Generate Project</button>
                        <button className="px-3 py-2 rounded-md border text-sm" style={{ borderColor: 'rgba(255,255,255,0.04)', color: COLORS.muted }}>View examples</button>
                      </div>
                    </div>
                  )}

                  {active === 'interview' && (
                    <div>
                      <p className="text-sm" style={{ color: COLORS.text }}>Schedule a mock interview — get instant report</p>
                      <div className="mt-3 flex items-center gap-3">
                        <button onClick={() => setProgress((p) => Math.min(100, p + 12))} className="px-3 py-2 rounded-md text-sm" style={{ background: '#FFFFFF', color: COLORS.bg }}>Run Mock</button>
                        <button className="px-3 py-2 rounded-md border text-sm" style={{ borderColor: 'rgba(255,255,255,0.04)', color: COLORS.muted }}>View past reports</button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 text-xs" style={{ color: COLORS.muted }}>Tip: Practice daily for steady progress.</div>

              
                <AnimatePresence>
                  {celebrate && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 bg-[rgba(124,58,237,0.06)] p-3 rounded-md flex items-center gap-3">
                      <Smile size={18} style={{ color: COLORS.highlight }} />
                      <div>
                        <div className="font-semibold" style={{ color: COLORS.text }}>Congratulations!</div>
                        <div className="text-xs" style={{ color: COLORS.muted }}>You completed the current learning path.</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

             
              <div className="absolute left-6 right-6 -bottom-6 h-12 opacity-60 rounded-md" style={{ background: `repeating-linear-gradient(90deg, rgba(124,58,237,0.06) 0px, rgba(6,182,212,0.03) 6px)` }} />
            </motion.div>

        
            <div className="mt-6 grid grid-cols-1 gap-4">
              <div className="rounded-2xl p-4 border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-semibold" style={{ color: COLORS.text }}>Student</h4>
                    <p className="text-xs" style={{ color: COLORS.muted }}>Free / Trial</p>
                  </div>
                  <div className="text-lg font-bold" style={{ color: COLORS.text }}>₹0</div>
                </div>
                <div className="mt-3 text-sm" style={{ color: COLORS.muted }}>
                  Basic resumes • 50 practice Qs • 1 mock demo
                </div>
              </div>

              <div className="rounded-2xl p-4 border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-semibold" style={{ color: COLORS.text }}>Pro</h4>
                    <p className="text-xs" style={{ color: COLORS.muted }}>Most popular</p>
                  </div>
                  <div className="text-lg font-bold" style={{ color: COLORS.text }}>₹299 / mo</div>
                </div>
                <div className="mt-3 text-sm" style={{ color: COLORS.muted }}>
                  Unlimited resumes • Full AI Tutor • 300+ coding Qs
                </div>
              </div>
            </div>
          </aside>
        </div>

       
        <section id="features" className="mt-16">
          <h2 className="text-2xl font-bold" style={{ color: COLORS.text }}>What Rigal provides</h2>
          <p className="text-sm mt-2" style={{ color: COLORS.muted }}>A single platform with everything a student needs to get job-ready.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
          </div>

          
          <div className="mt-8 rounded-lg overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.03)' }}>
            <div className="grid grid-cols-3 gap-0">
              <div style={{ background: `repeating-linear-gradient(90deg, rgba(92,240,227,0.06) 0px, rgba(92,240,227,0.06) 5px, rgba(124,58,237,0.02) 5px, rgba(124,58,237,0.02) 10px)`, minHeight: 80 }} />
              <div style={{ background: `repeating-linear-gradient(90deg, rgba(124,58,237,0.06) 0px, rgba(124,58,237,0.06) 5px, rgba(6,182,212,0.02) 5px, rgba(6,182,212,0.02) 10px)`, minHeight: 80 }} />
              <div style={{ background: `repeating-linear-gradient(90deg, rgba(255,107,107,0.06) 0px, rgba(255,107,107,0.06) 5px, rgba(255,209,102,0.02) 5px, rgba(255,209,102,0.02) 10px)`, minHeight: 80 }} />
            </div>
          </div>
        </section>

        <section id="faq" className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-semibold" style={{ color: COLORS.text }}>Frequently asked questions</h3>
            <div className="mt-4 grid gap-3">
              {[
                { q: "What does Rigal offer?", a: "AI resumes, tutor, coding playground, project maker, English coach and mock interviews." },
                { q: "How can my college get Rigal?", a: "Contact sales for campus licensing and deployment assistance." },
                { q: "Is student data private?", a: "Yes — privacy-first. Data belongs to campus and is exportable." },
              ].map((f, i) => (
                <details key={i} className="p-4 rounded-lg border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)' }}>
                  <summary className="font-medium cursor-pointer" style={{ color: COLORS.text }}>{f.q}</summary>
                  <div className="mt-2 text-sm" style={{ color: COLORS.muted }}>{f.a}</div>
                </details>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold" style={{ color: COLORS.text }}>Trusted by</h3>
            <div className="mt-4 flex items-center gap-4 flex-wrap">
              <div className="px-4 py-3 rounded-lg border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)' }}>College A</div>
              <div className="px-4 py-3 rounded-lg border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)' }}>Company B</div>
              <div className="px-4 py-3 rounded-lg border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)' }}>Institute C</div>
              <div className="px-4 py-3 rounded-lg border" style={{ background: COLORS.card, borderColor: 'rgba(255,255,255,0.03)' }}>Partner D</div>
            </div>
          </div>
        </section>

      
        <footer className="mt-16 py-10 text-sm" style={{ color: COLORS.muted }}>
          <div className="flex flex-col md:flex-row md:justify-between gap-6">
            <div>
              <h4 className="text-lg font-semibold" style={{ color: COLORS.text }}>Rigal</h4>
              <p className="text-xs max-w-xs" style={{ color: COLORS.muted }}>AI placement toolkit — resumes, tutoring, coding practice, projects & mock interviews.</p>
            </div>

            <div className="flex gap-6">
              <a href="#" className="hover:underline" style={{ color: COLORS.muted }}>Privacy</a>
              <a href="#" className="hover:underline" style={{ color: COLORS.muted }}>Terms</a>
              <a href="#" className="hover:underline" style={{ color: COLORS.muted }}>Contact</a>
            </div>
          </div>

          <div className="mt-6" style={{ color: 'rgba(255,255,255,0.55)' }}>© {new Date().getFullYear()} Rigal. All rights reserved.</div>
        </footer>
      </main>

   
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
*/


import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Home_Evolvy_Landing.jsx
 * Single-file frontend-only landing page for Evolvy (first college pilot).
 *
 * Fixes & additions:
 * - Implements Marquee & Walkthrough (previously undefined)
 * - Replaces CSS group-hover tooltip with JS-based accessible Tooltip
 * - Adds Saved Submissions viewer, High-contrast toggle, Resume Templates preview,
 *   keyboard shortcuts, toast notifications
 *
 * Requirements: tailwindcss + framer-motion
 */

/* -------------------------
   Theme/context & small components
   ------------------------- */
const ButtonThemeContext = createContext("white");

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center">
        <span className="text-white font-semibold">e</span>
      </div>
      <span className="font-bold text-xl tracking-wide">evolvy.in</span>
    </div>
  );
}

function PrimaryBtn({ children, onClick, className = "", type = "button", ...rest }) {
  const theme = useContext(ButtonThemeContext);
  const base =
    "px-5 py-3 rounded-lg shadow-md hover:-translate-y-1 active:translate-y-0 transition-transform focus:outline-none focus:ring-4 text-sm font-medium ";
  const styles =
    theme === "white"
      ? "bg-white text-black focus:ring-white/30"
      : theme === "accent"
      ? "bg-gradient-to-r from-emerald-400 to-teal-400 text-black focus:ring-emerald-300/30"
      : "bg-gradient-to-r from-indigo-500 to-violet-500 text-white focus:ring-indigo-400/30";
  return (
    <button type={type} onClick={onClick} className={base + styles + " " + className} {...rest}>
      {children}
    </button>
  );
}

function GhostBtn({ children, onClick, className = "", ...rest }) {
  const theme = useContext(ButtonThemeContext);
  const base = "px-4 py-2 rounded-md border text-sm transition focus:outline-none focus:ring-2 ";
  const styles =
    theme === "white"
      ? "bg-transparent border-white/10 text-white focus:ring-white/10"
      : theme === "accent"
      ? "bg-white/5 border-white/10 text-white focus:ring-emerald-300/20"
      : "bg-white/6 border-white/10 text-white focus:ring-indigo-400/20";
  return (
    <button onClick={onClick} className={base + styles + " " + className} {...rest}>
      {children}
    </button>
  );
}

/* -------------------------
   Accessible Tooltip (JS-driven)
   ------------------------- */
function Tooltip({ id, text, children }) {
  const [visible, setVisible] = useState(false);
  return (
    <span className="relative inline-block" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      {React.cloneElement(children, {
        onFocus: () => setVisible(true),
        onBlur: () => setVisible(false),
        "aria-describedby": id,
      })}
      <span
        id={id}
        role="tooltip"
        aria-hidden={!visible}
        className={`pointer-events-none transition-all duration-150 absolute left-1/2 -translate-x-1/2 -top-10 z-50 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-xs text-white transform ${
          visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        {text}
      </span>
    </span>
  );
}

/* -------------------------
   Feature card (with tooltip)
   ------------------------- */
function FeatureCard({ title, desc, emoji, tags = [], view = "grid", reduceMotion }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={
        view === "grid"
          ? "bg-white/3 border border-white/6 p-6 rounded-2xl backdrop-blur-md"
          : "bg-white/3 border border-white/6 p-4 rounded-2xl flex items-start gap-4"
      }
    >
      <div className="flex items-start gap-4">
        <div className="text-3xl">{emoji}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold mb-1">{title}</h3>
            <div className="text-xs text-white/60">{tags.join(" • ")}</div>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">{desc}</p>
          <div className="mt-3 flex gap-2">
            <button className="inline-flex items-center gap-2 text-xs bg-white/6 px-3 py-1 rounded hover:bg-white/8 focus:outline-none focus:ring-2 focus:ring-white/10">
              Try demo
              <span className="sr-only"> — opens demo</span>
            </button>
            <Tooltip id={`tt-${title}`} text="More about this feature">
              <button className="ml-1 px-2 rounded text-xs bg-white/5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/10" aria-label={`More about ${title}`}>
                ?
              </button>
            </Tooltip>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------
   Skeleton for Playground (simulated loader)
   ------------------------- */
function SkeletonPlay() {
  return (
    <div className="animate-pulse space-y-2">
      <div className="h-8 w-3/4 bg-white/6 rounded" />
      <div className="h-36 bg-white/6 rounded" />
      <div className="flex gap-2">
        <div className="h-8 w-24 bg-white/6 rounded" />
        <div className="h-8 w-20 bg-white/6 rounded" />
      </div>
    </div>
  );
}

/* -------------------------
   Playground (with skeleton loading)
   ------------------------- */
function Playground() {
  const [code, setCode] = useState("// Paste a short summary here\nBuilt a note-taking app in React");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const run = () => {
    setOutput("");
    setLoading(true);
    // simulate network processing with a skeleton
    setTimeout(() => {
      const words = code.trim().split(/\s+/).filter(Boolean).length;
      const score = Math.min(92, 40 + Math.floor(words / 2));
      setOutput(`Simulated result\nWords: ${words}\nFit score: ${score}%\nTip: mention quantified impact (numbers).`);
      setLoading(false);
    }, 1000 + Math.random() * 800);
  };

  return (
    <div className="bg-white/4 p-4 rounded-2xl">
      <div className="text-sm font-semibold mb-2">Playground — simulated demo</div>

      <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-28 p-2 rounded bg-black/80 text-sm" />

      <div className="mt-2">
        {loading ? (
          <SkeletonPlay />
        ) : (
          <>
            <div className="flex gap-2">
              <PrimaryBtn onClick={run}>Run analysis</PrimaryBtn>
              <GhostBtn onClick={() => { setCode(""); setOutput(""); }}>Reset</GhostBtn>
            </div>
            <pre className="mt-3 p-3 bg-black/90 rounded text-xs whitespace-pre-wrap">{output || "Run the demo to see simulated output."}</pre>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------
   Video Pitch mock: upload & preview (client-only)
   ------------------------- */
function VideoPitchMock({ showToast }) {
  const [file, setFile] = useState(null);
  const videoRef = useRef(null);

  const onPick = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setFile({ file: f, url });
  };

  const clear = () => {
    if (file?.url) URL.revokeObjectURL(file.url);
    setFile(null);
  };

  return (
    <div className="bg-white/4 p-4 rounded-2xl">
      <div className="text-sm font-semibold mb-2">Video Pitch (mock preview)</div>
      <div className="flex flex-col gap-3">
        <input aria-label="Upload video pitch" type="file" accept="video/*" onChange={onPick} />
        {file ? (
          <div>
            <video ref={videoRef} src={file.url} controls className="w-full rounded" />
            <div className="mt-2 flex gap-2">
              <PrimaryBtn
                onClick={() => {
                  showToast?.("Pretend sending pitch (frontend-only)");
                }}
              >
                Send pitch
              </PrimaryBtn>
              <GhostBtn onClick={clear}>Remove</GhostBtn>
            </div>
            <div className="mt-2 text-xs text-white/70">Preview uses local URL (not uploaded).</div>
          </div>
        ) : (
          <div className="text-sm text-white/70">Upload a small video to preview a pitch — this is frontend-only.</div>
        )}
      </div>
    </div>
  );
}

/* -------------------------
   View toggle component
   ------------------------- */
function ViewToggle({ view, setView }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white/6 rounded p-1">
      <button onClick={() => setView("grid")} className={`px-3 py-1 rounded ${view === "grid" ? "bg-white text-black" : "text-white/80"}`}>Grid</button>
      <button onClick={() => setView("list")} className={`px-3 py-1 rounded ${view === "list" ? "bg-white text-black" : "text-white/80"}`}>List</button>
    </div>
  );
}

/* -------------------------
   Filter chips component
   ------------------------- */
function FilterChips({ categories, active, setActive }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => setActive("all")} className={`text-xs px-3 py-1 rounded ${active === "all" ? "bg-emerald-400 text-black" : "bg-white/6 text-white/80"}`}>All</button>
      {categories.map((c) => (
        <button key={c} onClick={() => setActive(c)} className={`text-xs px-3 py-1 rounded ${active === c ? "bg-emerald-400 text-black" : "bg-white/6 text-white/80"}`}>{c}</button>
      ))}
    </div>
  );
}

/* -------------------------
   Animated counter (hero)
   ------------------------- */
function AnimatedCounter({ target = 20, label = "Pilot seats left" }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let start = 0;
    const steps = 30;
    const inc = Math.max(1, Math.round(target / steps));
    const t = setInterval(() => {
      start += inc;
      if (start >= target) {
        setCurrent(target);
        clearInterval(t);
      } else {
        setCurrent(start);
      }
    }, 25);
    return () => clearInterval(t);
  }, [target]);
  return (
    <div className="text-sm">
      <div className="text-2xl font-bold">{current}</div>
      <div className="text-white/70 text-xs">{label}</div>
    </div>
  );
}

/* -------------------------
   TrustedStrip (simple)
   ------------------------- */
function TrustedStrip() {
  return (
    <div className="w-full py-6">
      <h4 className="text-sm text-white/80 mb-3">Pilot partners (placeholders)</h4>
      <div className="flex gap-6 items-center overflow-x-auto">
        <div className="w-24 h-8 bg-white/6 flex items-center justify-center rounded">Partner A</div>
        <div className="w-24 h-8 bg-white/6 flex items-center justify-center rounded">Partner B</div>
        <div className="w-24 h-8 bg-white/6 flex items-center justify-center rounded">Partner C</div>
        <div className="w-24 h-8 bg-white/6 flex items-center justify-center rounded">Partner D</div>
      </div>
    </div>
  );
}

/* -------------------------
   Walkthrough (mini guided steps)
   ------------------------- */
function Walkthrough({ reduceMotion }) {
  const steps = [
    { title: "Create a resume", desc: "Choose from 100+ templates and customize." },
    { title: "Analyze & improve", desc: "AI highlights strengths and gaps." },
    { title: "Practice interviews", desc: "Mock interviews with scoring." },
  ];
  return (
    <div className="bg-white/3 p-4 rounded-2xl">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold">Quick walkthrough</div>
          <div className="text-xs text-white/70">Three steps to get started</div>
        </div>
        <div className="text-xs text-white/60">Estimated 8 mins</div>
      </div>
      <div className="mt-3 space-y-2">
        {steps.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="p-2 rounded-md bg-black/80 border border-white/6">
            <div className="font-medium text-sm">{i + 1}. {s.title}</div>
            <div className="text-xs text-white/70">{s.desc}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------
   Marquee (horizontal scrolling)
   ------------------------- */
function Marquee({ items = [], speed = 12, reduceMotion }) {
  // If reduced motion, render static list
  if (reduceMotion) {
    return <div className="flex gap-3">{items}</div>;
  }

  // Render a duplicated list to create continuous scroll
  return (
    <div className="relative overflow-hidden w-full">
      <div
        aria-hidden
        className="flex gap-3 whitespace-nowrap"
        style={{
          display: "inline-flex",
          animation: `marquee ${speed}s linear infinite`,
        }}
      >
        <div className="inline-flex gap-3 pr-10">
          {items.map((it, idx) => (
            <div key={idx}>{it}</div>
          ))}
        </div>
        <div className="inline-flex gap-3 pl-6">
          {items.map((it, idx) => (
            <div key={`dup-${idx}`}>{it}</div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

/* -------------------------
   FAQItem (defined earlier too) - keep consistent
   ------------------------- */
function FAQItem({ q, a, idx, openIdx, setOpenIdx }) {
  const open = openIdx === idx;
  return (
    <div className="border-b border-white/6 py-4">
      <button
        aria-expanded={open}
        aria-controls={`faq-panel-${idx}`}
        onClick={() => setOpenIdx(open ? null : idx)}
        className="w-full text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-white/10 rounded px-2 py-1"
      >
        <span className="font-medium">{q}</span>
        <span className="text-white/70" aria-hidden>{open ? "−" : "+"}</span>
      </button>
      {open && <div id={`faq-panel-${idx}`} role="region" className="mt-3 text-white/80 text-sm leading-relaxed">{a}</div>}
    </div>
  );
}

/* -------------------------
   Contact form & modal (unchanged behavior, frontend-only) with small tweaks
   ------------------------- */
function ContactForm({ onClose, showToast }) {
  const [form, setForm] = useState({ name: "", email: "", org: "", seats: "", message: "", hp: "" });
  const [loading, setLoading] = useState(false);
  const [resultMsg, setResultMsg] = useState(null);
  const canSubmit = form.name.trim() && /\S+@\S+\.\S+/.test(form.email) && form.message.trim();

  function readSubmissions() {
    try {
      const raw = localStorage.getItem("evolvy_submissions");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
  function writeSubmission(sub) {
    const arr = readSubmissions();
    arr.unshift(sub);
    localStorage.setItem("evolvy_submissions", JSON.stringify(arr.slice(0, 200)));
  }

  const submit = (e) => {
    e?.preventDefault();
    if (!canSubmit) {
      setResultMsg("Please provide name, a valid email and a message.");
      return;
    }
    if (form.hp) {
      setResultMsg("Spam detected (honeypot).");
      return;
    }
    setLoading(true);
    setResultMsg(null);
    try {
      const sub = { id: Date.now(), ...form, ts: new Date().toISOString() };
      writeSubmission(sub);
      setResultMsg("Saved locally. We'll contact you if you provided an email.");
      showToast?.("Contact saved locally");
      setForm({ name: "", email: "", org: "", seats: "", message: "", hp: "" });
      setTimeout(() => onClose && onClose(), 900);
    } catch (err) {
      setResultMsg("Failed to save locally.");
      showToast?.("Failed to save");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-4 space-y-3">
      <input aria-hidden value={form.hp} onChange={(e) => setForm((s) => ({ ...s, hp: e.target.value }))} style={{ display: "none" }} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <input value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} placeholder="Your name" className="bg-white/3 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-white/10" required />
        <input value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} placeholder="Email" className="bg-white/3 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-white/10" required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <input value={form.org} onChange={(e) => setForm((s) => ({ ...s, org: e.target.value }))} placeholder="Organization / College (optional)" className="bg-white/3 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-white/10" />
        <input value={form.seats} onChange={(e) => setForm((s) => ({ ...s, seats: e.target.value }))} placeholder="Pilot seats needed (optional)" className="bg-white/3 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-white/10" />
      </div>
      <textarea value={form.message} onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))} placeholder="Message" rows={4} className="bg-white/3 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-white/10" required />
      <div className="flex items-center gap-3">
        <PrimaryBtn type="submit" disabled={!canSubmit || loading}>{loading ? "Saving..." : "Send message"}</PrimaryBtn>
        <GhostBtn onClick={() => { setForm({ name: "", email: "", org: "", seats: "", message: "", hp: "" }); setResultMsg(null); }}>Reset</GhostBtn>
        {resultMsg && <div className="text-sm text-white/80 ml-2">{resultMsg}</div>}
      </div>
    </form>
  );
}

function ContactModal({ onClose, showToast }) {
  const modalRef = useRef(null);
  const firstFocusRef = useRef(null);
  const previousActive = useRef(null);

  useEffect(() => {
    previousActive.current = document.activeElement;
    setTimeout(() => firstFocusRef.current?.focus(), 0);
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const focusable = modalRef.current?.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])');
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); previousActive.current?.focus?.(); };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div onClick={onClose} className="absolute inset-0 bg-black/60" />
      <motion.div ref={modalRef} initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} role="dialog" aria-modal="true" className="relative bg-black/95 border border-white/6 rounded-2xl p-6 max-w-lg mx-4 w-full">
        <h3 id="contact-title" className="text-lg font-semibold">Contact Evolvy</h3>
        <p className="text-sm text-white/80 mt-2">We're launching our first campus pilot — tell us about your college and we'll reach out.</p>

        <ContactForm onClose={onClose} showToast={showToast} />

        <div className="mt-4 flex gap-3">
          <button ref={firstFocusRef} onClick={() => { navigator.clipboard?.writeText("support@evolvy.in"); showToast?.("support@evolvy.in copied"); }} className="px-4 py-2 rounded-md bg-white text-black">Copy email</button>
          <button onClick={() => { window.location = "mailto:support@evolvy.in"; showToast?.("Opening mail app"); }} className="px-4 py-2 rounded-md border border-white/6">Open mail app</button>
          <button onClick={onClose} className="ml-auto px-4 py-2 rounded-md border border-white/6">Close</button>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------
   Saved Submissions Viewer
   ------------------------- */
function SavedSubmissions({ onClose }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("evolvy_submissions");
      setItems(raw ? JSON.parse(raw) : []);
    } catch {
      setItems([]);
    }
  }, []);

  function clearAll() {
    localStorage.removeItem("evolvy_submissions");
    setItems([]);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative bg-black/95 border border-white/6 rounded-2xl p-6 max-w-2xl mx-4 w-full">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Saved submissions</h3>
          <div className="text-sm text-white/60">{items.length} saved</div>
        </div>

        <div className="mt-4 max-h-96 overflow-auto">
          {items.length === 0 && <div className="text-sm text-white/70">No saved submissions yet.</div>}
          {items.map((s) => (
            <div key={s.id} className="border-b border-white/6 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{s.name} <span className="text-xs text-white/60">• {s.email}</span></div>
                  <div className="text-xs text-white/70 mt-1">{s.message}</div>
                  <div className="text-xs text-white/60 mt-1">{new Date(s.ts).toLocaleString()}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="px-2 py-1 rounded bg-white/6 text-xs" onClick={() => { navigator.clipboard.writeText(JSON.stringify(s)); alert("Copied"); }}>Copy</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-3">
          <PrimaryBtn onClick={clearAll}>Clear all</PrimaryBtn>
          <GhostBtn onClick={onClose}>Close</GhostBtn>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------
   Resume Templates preview (mock)
   ------------------------- */
function TemplatesModal({ onClose }) {
  const templates = new Array(6).fill(0).map((_, i) => ({ id: i, name: `Template ${i + 1}`, desc: "Clean resume layout." }));
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div onClick={onClose} className="absolute inset-0 bg-black/60" />
      <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-black/95 border border-white/6 rounded-2xl p-6 max-w-3xl mx-4 w-full">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Resume templates (preview)</h3>
          <div className="text-sm text-white/60">Mock thumbnails</div>
        </div>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
          {templates.map((t) => (
            <div key={t.id} className="bg-white/4 rounded p-3">
              <div className="h-28 bg-black/80 rounded mb-2 flex items-center justify-center text-white/70">Thumbnail</div>
              <div className="font-medium text-sm">{t.name}</div>
              <div className="text-xs text-white/70 mt-1">{t.desc}</div>
              <div className="mt-2 flex gap-2">
                <button className="text-xs px-2 py-1 rounded bg-white/6">Preview</button>
                <button className="text-xs px-2 py-1 rounded bg-white/6">Choose</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-3">
          <GhostBtn onClick={onClose}>Close</GhostBtn>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------
   Toast
   ------------------------- */
function Toast({ msg, onClose }) {
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => onClose?.(), 2600);
    return () => clearTimeout(t);
  }, [msg, onClose]);
  if (!msg) return null;
  return (
    <div className="fixed right-6 bottom-6 z-50">
      <div className="bg-black/95 rounded-md p-3 border border-white/6 text-sm shadow">{msg}</div>
    </div>
  );
}

/* -------------------------
   Main Home component
   ------------------------- */
export default function Home() {
  const [faqOpen, setFaqOpen] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState(() => { try { return localStorage.getItem("evolvy_cookie") === "1"; } catch { return false; } });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [btnTheme, setBtnTheme] = useState(() => localStorage.getItem("evolvy_btn_theme") || "white");
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const reduceMotion = useReducedMotion();

  // New UI states:
  const [view, setView] = useState("grid"); // "grid" | "list"
  const [activeCategory, setActiveCategory] = useState("all");

  const [faqQuery, setFaqQuery] = useState("");
  const [featureQuery, setFeatureQuery] = useState("");

  const [showSaved, setShowSaved] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // Helper to show toast
  function showToast(msg) {
    setToastMsg(msg);
  }

  // Features include category tags for filtering
  const features = [
    { title: "Resume Creator — 100+ Templates", desc: "Curated templates optimized for placements.", emoji: "📝", tags: ["core", "writer"] },
    { title: "AI Resume Analyzer", desc: "Upload a resume — AI highlights strengths & gaps.", emoji: "🔍", tags: ["core", "ai"] },
    { title: "Project Generator", desc: "Auto-create README and project outlines.", emoji: "🧩", tags: ["productivity"] },
    { title: "Mock Interviews", desc: "Practice with scoring and feedback.", emoji: "🎙️", tags: ["practice"] },
    { title: "Playground", desc: "Coding & aptitude practice with hints.", emoji: "💻", tags: ["practice", "coder"] },
    { title: "English Help", desc: "Grammar correction and speaking prompts.", emoji: "🗣️", tags: ["communication"] },

    // additional features (UI-focused)
    { title: "Interview Scheduler", desc: "Pick slots and book mock interviews.", emoji: "📅", tags: ["campus", "scheduling"] },
    { title: "Video Pitch Builder", desc: "Record a 60s pitch; trim & attach to applications.", emoji: "🎥", tags: ["communication", "media"] },
    { title: "Company Insights", desc: "Short briefs about companies & roles.", emoji: "🏢", tags: ["research"] },
    { title: "Campus Connect", desc: "Peer groups and mentors inside your college.", emoji: "🤝", tags: ["social"] },
    { title: "Skill Badges", desc: "Earn micro-certificates for modules.", emoji: "🏅", tags: ["gamification"] },
    { title: "Scholarship Alerts", desc: "Timely alerts for internships and scholarships.", emoji: "🔔", tags: ["alerts"] },
  ];

  // categories for chips derived from tags
  const allCategories = Array.from(new Set(features.flatMap((f) => f.tags))).slice(0, 8);

  const faqs = [
    { q: "Who is Evolvy for?", a: "Students preparing for placements and interviews — especially early-stage pilot campuses." },
    { q: "Do I need to pay now?", a: "We're offering early-access pilot plans — contact us for pilot pricing and seats." },
    { q: "Is my data private?", a: "Uploads are stored locally for the demo; we will communicate our privacy approach as we onboard campuses." },
  ];

  const marqueeItems = ["Resume Builder", "Video Pitch", "Mock Interviews", "Playground", "Campus Connect", "Skill Badges", "Scholarship Alerts"].map((m) => (
    <span key={m} className="px-3 py-1 rounded-full bg-white/6 text-sm">{m}</span>
  ));

  // theme persist
  useEffect(() => localStorage.setItem("evolvy_btn_theme", btnTheme), [btnTheme]);

  // scroll progress
  useEffect(() => {
    function onScroll() {
      const scrolled = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrolled / docHeight) * 100)) : 0;
      setProgress(pct);
      setShowTop(scrolled > 300);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard shortcuts (m -> contact modal, s -> saved submissions, t -> templates)
  useEffect(() => {
    function onKey(e) {
      if (e.key === "m") { setModalOpen((s) => !s); showToast("Toggled contact modal (m)"); }
      if (e.key === "s") { setShowSaved((s) => !s); showToast("Toggled saved submissions (s)"); }
      if (e.key === "t") { setShowTemplates((s) => !s); showToast("Toggled templates preview (t)"); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function acceptCookies() {
    try { localStorage.setItem("evolvy_cookie", "1"); } catch {}
    setCookieConsent(true);
  }

  const filteredFaqs = faqs.filter((f) => f.q.toLowerCase().includes(faqQuery.toLowerCase()) || f.a.toLowerCase().includes(faqQuery.toLowerCase()));

  const filteredFeatures = features
    .filter((f) => (activeCategory === "all" ? true : f.tags.includes(activeCategory)))
    .filter((f) => f.title.toLowerCase().includes(featureQuery.toLowerCase()) || f.desc.toLowerCase().includes(featureQuery.toLowerCase()));

  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // small helper to open contact and show toast
  function openContact() {
    setModalOpen(true);
    showToast("Opened contact modal");
  }

  return (
    <ButtonThemeContext.Provider value={btnTheme}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:block p-2 bg-white text-black z-50 fixed top-2 left-2 rounded">Skip to content</a>

      <div className="fixed top-0 left-0 right-0 h-1 z-50">
        <div style={{ width: `${progress}%` }} className="h-1 bg-gradient-to-r from-emerald-400 to-teal-300" />
      </div>

      <div className={`min-h-screen bg-black text-white antialiased relative overflow-x-hidden ${highContrast ? "filter contrast-125" : ""}`}>
        {/* decorative blobs */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <motion.div animate={reduceMotion ? undefined : { x: [0, -80, 0], y: [0, -40, 0] }} transition={reduceMotion ? undefined : { duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -left-32 -top-28 w-96 h-96 rounded-full bg-gradient-to-tr from-indigo-700/30 to-violet-700/30 blur-3xl" />
          <motion.div animate={reduceMotion ? undefined : { x: [0, 60, 0], y: [0, 30, 0] }} transition={reduceMotion ? undefined : { duration: 22, repeat: Infinity, ease: "linear" }} className="absolute -right-24 -bottom-40 w-72 h-72 rounded-full bg-gradient-to-tr from-cyan-700/25 to-sky-700/20 blur-3xl" />
        </div>

        {/* Header */}
        <header className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between sticky top-0 bg-black/60 backdrop-blur-sm z-40">
          <Logo />
          <nav className="hidden md:flex gap-6 items-center text-white/80">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
            <button onClick={openContact} className="px-4 py-2 rounded-md bg-white text-black">Contact</button>

            <div className="flex items-center gap-2 ml-3">
              <span className="text-xs text-white/70">Btn theme</span>
              <select aria-label="Button theme" value={btnTheme} onChange={(e) => setBtnTheme(e.target.value)} className="bg-black/70 border border-white/6 text-white rounded px-2 py-1">
                <option value="white">White</option>
                <option value="accent">Green</option>
                <option value="neon">Neon</option>
              </select>
            </div>

            <div className="flex items-center gap-2 ml-3">
              <button onClick={() => { setHighContrast((s) => !s); showToast("Toggled high contrast"); }} className="px-3 py-2 rounded-md border border-white/6 text-xs">Contrast</button>
              <button onClick={() => { setShowSaved(true); showToast("Opened saved submissions"); }} className="px-3 py-2 rounded-md border border-white/6 text-xs">Saved</button>
              <button onClick={() => { setShowTemplates(true); showToast("Opened templates"); }} className="px-3 py-2 rounded-md border border-white/6 text-xs">Templates</button>
            </div>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <button aria-label="Open menu" onClick={() => setMobileMenuOpen(true)} className="px-3 py-2 border border-white/6 rounded-md">☰</button>
          </div>
        </header>

        {/* Mobile off-canvas */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50">
            <div onClick={() => setMobileMenuOpen(false)} className="absolute inset-0 bg-black/60" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} className="absolute right-0 top-0 h-full w-80 bg-black/95 p-6 border-l border-white/6">
              <div className="flex items-center justify-between">
                <Logo />
                <button onClick={() => setMobileMenuOpen(false)} className="px-2 py-1">✕</button>
              </div>
              <nav className="mt-6 flex flex-col gap-4">
                <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-2">Features</a>
                <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-2">Pricing</a>
                <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-2">FAQ</a>
                <button onClick={() => { setModalOpen(true); setMobileMenuOpen(false); }} className="mt-4 px-4 py-2 rounded bg-white text-black">Contact</button>
                <div className="mt-4">
                  <label className="text-xs text-white/70">Btn theme</label>
                  <select aria-label="Button theme mobile" value={btnTheme} onChange={(e) => setBtnTheme(e.target.value)} className="mt-1 bg-black/70 border border-white/6 text-white rounded px-2 py-1 w-full">
                    <option value="white">White</option>
                    <option value="accent">Green</option>
                    <option value="neon">Neon</option>
                  </select>
                </div>
              </nav>
            </motion.div>
          </div>
        )}

        <main id="main-content" className="max-w-7xl mx-auto px-6 py-8">
          {/* Hero */}
          <section className="grid md:grid-cols-2 gap-12 items-center py-8">
            <div>
              <motion.h1 initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                Evolvy.in — Campus-ready tools for students
              </motion.h1>
              <motion.p initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 }} className="mt-4 text-white/80 max-w-xl">
                We're a student-first startup launching our <strong>first college pilot</strong>. Join early access to try AI resume tools, mock interviews, and campus programs.
              </motion.p>

              <div className="mt-6 flex gap-4 flex-wrap items-center">
                <PrimaryBtn onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>Explore tools</PrimaryBtn>
                <GhostBtn onClick={() => setModalOpen(true)}>Join pilot / Contact</GhostBtn>
                <div className="ml-4"><AnimatedCounter target={18} label="Pilot seats left" /></div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 max-w-sm">
                <div className="text-sm"><div className="text-2xl font-bold">Early</div><div className="text-white/70">Access & onboarding</div></div>
                <div className="text-sm"><div className="text-2xl font-bold">Free demo</div><div className="text-white/70">Intro pilot seats</div></div>
              </div>

              <div className="mt-6 text-sm text-white/70 max-w-xl">
                <strong>About us:</strong>
                <p className="mt-2">We build practical tools to help students prepare, practice, and present themselves confidently for placements and internships.</p>
              </div>

              <div className="mt-6">
                <div className="max-w-xl">
                  <Marquee items={marqueeItems} speed={18} reduceMotion={reduceMotion} />
                </div>
              </div>
            </div>

            <div>
              <div className="p-6 rounded-3xl border border-white/6 bg-white/2">
                <div className="bg-black p-6 rounded-xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-white/4">
                      <div className="text-xs text-white/80">Featured</div>
                      <div className="text-sm font-semibold mt-2">AI Resume Analyzer</div>
                      <div className="text-xs text-white/70 mt-2">Try the simulated demo below.</div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/4">
                      <div className="text-xs text-white/80">New</div>
                      <div className="text-sm font-semibold mt-2">Video Pitch</div>
                      <div className="text-xs text-white/70 mt-2">Upload or preview a short pitch.</div>
                    </div>
                    <div className="col-span-1 md:col-span-2 mt-2 p-4 rounded-lg bg-white/3">
                      <div className="text-sm font-semibold">Quick start</div>
                      <div className="text-xs text-white/70 mt-2">Playground • Video Pitch • Schedule • Campus Connect</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Walkthrough reduceMotion={reduceMotion} />
              </div>
            </div>
          </section>

          {/* Trusted strip */}
          <TrustedStrip />

          {/* Features with view toggle + filter chips */}
          <section id="features" className="py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <h2 className="text-2xl font-bold">What we offer</h2>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="flex items-center gap-3">
                  <ViewToggle view={view} setView={setView} />
                  <div className="hidden sm:block">|</div>
                  <FilterChips categories={allCategories} active={activeCategory} setActive={setActiveCategory} />
                </div>

                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                  <input placeholder="Search features..." value={featureQuery} onChange={(e) => setFeatureQuery(e.target.value)} className="bg-white/3 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-white/10" />
                </div>
              </div>
            </div>

            {view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredFeatures.map((f, i) => (
                  <FeatureCard key={i} title={f.title} desc={f.desc} emoji={f.emoji} tags={f.tags} view={view} reduceMotion={reduceMotion} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredFeatures.map((f, i) => (
                  <FeatureCard key={i} title={f.title} desc={f.desc} emoji={f.emoji} tags={f.tags} view={view} reduceMotion={reduceMotion} />
                ))}
              </div>
            )}
          </section>

          {/* Interactive demos row: Playground + VideoPitch mock */}
          <section className="py-6 grid md:grid-cols-2 gap-6">
            <Playground />
            <VideoPitchMock showToast={showToast} />
          </section>

          {/* Pilot pricing */}
          <section id="pricing" className="py-8">
            <h2 className="text-2xl font-bold mb-6">Pilot pricing & plans</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/3 p-6 rounded-2xl">
                <div className="text-sm font-semibold">Early Access</div>
                <div className="text-white/70 text-xs mt-2">Join the first pilot — limited seats.</div>
                <ul className="mt-3 text-sm space-y-2">
                  <li>● Free demo & trial</li>
                  <li>● Playground & analyzer</li>
                </ul>
                <div className="mt-4"><PrimaryBtn onClick={() => setModalOpen(true)}>Join early</PrimaryBtn></div>
              </div>

              <div className="bg-white/3 p-6 rounded-2xl border-2 border-emerald-500">
                <div className="text-sm font-semibold">Campus Pilot</div>
                <div className="text-white/70 text-xs mt-2">Pilot program for your college (introductory pricing).</div>
                <ul className="mt-3 text-sm space-y-2">
                  <li>● Onboarding & campus setup</li>
                  <li>● Peer mentoring & scheduling</li>
                </ul>
                <div className="mt-4"><PrimaryBtn onClick={() => setModalOpen(true)}>Request pilot</PrimaryBtn></div>
              </div>

              <div className="bg-white/3 p-6 rounded-2xl">
                <div className="text-sm font-semibold">Enterprise (future)</div>
                <div className="text-white/70 text-xs mt-2">Custom campus deployments — contact for details.</div>
                <div className="mt-4"><PrimaryBtn onClick={() => setModalOpen(true)}>Contact us</PrimaryBtn></div>
              </div>
            </div>
          </section>

          {/* Resources & FAQ */}
          <section className="py-8">
            <h2 className="text-2xl font-bold mb-4">Resources & quick guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/4 p-4 rounded-2xl">
                <div className="font-semibold">How to build a portfolio</div>
                <div className="text-sm text-white/80 mt-2">Simple steps and templates for project pages.</div>
                <a className="mt-3 inline-block text-sm underline" href="#">Read →</a>
              </div>
              <div className="bg-white/4 p-4 rounded-2xl">
                <div className="font-semibold">Mock interview tips</div>
                <div className="text-sm text-white/80 mt-2">Common questions and scoring guidance.</div>
                <a className="mt-3 inline-block text-sm underline" href="#">Read →</a>
              </div>
              <div className="bg-white/4 p-4 rounded-2xl">
                <div className="font-semibold">Video pitch guide</div>
                <div className="text-sm text-white/80 mt-2">How to make a 60s pitch that stands out.</div>
                <a className="mt-3 inline-block text-sm underline" href="#">Read →</a>
              </div>
            </div>
          </section>

          <section id="faq" className="py-8">
            <div className="flex items-center justify-between mb-4 gap-4">
              <h2 className="text-2xl font-bold">Frequently asked questions</h2>
              <div className="flex gap-2">
                <input placeholder="Search FAQ..." value={faqQuery} onChange={(e) => setFaqQuery(e.target.value)} className="bg-white/3 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-white/10" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredFaqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} idx={i} openIdx={faqOpen} setOpenIdx={setFaqOpen} />)}
            </div>
          </section>

          {/* CTA */}
          <section className="my-8 p-6 rounded-2xl bg-gradient-to-r from-indigo-900/30 to-violet-900/20 border border-white/6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Be part of our first college pilot</h3>
              <p className="text-sm text-white/80 mt-1">Sign up for early access and help shape the tools your campus will use.</p>
            </div>
            <div className="flex gap-4">
              <PrimaryBtn onClick={() => setModalOpen(true)}>Join pilot</PrimaryBtn>
              <GhostBtn onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>Explore tools</GhostBtn>
            </div>
          </section>
        </main>

        <footer className="mt-10 border-t border-white/6 py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Logo />
              <div className="text-sm text-white/70">© {new Date().getFullYear()} Evolvy.in — early pilot</div>
            </div>
            <div className="text-sm text-white/70">Questions? <a className="underline" href="mailto:support@evolvy.in">support@evolvy.in</a></div>
          </div>
        </footer>

        {/* Floating CTA */}
        <div className="fixed right-4 bottom-6 z-50 flex flex-col items-end gap-2">
          <PrimaryBtn onClick={() => setModalOpen(true)} className="text-sm">Get a quote / Join pilot</PrimaryBtn>
          {showTop && <button onClick={() => toTop()} className="mt-2 px-3 py-2 rounded bg-white/8 text-sm">Top ↑</button>}
        </div>

        {/* Cookie consent */}
        {!cookieConsent && (
          <div className="fixed left-4 bottom-6 z-50 bg-black/95 border border-white/6 p-4 rounded-md max-w-sm">
            <div className="text-sm text-white/80">We use cookies to improve the experience. By continuing you agree to our cookie policy.</div>
            <div className="mt-3 flex gap-2">
              <PrimaryBtn onClick={acceptCookies} className="text-sm">Accept</PrimaryBtn>
              <GhostBtn onClick={() => setCookieConsent(true)}>Dismiss</GhostBtn>
            </div>
          </div>
        )}

        {/* Modal */}
        {modalOpen && <ContactModal onClose={() => setModalOpen(false)} showToast={showToast} />}

        {/* Saved submissions */}
        {showSaved && <SavedSubmissions onClose={() => setShowSaved(false)} />}

        {/* Templates */}
        {showTemplates && <TemplatesModal onClose={() => setShowTemplates(false)} />}

        {/* Simple Chat widget (kept small) */}
        <div className="fixed right-4 bottom-20 z-50">
          <button onClick={() => showToast("This is a frontend demo chat (local-only).")} className="px-4 py-2 rounded bg-emerald-500 text-black">Open chat (demo)</button>
        </div>

        {/* Toast */}
        <Toast msg={toastMsg} onClose={() => setToastMsg(null)} />
      </div>
    </ButtonThemeContext.Provider>
  );
}
