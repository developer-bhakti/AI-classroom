import { useState, useEffect } from "react";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
  * { font-family: 'Outfit', sans-serif; box-sizing: border-box; }
  body { background: #050d1a; margin: 0; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes slideIn { from { opacity:0; transform:translateX(-10px); } to { opacity:1; transform:translateX(0); } }
  @keyframes gridPulse { 0%,100%{opacity:.03} 50%{opacity:.07} }
  @keyframes scanLine { from{transform:translateY(-100%)} to{transform:translateY(100vh)} }
  @keyframes orbPulse { 0%,100%{opacity:.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.06)} }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes ping2 { 0%{transform:scale(1);opacity:.8} 70%{transform:scale(2.2);opacity:0} 100%{transform:scale(1);opacity:0} }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes modalIn { from{opacity:0;transform:scale(.94) translateY(10px)} to{opacity:1;transform:scale(1) translateY(0)} }
  @keyframes overlayIn { from{opacity:0} to{opacity:1} }
  @keyframes progressFill { from{width:0%} to{width:100%} }
  @keyframes pulse2 { 0%,100%{opacity:1} 50%{opacity:.5} }
  @keyframes countUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

  .fade-up { animation: fadeUp .6s ease both; }
  .slide-in { animation: slideIn .4s ease both; }
  .scan { animation: scanLine 10s linear infinite; }
  .grid-bg { animation: gridPulse 5s ease-in-out infinite; }
  .spin-slow { animation: spin 10s linear infinite; }

  .stat-card { transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
  .stat-card:hover { transform: translateY(-5px); border-color: rgba(99,210,255,.35) !important; box-shadow: 0 20px 50px rgba(0,0,0,.5), 0 0 30px rgba(99,210,255,.07); }

  .nav-btn { transition: all .2s ease; width:100%; text-align:left; background:none; border:none; cursor:pointer; }
  .nav-btn:hover { background: rgba(99,210,255,.06) !important; }

  .activity-row { transition: background .2s; }
  .activity-row:hover { background: rgba(255,255,255,.03); }

  .filter-btn { transition: all .2s ease; cursor:pointer; border:none; }

  .action-btn {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    border: none;
    transition: transform .2s ease, box-shadow .2s ease;
  }
  .action-btn:hover { transform: translateY(-3px); }
  .action-btn:active { transform: translateY(0px) scale(.98); }
  .action-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,.12) 0%, transparent 60%);
    pointer-events: none;
  }

  .modal-overlay { animation: overlayIn .2s ease both; }
  .modal-box { animation: modalIn .25s ease both; }

  .progress-bar { animation: progressFill var(--dur) linear both; }
  .pulse-dot { animation: pulse2 1s ease-in-out infinite; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(99,210,255,.15); border-radius: 2px; }
`;

function AnimatedCount({ target, duration = 1500 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let s = 0; const step = target / (duration / 16);
    const t = setInterval(() => { s += step; if (s >= target) { setCount(target); clearInterval(t); } else setCount(Math.floor(s)); }, 16);
    return () => clearInterval(t);
  }, [target]);
  return <span>{count.toLocaleString()}</span>;
}

const navItems = [
  { icon: "▦", label: "Dashboard" },
  { icon: "📘", label: "Lessons" },
  { icon: "📄", label: "Worksheets" },
  { icon: "📝", label: "Quizzes" },
  { icon: "👥", label: "Students" },
  { icon: "📊", label: "Analytics" },
  { icon: "⚙", label: "Settings" },
];

const stats = [
  { label: "Total Lessons Generated", value: 1284, icon: "📘", change: "+12% this week", accent: "#0ea5e9", glow: "rgba(14,165,233,.2)", bar: 78 },
  { label: "Worksheets Created",       value: 847,  icon: "📄", change: "+8% this week",  accent: "#f59e0b", glow: "rgba(245,158,11,.2)", bar: 61 },
  { label: "Quizzes Generated",        value: 562,  icon: "📝", change: "+21% this week", accent: "#a855f7", glow: "rgba(168,85,247,.2)", bar: 45 },
];

const activities = [
  { icon:"📘", title:"Algebra Basics — Lesson Plan",       type:"Lesson",    time:"2 min ago",  color:"#0ea5e9", bg:"rgba(14,165,233,.1)" },
  { icon:"📝", title:"Photosynthesis Quiz — Grade 7",      type:"Quiz",      time:"18 min ago", color:"#a855f7", bg:"rgba(168,85,247,.1)" },
  { icon:"📄", title:"World War II Worksheet",             type:"Worksheet", time:"1 hr ago",   color:"#f59e0b", bg:"rgba(245,158,11,.1)" },
  { icon:"📘", title:"Introduction to Fractions",          type:"Lesson",    time:"3 hrs ago",  color:"#0ea5e9", bg:"rgba(14,165,233,.1)" },
  { icon:"📝", title:"Vocabulary Quiz — English Gr.5",     type:"Quiz",      time:"5 hrs ago",  color:"#a855f7", bg:"rgba(168,85,247,.1)" },
  { icon:"📄", title:"Solar System Worksheet",             type:"Worksheet", time:"Yesterday",  color:"#f59e0b", bg:"rgba(245,158,11,.1)" },
  { icon:"📘", title:"Chemical Reactions — Lesson",        type:"Lesson",    time:"Yesterday",  color:"#0ea5e9", bg:"rgba(14,165,233,.1)" },
  { icon:"📝", title:"History Quiz — Ancient Rome",        type:"Quiz",      time:"2 days ago", color:"#a855f7", bg:"rgba(168,85,247,.1)" },
];

const weekDays   = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const weekValues = [65, 82, 54, 91, 73, 88, 47];
const maxVal = Math.max(...weekValues);

// ── ACTION BUTTON CONFIG ─────────────────────────────────────────────────────
const actions = [
  {
    key: "lesson",
    label: "Generate Lesson",
    icon: "📘",
    gradient: "linear-gradient(135deg,#0ea5e9 0%,#0284c7 100%)",
    shadow: "rgba(14,165,233,.45)",
    border: "rgba(14,165,233,.4)",
    description: "AI-powered lesson plans",
    fields: [
      { id:"subject",  label:"Subject",       placeholder:"e.g. Mathematics, Biology…", type:"text" },
      { id:"grade",    label:"Grade Level",   placeholder:"e.g. Grade 7, High School…", type:"text" },
      { id:"topic",    label:"Topic",         placeholder:"e.g. Quadratic Equations…",  type:"text" },
      { id:"duration", label:"Duration (min)",placeholder:"e.g. 45",                    type:"number" },
    ],
    accent: "#0ea5e9",
  },
  {
    key: "worksheet",
    label: "Create Worksheet",
    icon: "📄",
    gradient: "linear-gradient(135deg,#f59e0b 0%,#d97706 100%)",
    shadow: "rgba(245,158,11,.45)",
    border: "rgba(245,158,11,.4)",
    description: "Printable practice sheets",
    fields: [
      { id:"subject",    label:"Subject",         placeholder:"e.g. English, Science…",    type:"text" },
      { id:"grade",      label:"Grade Level",     placeholder:"e.g. Grade 5…",             type:"text" },
      { id:"topic",      label:"Topic / Chapter", placeholder:"e.g. Fractions…",           type:"text" },
      { id:"questions",  label:"No. of Questions",placeholder:"e.g. 10",                   type:"number" },
    ],
    accent: "#f59e0b",
  },
  {
    key: "quiz",
    label: "Create Quiz",
    icon: "📝",
    gradient: "linear-gradient(135deg,#a855f7 0%,#7c3aed 100%)",
    shadow: "rgba(168,85,247,.45)",
    border: "rgba(168,85,247,.4)",
    description: "Auto-graded assessments",
    fields: [
      { id:"subject",   label:"Subject",          placeholder:"e.g. History, Physics…",   type:"text" },
      { id:"grade",     label:"Grade Level",      placeholder:"e.g. Grade 9…",            type:"text" },
      { id:"topic",     label:"Topic",            placeholder:"e.g. World War II…",       type:"text" },
      { id:"questions", label:"No. of Questions", placeholder:"e.g. 15",                  type:"number" },
    ],
    accent: "#a855f7",
  },
];

// ── MODAL ────────────────────────────────────────────────────────────────────
function ActionModal({ action, onClose }) {
  const [form, setForm] = useState({});
  const [step, setStep] = useState("form"); // form | generating | done
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    setStep("generating");
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 18 + 4;
      if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => setStep("done"), 300); }
      setProgress(Math.min(p, 100));
    }, 200);
  };

  return (
    <div
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(2,7,18,.85)", backdropFilter: "blur(8px)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-box rounded-2xl w-full max-w-md overflow-hidden" style={{
        background: "rgba(8,20,42,.97)",
        border: `1px solid ${action.border}`,
        boxShadow: `0 40px 80px rgba(0,0,0,.7), 0 0 60px ${action.shadow.replace('.45','.12')}`,
      }}>
        {/* Modal header */}
        <div className="flex items-center gap-4 px-6 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,.06)", background: `linear-gradient(135deg,${action.shadow.replace('.45','.12')},transparent)` }}>
          <div className="flex items-center justify-center rounded-xl text-2xl flex-shrink-0" style={{
            width: 48, height: 48,
            background: action.gradient,
            boxShadow: `0 8px 24px ${action.shadow}`,
          }}>{action.icon}</div>
          <div className="flex-1">
            <div className="font-bold text-base" style={{ color: "#e8f4ff" }}>{action.label}</div>
            <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,.35)" }}>{action.description}</div>
          </div>
          <button onClick={onClose} className="flex items-center justify-center rounded-lg text-lg" style={{
            width: 32, height: 32, background: "rgba(255,255,255,.06)",
            color: "rgba(255,255,255,.4)", border: "none", cursor: "pointer",
            transition: "all .2s",
          }}>✕</button>
        </div>

        <div className="px-6 py-5">
          {step === "form" && (
            <div className="space-y-4">
              {action.fields.map(f => (
                <div key={f.id}>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-widest" style={{ color: action.accent, fontFamily: "'Space Mono',monospace", opacity: .8 }}>{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.id] || ""}
                    onChange={e => setForm(p => ({ ...p, [f.id]: e.target.value }))}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                    style={{
                      background: "rgba(255,255,255,.04)",
                      border: `1px solid rgba(255,255,255,.09)`,
                      color: "#e8f4ff",
                      fontFamily: "'Outfit',sans-serif",
                      transition: "border-color .2s, box-shadow .2s",
                    }}
                    onFocus={e => { e.target.style.borderColor = action.accent; e.target.style.boxShadow = `0 0 0 3px ${action.shadow.replace('.45','.15')}`; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,.09)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
              ))}
              <button
                className="action-btn w-full rounded-xl py-3.5 font-bold text-sm text-white mt-2 uppercase tracking-widest"
                style={{ background: action.gradient, boxShadow: `0 8px 28px ${action.shadow}`, letterSpacing: 2 }}
                onClick={handleGenerate}
              >
                ✦ Generate Now
              </button>
            </div>
          )}

          {step === "generating" && (
            <div className="py-6 text-center space-y-6">
              <div className="relative flex items-center justify-center" style={{ height: 80 }}>
                <div className="rounded-full text-4xl" style={{ animation: "spin 1.5s linear infinite", fontSize: 40 }}>⚙</div>
                <div className="absolute inset-0 rounded-full" style={{
                  background: `radial-gradient(circle,${action.shadow.replace('.45','.3')} 0%,transparent 70%)`,
                  animation: "orbPulse 1.5s ease-in-out infinite",
                }} />
              </div>
              <div>
                <div className="font-semibold mb-1" style={{ color: "#e8f4ff" }}>AI is generating…</div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,.35)" }}>Crafting your {action.label.toLowerCase().replace("generate ","").replace("create ","")} with intelligence</div>
              </div>
              <div>
                <div className="rounded-full overflow-hidden mb-2" style={{ height: 6, background: "rgba(255,255,255,.07)" }}>
                  <div className="rounded-full h-full" style={{
                    width: `${progress}%`,
                    background: action.gradient,
                    boxShadow: `0 0 12px ${action.accent}`,
                    transition: "width .25s ease",
                  }} />
                </div>
                <div className="text-xs" style={{ color: action.accent, fontFamily: "'Space Mono',monospace" }}>{Math.round(progress)}%</div>
              </div>
            </div>
          )}

          {step === "done" && (
            <div className="py-6 text-center space-y-4">
              <div className="flex items-center justify-center rounded-full mx-auto text-3xl" style={{
                width: 72, height: 72,
                background: `linear-gradient(135deg,${action.shadow.replace('.45','.25')},transparent)`,
                border: `1px solid ${action.border}`,
                boxShadow: `0 0 32px ${action.shadow}`,
              }}>✓</div>
              <div>
                <div className="font-bold text-base mb-1" style={{ color: "#e8f4ff" }}>Successfully Created!</div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,.35)" }}>Your {action.label.toLowerCase().replace("generate ","").replace("create ","")} is ready to use</div>
              </div>
              <div className="rounded-xl p-4 text-left" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)" }}>
                {Object.entries(form).filter(([,v]) => v).map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs py-1" style={{ color: "rgba(255,255,255,.5)" }}>
                    <span className="capitalize" style={{ color: "rgba(255,255,255,.3)" }}>{k}</span>
                    <span style={{ color: "#e8f4ff" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="flex-1 rounded-xl py-3 text-sm font-semibold" style={{ background: "rgba(255,255,255,.06)", color: "#e8f4ff", border: "1px solid rgba(255,255,255,.1)", cursor: "pointer" }} onClick={onClose}>Close</button>
                <button className="action-btn flex-1 rounded-xl py-3 text-sm font-bold text-white" style={{ background: action.gradient, boxShadow: `0 6px 20px ${action.shadow}` }}>📥 Download</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── DASHBOARD ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [activeNav, setActiveNav]     = useState("Dashboard");
  const [filter, setFilter]           = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeModal, setActiveModal] = useState(null);

  const filtered  = filter === "All" ? activities : activities.filter(a => a.type === filter);
  const modalData = actions.find(a => a.key === activeModal);

  return (
    <>
      <style>{globalStyles}</style>

      {modalData && <ActionModal action={modalData} onClose={() => setActiveModal(null)} />}

      <div className="flex min-h-screen relative overflow-hidden" style={{ background: "#050d1a" }}>

        {/* Grid bg */}
        <div className="fixed inset-0 pointer-events-none grid-bg" style={{
          backgroundImage: `linear-gradient(rgba(99,210,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(99,210,255,.04) 1px,transparent 1px)`,
          backgroundSize: "48px 48px",
        }} />
        {/* Scan line */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute left-0 right-0 scan" style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(99,210,255,.12),transparent)" }} />
        </div>
        {/* Orbs */}
        <div className="fixed pointer-events-none" style={{ top:0, left:220, width:600, height:600, background:"radial-gradient(circle,rgba(14,165,233,.09) 0%,transparent 65%)", animation:"orbPulse 8s ease-in-out infinite" }} />
        <div className="fixed pointer-events-none" style={{ bottom:-100, right:0, width:500, height:500, background:"radial-gradient(circle,rgba(168,85,247,.08) 0%,transparent 65%)", animation:"orbPulse 11s ease-in-out infinite 3s" }} />

        {/* ── SIDEBAR ── */}
        <aside className="relative z-20 flex flex-col flex-shrink-0" style={{
          width: sidebarOpen ? 220 : 68,
          background: "rgba(5,13,26,.97)",
          borderRight: "1px solid rgba(99,210,255,.08)",
          transition: "width .3s ease",
          overflow: "hidden",
        }}>
          {/* Logo */}
          <div className="flex items-center gap-3 px-4 py-5" style={{ borderBottom: "1px solid rgba(99,210,255,.07)" }}>
            <div className="flex items-center justify-center rounded-xl flex-shrink-0" style={{
              width:36, height:36,
              background: "linear-gradient(135deg,rgba(14,165,233,.25),rgba(168,85,247,.25))",
              border: "1px solid rgba(99,210,255,.25)",
              boxShadow: "0 0 20px rgba(14,165,233,.2)",
            }}>
              <div className="spin-slow" style={{ fontSize:16 }}>✦</div>
            </div>
            {sidebarOpen && (
              <div>
                <div className="font-bold text-sm" style={{ color:"#e8f4ff", letterSpacing:".3px" }}>EduAI</div>
                <div style={{ color:"rgba(99,210,255,.4)", fontFamily:"'Space Mono',monospace", fontSize:9, letterSpacing:2 }}>CLASSROOM</div>
              </div>
            )}
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-1 p-3 flex-1 overflow-y-auto">
            {navItems.map(({ icon, label }) => (
              <button key={label} className="nav-btn flex items-center gap-3 rounded-xl px-3 py-2.5" style={{
                color: activeNav===label ? "#63d2ff" : "rgba(255,255,255,.35)",
                background: activeNav===label ? "rgba(14,165,233,.12)" : "transparent",
                border: activeNav===label ? "1px solid rgba(99,210,255,.15)" : "1px solid transparent",
                fontSize:13, fontWeight:500, whiteSpace:"nowrap",
              }} onClick={() => setActiveNav(label)}>
                <span style={{ fontSize:16, flexShrink:0 }}>{icon}</span>
                {sidebarOpen && <span>{label}</span>}
              </button>
            ))}
          </nav>

          {/* User */}
          <div className="p-3" style={{ borderTop:"1px solid rgba(99,210,255,.07)" }}>
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5" style={{ background:"rgba(255,255,255,.03)" }}>
              <div className="rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{ width:30, height:30, background:"linear-gradient(135deg,#0ea5e9,#a855f7)", color:"#fff" }}>JS</div>
              {sidebarOpen && (
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate" style={{ color:"#e8f4ff" }}>Jane Smith</div>
                  <div className="text-xs truncate" style={{ color:"rgba(255,255,255,.3)", fontSize:10 }}>Teacher · Grade 7</div>
                </div>
              )}
            </div>
          </div>

          {/* Collapse toggle */}
          <button className="absolute top-5 flex items-center justify-center rounded-full text-xs cursor-pointer" style={{
            right:-12, width:24, height:24,
            background:"#0a1628", border:"1px solid rgba(99,210,255,.2)",
            color:"rgba(99,210,255,.6)", zIndex:30, transition:"all .2s",
          }} onClick={() => setSidebarOpen(o => !o)}>
            {sidebarOpen ? "‹" : "›"}
          </button>
        </aside>

        {/* ── MAIN ── */}
        <main className="flex-1 flex flex-col overflow-auto" style={{ minWidth:0 }}>

          {/* Topbar */}
          <header className="flex items-center justify-between px-8 py-4 sticky top-0 z-10" style={{
            background:"rgba(5,13,26,.9)", backdropFilter:"blur(12px)",
            borderBottom:"1px solid rgba(99,210,255,.07)",
          }}>
            <div>
              <div className="font-bold text-xl" style={{ color:"#e8f4ff" }}>Dashboard</div>
              <div className="text-xs mt-0.5" style={{ color:"rgba(99,210,255,.45)", fontFamily:"'Space Mono',monospace", letterSpacing:1 }}>Thursday, March 12 · Spring Term</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center rounded-xl cursor-pointer" style={{
                width:36, height:36,
                background:"rgba(255,255,255,.04)", border:"1px solid rgba(99,210,255,.1)",
                color:"rgba(255,255,255,.4)", fontSize:16,
              }}>
                🔔
                <div className="absolute top-1.5 right-1.5 rounded-full" style={{ width:6, height:6, background:"#0ea5e9", boxShadow:"0 0 6px #0ea5e9" }} />
              </div>
            </div>
          </header>

          <div className="flex-1 p-8 space-y-8">

            {/* ── QUICK ACTION BUTTONS ── */}
            <section className="fade-up" style={{ animationDelay: ".05s" }}>
              <div className="text-xs font-semibold mb-4 uppercase tracking-widest" style={{ color:"rgba(99,210,255,.4)", fontFamily:"'Space Mono',monospace" }}>
                Quick Actions
              </div>
              <div className="grid gap-4" style={{ gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))" }}>
                {actions.map((a, i) => (
                  <button
                    key={a.key}
                    className="action-btn rounded-2xl p-5 text-left fade-up"
                    style={{
                      background: `linear-gradient(145deg,rgba(8,22,45,.9),rgba(5,13,26,.95))`,
                      border: `1px solid ${a.border.replace('.4','.18')}`,
                      boxShadow: `0 4px 24px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)`,
                      animationDelay: `${i * .08}s`,
                    }}
                    onClick={() => setActiveModal(a.key)}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,.5), 0 0 30px ${a.shadow.replace('.45','.2')}, inset 0 1px 0 rgba(255,255,255,.06)`; e.currentTarget.style.borderColor = a.border; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 4px 24px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)`; e.currentTarget.style.borderColor = a.border.replace('.4','.18'); }}
                  >
                    {/* Icon circle */}
                    <div className="flex items-center justify-center rounded-xl mb-4" style={{
                      width:48, height:48,
                      background: a.gradient,
                      boxShadow: `0 8px 20px ${a.shadow}`,
                      fontSize: 22,
                    }}>
                      {a.icon}
                    </div>

                    <div className="font-bold text-sm mb-1" style={{ color:"#e8f4ff" }}>{a.label}</div>
                    <div className="text-xs mb-4" style={{ color:"rgba(255,255,255,.3)" }}>{a.description}</div>

                    {/* CTA strip */}
                    <div className="flex items-center justify-between rounded-lg px-3 py-2" style={{
                      background: `${a.shadow.replace('.45','.12')}`,
                      border: `1px solid ${a.border.replace('.4','.2')}`,
                    }}>
                      <span className="text-xs font-semibold" style={{ color: a.accent }}>Start now</span>
                      <span style={{ color: a.accent, fontSize:14 }}>→</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* ── STAT CARDS ── */}
            <section>
              <div className="text-xs font-semibold mb-4 uppercase tracking-widest" style={{ color:"rgba(99,210,255,.4)", fontFamily:"'Space Mono',monospace" }}>Overview</div>
              <div className="grid grid-cols-1 gap-5" style={{ gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))" }}>
                {stats.map((s, i) => (
                  <div key={s.label} className="stat-card fade-up rounded-2xl p-6 relative overflow-hidden" style={{
                    background:"rgba(8,22,45,.85)", border:"1px solid rgba(99,210,255,.1)",
                    animationDelay:`${i*.1+.2}s`,
                  }}>
                    <div className="absolute rounded-full pointer-events-none" style={{ top:-20, right:-20, width:120, height:120, background:`radial-gradient(circle,${s.glow} 0%,transparent 70%)` }} />
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center justify-center rounded-xl" style={{ width:44, height:44, background:`${s.glow.replace('.2','.12')}`, border:`1px solid ${s.accent}30`, fontSize:20 }}>{s.icon}</div>
                      <div className="text-xs px-2 py-1 rounded-full font-medium" style={{ background:"rgba(34,197,94,.1)", color:"#22c55e", border:"1px solid rgba(34,197,94,.2)", fontFamily:"'Space Mono',monospace", fontSize:9, letterSpacing:1 }}>{s.change}</div>
                    </div>
                    <div className="font-bold mb-1" style={{ fontSize:36, color:"#e8f4ff", lineHeight:1 }}><AnimatedCount target={s.value} /></div>
                    <div className="text-sm mb-5" style={{ color:"rgba(255,255,255,.4)" }}>{s.label}</div>
                    <div className="rounded-full overflow-hidden" style={{ height:3, background:"rgba(255,255,255,.06)" }}>
                      <div className="rounded-full" style={{ height:"100%", width:`${s.bar}%`, background:`linear-gradient(90deg,${s.accent},${s.accent}99)`, boxShadow:`0 0 8px ${s.accent}` }} />
                    </div>
                    <div className="flex justify-between mt-1.5">
                      <span className="text-xs" style={{ color:"rgba(255,255,255,.2)", fontSize:10 }}>Progress</span>
                      <span className="text-xs" style={{ color:s.accent, fontSize:10, fontFamily:"'Space Mono',monospace" }}>{s.bar}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── BOTTOM GRID ── */}
            <div className="grid gap-6" style={{ gridTemplateColumns:"1fr 340px" }}>

              {/* Activity */}
              <div className="rounded-2xl fade-up" style={{ background:"rgba(8,22,45,.85)", border:"1px solid rgba(99,210,255,.1)", animationDelay:".4s", overflow:"hidden" }}>
                <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom:"1px solid rgba(99,210,255,.07)" }}>
                  <div>
                    <div className="font-semibold text-sm" style={{ color:"#e8f4ff" }}>Recent Activity</div>
                    <div className="text-xs mt-0.5" style={{ color:"rgba(255,255,255,.3)" }}>Your latest AI-generated content</div>
                  </div>
                  <div className="flex gap-1.5 p-1 rounded-xl" style={{ background:"rgba(255,255,255,.04)" }}>
                    {["All","Lesson","Quiz","Worksheet"].map(f => (
                      <button key={f} className="filter-btn rounded-lg px-3 py-1.5 text-xs font-medium" style={{
                        background: filter===f ? "rgba(14,165,233,.2)" : "transparent",
                        color: filter===f ? "#63d2ff" : "rgba(255,255,255,.3)",
                        border: filter===f ? "1px solid rgba(99,210,255,.2)" : "1px solid transparent",
                      }} onClick={() => setFilter(f)}>{f}</button>
                    ))}
                  </div>
                </div>
                <div className="overflow-y-auto p-3" style={{ maxHeight:400 }}>
                  {filtered.map((a, i) => (
                    <div key={i} className="activity-row flex items-center gap-4 px-3 py-3 rounded-xl slide-in" style={{ animationDelay:`${i*.06}s` }}>
                      <div className="flex items-center justify-center rounded-xl flex-shrink-0" style={{ width:38, height:38, background:a.bg, border:`1px solid ${a.color}30`, fontSize:16 }}>{a.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate" style={{ color:"#dbeafe" }}>{a.title}</div>
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background:a.bg, color:a.color, fontSize:10, fontWeight:600 }}>{a.type}</span>
                      </div>
                      <div className="text-xs flex-shrink-0" style={{ color:"rgba(255,255,255,.25)", fontFamily:"'Space Mono',monospace", fontSize:10 }}>{a.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly chart */}
              <div className="rounded-2xl fade-up p-6 flex flex-col" style={{ background:"rgba(8,22,45,.85)", border:"1px solid rgba(99,210,255,.1)", animationDelay:".5s" }}>
                <div className="mb-1 font-semibold text-sm" style={{ color:"#e8f4ff" }}>Weekly Output</div>
                <div className="text-xs mb-6" style={{ color:"rgba(255,255,255,.3)" }}>Content generated per day</div>
                <div className="flex items-end gap-2 flex-1" style={{ minHeight:160 }}>
                  {weekValues.map((v, i) => {
                    const h = Math.round((v/maxVal)*100);
                    const isToday = i===3;
                    return (
                      <div key={i} className="flex flex-col items-center gap-2 flex-1">
                        <div className="text-xs" style={{ color:isToday?"#63d2ff":"rgba(255,255,255,.25)", fontFamily:"'Space Mono',monospace", fontSize:9 }}>{v}</div>
                        <div className="w-full rounded-t-lg relative overflow-hidden" style={{
                          height:`${h*1.3}px`,
                          background:isToday?"linear-gradient(180deg,#0ea5e9,#3b82f6)":"rgba(99,210,255,.12)",
                          border:isToday?"1px solid rgba(14,165,233,.4)":"1px solid rgba(99,210,255,.08)",
                          boxShadow:isToday?"0 0 16px rgba(14,165,233,.3)":"none",
                        }}>
                          {isToday && <div className="absolute inset-0" style={{ background:"linear-gradient(180deg,rgba(255,255,255,.15) 0%,transparent 50%)" }} />}
                        </div>
                        <div className="text-xs" style={{ color:isToday?"#63d2ff":"rgba(255,255,255,.25)", fontSize:10, fontWeight:isToday?700:400 }}>{weekDays[i]}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6 rounded-xl p-3 flex items-center gap-3" style={{ background:"rgba(14,165,233,.07)", border:"1px solid rgba(14,165,233,.15)" }}>
                  <div className="relative flex-shrink-0">
                    <div className="rounded-full" style={{ width:8, height:8, background:"#22c55e", boxShadow:"0 0 6px #22c55e" }} />
                    <div className="absolute inset-0 rounded-full" style={{ background:"#22c55e", animation:"ping2 2s ease-in-out infinite" }} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold" style={{ color:"#63d2ff" }}>AI Engine Active</div>
                    <div className="text-xs" style={{ color:"rgba(255,255,255,.25)", fontSize:10 }}>Ready to generate content</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}