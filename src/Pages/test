import { useState } from "react";

const keyframes = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

  @keyframes fadeUp    { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideR    { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
  @keyframes floatOrb  { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-40px) scale(1.05)} 66%{transform:translate(-20px,20px) scale(.97)} }
  @keyframes gridPulse { 0%,100%{opacity:.03} 50%{opacity:.07} }
  @keyframes scanLine  { from{transform:translateY(-100%)} to{transform:translateY(100vh)} }
  @keyframes spinRing  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes nodeFloat { 0%,100%{transform:translateY(0);opacity:.6} 50%{transform:translateY(-8px);opacity:1} }
  @keyframes shimmerIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }

  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Outfit', sans-serif; }

  .anim-fade-up  { animation: fadeUp .55s ease both; }
  .anim-slide-r  { animation: slideR .45s ease both; }
  .anim-orb-1    { animation: floatOrb 12s ease-in-out infinite; }
  .anim-orb-2    { animation: floatOrb 15s ease-in-out infinite 4s; }
  .anim-grid     { animation: gridPulse 5s ease-in-out infinite; }
  .anim-scan     { animation: scanLine 9s linear infinite; }
  .anim-spin     { animation: spinRing .7s linear infinite; }
  .anim-shimmer  { animation: shimmerIn .35s ease both; }

  .n0{animation:nodeFloat 3s ease-in-out 0s infinite}
  .n1{animation:nodeFloat 3s ease-in-out .5s infinite}
  .n2{animation:nodeFloat 3s ease-in-out 1s infinite}
  .n3{animation:nodeFloat 3s ease-in-out 1.5s infinite}
  .n4{animation:nodeFloat 3s ease-in-out .8s infinite}
  .n5{animation:nodeFloat 3s ease-in-out 1.2s infinite}
  .n6{animation:nodeFloat 3s ease-in-out .3s infinite}

  .grid-bg {
    background-image:
      linear-gradient(rgba(99,210,255,.04) 1px,transparent 1px),
      linear-gradient(90deg,rgba(99,210,255,.04) 1px,transparent 1px);
    background-size: 48px 48px;
  }

  .field-input {
    width: 100%;
    padding: 13px 16px;
    background: rgba(255,255,255,.04);
    border: 1px solid rgba(99,210,255,.15);
    border-radius: 10px;
    color: #e8f4ff;
    font-size: 14px;
    font-family: 'Outfit', sans-serif;
    outline: none;
    transition: all .3s ease;
  }
  .field-input:focus {
    background: rgba(99,210,255,.07);
    border-color: rgba(99,210,255,.5);
    box-shadow: 0 0 0 3px rgba(99,210,255,.08), 0 0 20px rgba(99,210,255,.1);
  }
  .field-input::placeholder { color: rgba(255,255,255,.2); }
  select.field-input { cursor: pointer; }

  .gen-btn {
    width: 100%; padding: 15px; border: none; border-radius: 10px;
    color: #fff; font-size: 14px; font-weight: 600; font-family: 'Outfit', sans-serif;
    letter-spacing: 1px; text-transform: uppercase; cursor: pointer;
    background: linear-gradient(135deg, #0ea5e9, #06b6d4, #3b82f6);
    background-size: 200% auto; transition: all .3s ease;
    position: relative; overflow: hidden;
  }
  .gen-btn:hover:not(:disabled) {
    background-position: right center;
    box-shadow: 0 8px 30px rgba(14,165,233,.4);
    transform: translateY(-1px);
  }
  .gen-btn:active:not(:disabled) { transform: translateY(0); }
  .gen-btn:disabled { opacity: .45; cursor: not-allowed; }

  .action-btn {
    cursor: pointer; border-radius: 8px; padding: 7px 14px;
    font-size: 11px; font-family: 'Space Mono', monospace;
    transition: all .2s; letter-spacing: .3px;
    background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08);
    color: rgba(255,255,255,.4);
  }
  .action-btn:hover { background: rgba(14,165,233,.15); color: #63d2ff; border-color: rgba(14,165,233,.3); }

  @media print {
    .no-print { display: none !important; }
  }
`;

const connections = [
  {x1:"15%",y1:"20%",x2:"35%",y2:"40%"},{x1:"35%",y1:"40%",x2:"60%",y2:"25%"},
  {x1:"60%",y1:"25%",x2:"80%",y2:"55%"},{x1:"35%",y1:"40%",x2:"55%",y2:"65%"},
  {x1:"55%",y1:"65%",x2:"75%",y2:"80%"},{x1:"20%",y1:"70%",x2:"55%",y2:"65%"},
];
const nodes = [
  {x:"15%",y:"20%",c:"n0"},{x:"35%",y:"40%",c:"n1"},{x:"60%",y:"25%",c:"n2"},
  {x:"80%",y:"55%",c:"n3"},{x:"55%",y:"65%",c:"n4"},{x:"20%",y:"70%",c:"n5"},{x:"75%",y:"80%",c:"n6"},
];

const QTYPES = [
  { key:"mcq",   label:"MCQ",            icon:"◉",   color:"#0ea5e9", desc:"Multiple choice" },
  { key:"fill",  label:"Fill in Blanks", icon:"__",  color:"#a855f7", desc:"Complete the sentence" },
  { key:"tf",    label:"True / False",   icon:"T/F", color:"#10b981", desc:"Binary judgment" },
  { key:"short", label:"Short Answer",   icon:"✎",   color:"#f59e0b", desc:"Written response" },
];

function generateWorksheet(form) {
  const { subject, grade, topic, qtypes, count } = form;
  const n = parseInt(count) || 5;
  const questions = [];
  const mcqBank = [
    { q:`Which of the following best describes ${topic}?`, opts:["Option A","Option B","Option C","Option D"] },
    { q:`What is the primary purpose of ${topic} in ${subject}?`, opts:["To analyse data","To model systems","To explain phenomena","To compare results"] },
    { q:`${topic} is most closely related to which concept in ${subject}?`, opts:["Concept A","Concept B","Concept C","Concept D"] },
    { q:`Which statement about ${topic} is correct?`, opts:["It applies universally","It is context-dependent","It was disproven recently","None of the above"] },
    { q:`A student studying ${topic} should first understand:`, opts:["Definitions","Historical context","Key formulas","All of the above"] },
  ];
  const fillBank = [
    `The process of ${topic} involves ________ as a key step.`,
    `In ${subject}, ${topic} is defined as ________ by scholars.`,
    `A key characteristic of ${topic} is that it ________.`,
    `${topic} was first introduced in ${subject} to explain ________.`,
    `When studying ${topic}, students must consider ________.`,
  ];
  const tfBank = [
    `${topic} is a fundamental concept in ${subject}.`,
    `${topic} has no real-world applications.`,
    `Understanding ${topic} requires prior knowledge of ${subject}.`,
    `${topic} was developed in the 20th century.`,
    `${topic} can be applied to solve problems in ${grade}.`,
  ];
  const shortBank = [
    `In your own words, explain what ${topic} means in ${subject}.`,
    `Describe one real-world example of ${topic}.`,
    `What are two key characteristics of ${topic}?`,
    `How does ${topic} relate to other concepts in ${subject}?`,
    `Why is ${topic} important for ${grade} students to learn?`,
  ];
  const activeTypes = qtypes.length > 0 ? qtypes : ["mcq"];
  for (let i = 0; i < n; i++) {
    const type = activeTypes[i % activeTypes.length];
    if (type === "mcq") {
      const b = mcqBank[i % mcqBank.length];
      questions.push({ type, num: i+1, question: b.q, options: b.opts });
    } else if (type === "fill") {
      questions.push({ type, num: i+1, sentence: fillBank[i % fillBank.length] });
    } else if (type === "tf") {
      questions.push({ type, num: i+1, statement: tfBank[i % tfBank.length] });
    } else {
      questions.push({ type, num: i+1, question: shortBank[i % shortBank.length] });
    }
  }
  return { title:`${topic} Worksheet`, subject, grade, topic, totalQuestions: n, questions };
}

const typeColor = { mcq:"#0ea5e9", fill:"#a855f7", tf:"#10b981", short:"#f59e0b" };
const typeLabel = { mcq:"MCQ", fill:"Fill in Blanks", tf:"True / False", short:"Short Answer" };

export default function WorksheetGenerator() {
  const [form, setForm]         = useState({ subject:"", grade:"", topic:"", qtypes:["mcq"], count:"5" });
  const [stage, setStage]       = useState("idle");
  const [progress, setProgress] = useState(0);
  const [output, setOutput]     = useState(null);
  const [genMsg, setGenMsg]     = useState("");

  const msgs = ["Analysing topic content…","Generating questions…","Formatting answer spaces…","Applying worksheet layout…","Finalising document…"];

  const toggleQType = (key) => {
    setForm(f => {
      const has = f.qtypes.includes(key);
      if (has && f.qtypes.length === 1) return f;
      return { ...f, qtypes: has ? f.qtypes.filter(k => k !== key) : [...f.qtypes, key] };
    });
  };

  const handleGenerate = () => {
    if (!form.subject || !form.topic) return;
    setStage("generating"); setProgress(0);
    let p = 0, mi = 0; setGenMsg(msgs[0]);
    const t = setInterval(() => {
      p += Math.random() * 14 + 5;
      if (p >= 100) {
        clearInterval(t); setProgress(100);
        setTimeout(() => { setOutput(generateWorksheet(form)); setStage("done"); }, 400);
      } else {
        const ni = Math.min(Math.floor(p / 22), msgs.length - 1);
        if (ni !== mi) { mi = ni; setGenMsg(msgs[ni]); }
        setProgress(Math.floor(p));
      }
    }, 180);
  };

  const handleReset = () => {
    setStage("idle"); setOutput(null);
    setForm({ subject:"", grade:"", topic:"", qtypes:["mcq"], count:"5" });
  };

  const handleDownload = () => {
    if (!output) return;
    const lines = [
      `WORKSHEET: ${output.title}`,
      `Subject: ${output.subject}  |  Grade: ${output.grade}  |  Total: ${output.totalQuestions} Questions`,
      `Name: _________________________   Date: ____________   Score: ____`,
      "═".repeat(60), "",
    ];
    output.questions.forEach(q => {
      lines.push(`Q${q.num}. `);
      if (q.type === "mcq") {
        lines.push(q.question);
        q.options.forEach((o, i) => lines.push(`   ${["A","B","C","D"][i]}) ${o}`));
      } else if (q.type === "fill") {
        lines.push(q.sentence);
      } else if (q.type === "tf") {
        lines.push(q.statement);
        lines.push("   [ ] True    [ ] False");
      } else {
        lines.push(q.question);
        lines.push("   _______________________________________________");
        lines.push("   _______________________________________________");
      }
      lines.push("");
    });
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${output.title.replace(/\s+/g, "_")}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const canGenerate = form.subject && form.topic;

  return (
    <>
      <style>{keyframes}</style>

      {/* Root */}
      <div className="relative min-h-screen overflow-hidden" style={{ background: "#050d1a" }}>

        {/* Grid */}
        <div className="grid-bg anim-grid fixed inset-0 pointer-events-none" />

        {/* Scan line */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="anim-scan absolute left-0 right-0"
            style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(99,210,255,.12),transparent)" }} />
        </div>

        {/* Orbs */}
        <div className="anim-orb-1 fixed pointer-events-none"
          style={{ top: "5%", left: "10%", width: 600, height: 600, background: "radial-gradient(circle,rgba(14,165,233,.1) 0%,transparent 65%)" }} />
        <div className="anim-orb-2 fixed pointer-events-none"
          style={{ bottom: "5%", right: "5%", width: 480, height: 480, background: "radial-gradient(circle,rgba(59,130,246,.08) 0%,transparent 65%)" }} />

        {/* Neural net */}
        <div className="fixed inset-0 pointer-events-none">
          <svg className="absolute inset-0 w-full h-full">
            {connections.map((c, i) => (
              <line key={i} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
                stroke="rgba(99,210,255,.07)" strokeWidth="1" strokeDasharray="4,8" />
            ))}
          </svg>
          {nodes.map((n, i) => (
            <div key={i} className={`absolute w-1.5 h-1.5 rounded-full ${n.c}`}
              style={{ left: n.x, top: n.y, background: "rgba(99,210,255,.5)", boxShadow: "0 0 8px rgba(99,210,255,.6)" }} />
          ))}
        </div>

        {/* Page */}
        <div className="relative z-10 mx-auto px-6 py-10 pb-20" style={{ maxWidth: 1280 }}>

          {/* Header */}
          <div className="anim-fade-up flex items-center gap-4 mb-9" style={{ animationDelay: ".05s" }}>
            <div className="flex items-center justify-center rounded-2xl text-2xl flex-shrink-0"
              style={{ width: 56, height: 56, background: "linear-gradient(135deg,rgba(14,165,233,.2),rgba(59,130,246,.2))", border: "1px solid rgba(99,210,255,.25)", boxShadow: "0 0 30px rgba(14,165,233,.2)" }}>
              📄
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight" style={{ color: "#e8f4ff", letterSpacing: "-.3px" }}>Worksheet Generator</h1>
              <div className="mt-1 text-xs uppercase" style={{ letterSpacing: 4, color: "rgba(99,210,255,.5)", fontFamily: "'Space Mono',monospace" }}>
                AI-Powered · EduAI Smart Classroom
              </div>
            </div>
          </div>

          {/* Layout */}
          <div className="grid gap-6" style={{
            gridTemplateColumns: stage === "done" ? "380px 1fr" : "minmax(0,480px)",
            justifyContent: stage === "done" ? "stretch" : "center",
            transition: "grid-template-columns .4s ease",
          }}>

            {/* ── FORM CARD ── */}
            <div className="anim-fade-up flex flex-col rounded-2xl overflow-hidden"
              style={{ background: "rgba(8,20,40,.88)", backdropFilter: "blur(20px)", border: "1px solid rgba(99,210,255,.12)", boxShadow: "0 40px 80px rgba(0,0,0,.55),0 0 0 1px rgba(99,210,255,.04) inset", animationDelay: ".1s" }}>

              <div className="px-7 py-5 rounded-t-2xl"
                style={{ borderBottom: "1px solid rgba(99,210,255,.08)", background: "linear-gradient(135deg,rgba(14,165,233,.07),transparent)" }}>
                <div className="text-sm font-semibold" style={{ color: "#e8f4ff" }}>Worksheet Details</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,.3)" }}>Configure your worksheet settings</div>
              </div>

              <div className="flex-1 overflow-y-auto px-7 py-6 flex flex-col gap-5">

                {/* Subject */}
                <div className="anim-slide-r" style={{ animationDelay: ".12s" }}>
                  <label className="block text-xs font-bold uppercase mb-2" style={{ letterSpacing: "1.5px", color: "rgba(99,210,255,.55)", fontFamily: "'Space Mono',monospace" }}>Subject</label>
                  <select className="field-input" value={form.subject} onChange={set("subject")}>
                    <option value="" style={{ background: "#0a1628" }}>Select subject…</option>
                    {["Mathematics","Science","English","History","Geography","Physics","Chemistry","Biology","Computer Science","Economics","Art","Music"].map(s => (
                      <option key={s} value={s} style={{ background: "#0a1628" }}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Grade */}
                <div className="anim-slide-r" style={{ animationDelay: ".17s" }}>
                  <label className="block text-xs font-bold uppercase mb-2" style={{ letterSpacing: "1.5px", color: "rgba(99,210,255,.55)", fontFamily: "'Space Mono',monospace" }}>Grade Level</label>
                  <select className="field-input" value={form.grade} onChange={set("grade")}>
                    <option value="" style={{ background: "#0a1628" }}>Select grade…</option>
                    {["Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"].map(g => (
                      <option key={g} value={g} style={{ background: "#0a1628" }}>{g}</option>
                    ))}
                  </select>
                </div>

                {/* Topic */}
                <div className="anim-slide-r" style={{ animationDelay: ".22s" }}>
                  <label className="block text-xs font-bold uppercase mb-2" style={{ letterSpacing: "1.5px", color: "rgba(99,210,255,.55)", fontFamily: "'Space Mono',monospace" }}>Topic</label>
                  <input className="field-input" placeholder="e.g. Photosynthesis, Algebra, World War II…" value={form.topic} onChange={set("topic")} />
                </div>

                {/* Question Count */}
                <div className="anim-slide-r" style={{ animationDelay: ".26s" }}>
                  <label className="block text-xs font-bold uppercase mb-2" style={{ letterSpacing: "1.5px", color: "rgba(99,210,255,.55)", fontFamily: "'Space Mono',monospace" }}>Number of Questions</label>
                  <div className="flex gap-2">
                    {["5","10","15","20"].map(n => {
                      const active = form.count === n;
                      return (
                        <button key={n} onClick={() => setForm(f => ({ ...f, count: n }))}
                          className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer"
                          style={{
                            fontFamily: "'Outfit',sans-serif", border: "none",
                            background: active ? "rgba(14,165,233,.2)" : "rgba(255,255,255,.04)",
                            color: active ? "#63d2ff" : "rgba(255,255,255,.35)",
                            outline: active ? "1px solid rgba(14,165,233,.4)" : "1px solid rgba(99,210,255,.1)",
                          }}>
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Question Types */}
                <div className="anim-slide-r" style={{ animationDelay: ".30s" }}>
                  <label className="block text-xs font-bold uppercase mb-2" style={{ letterSpacing: "1.5px", color: "rgba(99,210,255,.55)", fontFamily: "'Space Mono',monospace" }}>Question Types</label>
                  <div className="grid grid-cols-2 gap-2">
                    {QTYPES.map(qt => {
                      const active = form.qtypes.includes(qt.key);
                      return (
                        <button key={qt.key} onClick={() => toggleQType(qt.key)}
                          className="relative text-left p-3 rounded-xl transition-all duration-200 cursor-pointer"
                          style={{
                            fontFamily: "'Outfit',sans-serif", border: "none",
                            background: active ? `${qt.color}18` : "rgba(255,255,255,.03)",
                            outline: active ? `1px solid ${qt.color}50` : "1px solid rgba(99,210,255,.1)",
                          }}>
                          {active && (
                            <div className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center text-white font-bold"
                              style={{ fontSize: 9, background: qt.color }}>✓</div>
                          )}
                          <div className="mb-1">
                            {qt.icon === "__"
                              ? <span className="text-xs font-mono tracking-widest" style={{ color: active ? qt.color : "rgba(255,255,255,.3)" }}>___</span>
                              : <span style={{ fontSize: 16, color: active ? qt.color : "rgba(255,255,255,.35)" }}>{qt.icon}</span>
                            }
                          </div>
                          <div className="text-xs font-semibold leading-snug" style={{ color: active ? "#e8f4ff" : "rgba(255,255,255,.4)" }}>{qt.label}</div>
                          <div className="mt-0.5" style={{ fontSize: 10, color: active ? qt.color : "rgba(255,255,255,.25)", fontFamily: "'Space Mono',monospace" }}>{qt.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2" style={{ fontSize: 10, color: "rgba(255,255,255,.2)", fontFamily: "'Space Mono',monospace" }}>
                    {form.qtypes.length} type{form.qtypes.length !== 1 ? "s" : ""} selected · questions will cycle through types
                  </div>
                </div>

              </div>

              {/* CTA */}
              <div className="px-7 py-5" style={{ borderTop: "1px solid rgba(99,210,255,.08)" }}>
                {stage === "idle" && (
                  <button className="gen-btn" disabled={!canGenerate} onClick={handleGenerate}>
                    ✦ Generate Worksheet
                  </button>
                )}
                {stage === "generating" && (
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between text-xs" style={{ fontFamily: "'Space Mono',monospace" }}>
                      <span style={{ color: "rgba(99,210,255,.7)" }}>{genMsg}</span>
                      <span style={{ color: "#63d2ff" }}>{progress}%</span>
                    </div>
                    <div className="rounded-full overflow-hidden" style={{ height: 5, background: "rgba(255,255,255,.06)" }}>
                      <div className="h-full rounded-full" style={{ width: `${progress}%`, transition: "width .25s ease", background: "linear-gradient(90deg,#0ea5e9,#3b82f6)", boxShadow: "0 0 10px rgba(14,165,233,.5)" }} />
                    </div>
                    <div className="flex items-center justify-center gap-2 pt-1">
                      <div className="anim-spin rounded-full flex-shrink-0"
                        style={{ width: 13, height: 13, border: "2px solid rgba(14,165,233,.3)", borderTopColor: "#0ea5e9" }} />
                      <span className="text-xs" style={{ color: "rgba(255,255,255,.3)", fontFamily: "'Space Mono',monospace" }}>AI is building your worksheet…</span>
                    </div>
                  </div>
                )}
                {stage === "done" && (
                  <button className="gen-btn" onClick={handleReset}>↺ New Worksheet</button>
                )}
              </div>
            </div>

            {/* ── PREVIEW CARD ── */}
            {stage === "done" && output && (
              <div className="anim-fade-up flex flex-col rounded-2xl overflow-hidden"
                style={{ background: "rgba(8,20,40,.88)", backdropFilter: "blur(20px)", border: "1px solid rgba(99,210,255,.12)", boxShadow: "0 40px 80px rgba(0,0,0,.55),0 0 0 1px rgba(99,210,255,.04) inset", animationDelay: ".05s" }}>

                {/* Preview header */}
                <div className="flex items-start justify-between gap-4 px-7 py-5 rounded-t-2xl"
                  style={{ borderBottom: "1px solid rgba(99,210,255,.08)", background: "linear-gradient(135deg,rgba(14,165,233,.07),transparent)" }}>
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
                      <span className="text-xs uppercase" style={{ letterSpacing: 1.5, color: "rgba(99,210,255,.5)", fontFamily: "'Space Mono',monospace" }}>Worksheet Preview</span>
                    </div>
                    <div className="text-sm font-bold" style={{ color: "#e8f4ff" }}>{output.title}</div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {[output.subject, output.grade, `${output.totalQuestions} Questions`].map(t => (
                        <span key={t} className="px-2.5 py-0.5 rounded-full"
                          style={{ fontSize: 9, background: "rgba(14,165,233,.12)", color: "#63d2ff", border: "1px solid rgba(14,165,233,.2)", fontFamily: "'Space Mono',monospace", letterSpacing: .5 }}>{t}</span>
                      ))}
                      {form.qtypes.map(k => (
                        <span key={k} className="px-2.5 py-0.5 rounded-full"
                          style={{ fontSize: 9, background: `${typeColor[k]}15`, color: typeColor[k], border: `1px solid ${typeColor[k]}30`, fontFamily: "'Space Mono',monospace" }}>{typeLabel[k]}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button className="action-btn" onClick={handleDownload}>⬇ Download</button>
                    <button className="action-btn" onClick={handleGenerate}
                      style={{ background: "rgba(14,165,233,.12)", color: "#63d2ff", borderColor: "rgba(14,165,233,.25)" }}>↻ Regenerate</button>
                  </div>
                </div>

                {/* Student info bar */}
                <div className="flex gap-6 items-center px-7 py-3.5" style={{ borderBottom: "1px solid rgba(99,210,255,.07)", background: "rgba(255,255,255,.015)" }}>
                  {["Name", "Date", "Score"].map((f, i) => (
                    <div key={f} className={`flex items-center gap-2 ${i === 0 ? "flex-[2]" : "flex-1"}`}>
                      <span className="flex-shrink-0 uppercase" style={{ fontSize: 10, letterSpacing: 1, color: "rgba(99,210,255,.45)", fontFamily: "'Space Mono',monospace" }}>{f}:</span>
                      <div className="flex-1" style={{ borderBottom: "1px solid rgba(99,210,255,.2)", height: 16 }} />
                    </div>
                  ))}
                </div>

                {/* Questions */}
                <div className="flex-1 overflow-y-auto px-7 py-6 flex flex-col gap-5" style={{ maxHeight: "calc(100vh - 320px)" }}>
                  {output.questions.map((q, qi) => {
                    const c = typeColor[q.type];
                    return (
                      <div key={qi} className="anim-shimmer rounded-2xl p-5"
                        style={{ animationDelay: `${qi * .04}s`, background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderLeft: `3px solid ${c}60` }}>

                        {/* Q number + badge */}
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="flex items-center justify-center rounded-lg flex-shrink-0 font-bold"
                            style={{ width: 28, height: 28, background: `${c}20`, border: `1px solid ${c}40`, fontSize: 11, color: c, fontFamily: "'Space Mono',monospace" }}>
                            {q.num}
                          </div>
                          <span className="rounded-full px-2 py-0.5"
                            style={{ fontSize: 9, background: `${c}15`, color: c, border: `1px solid ${c}25`, fontFamily: "'Space Mono',monospace", letterSpacing: .5 }}>
                            {typeLabel[q.type]}
                          </span>
                        </div>

                        {/* MCQ */}
                        {q.type === "mcq" && (
                          <>
                            <p className="text-sm leading-relaxed mb-3.5" style={{ color: "rgba(255,255,255,.8)" }}>{q.question}</p>
                            <div className="grid grid-cols-2 gap-2">
                              {q.options.map((opt, oi) => (
                                <div key={oi} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg"
                                  style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(99,210,255,.1)" }}>
                                  <div className="flex items-center justify-center rounded-full flex-shrink-0 font-bold"
                                    style={{ width: 22, height: 22, border: "1.5px solid rgba(99,210,255,.3)", fontSize: 10, color: "rgba(99,210,255,.7)", fontFamily: "'Space Mono',monospace" }}>
                                    {["A","B","C","D"][oi]}
                                  </div>
                                  <span className="text-xs" style={{ color: "rgba(255,255,255,.6)" }}>{opt}</span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}

                        {/* Fill in blanks */}
                        {q.type === "fill" && (
                          <p className="text-sm leading-loose" style={{ color: "rgba(255,255,255,.75)" }}>
                            {q.sentence.split("________").map((part, pi, arr) => (
                              <span key={pi}>
                                {part}
                                {pi < arr.length - 1 && (
                                  <span className="inline-block mx-1.5" style={{ borderBottom: "1px solid rgba(99,210,255,.3)", minWidth: 120 }}>
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                  </span>
                                )}
                              </span>
                            ))}
                          </p>
                        )}

                        {/* True / False */}
                        {q.type === "tf" && (
                          <>
                            <p className="text-sm leading-relaxed mb-3.5" style={{ color: "rgba(255,255,255,.8)" }}>{q.statement}</p>
                            <div className="flex gap-3">
                              {["True", "False"].map(tf => (
                                <div key={tf} className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full cursor-pointer transition-all duration-200"
                                  style={{ border: "1px solid rgba(99,210,255,.15)", background: "rgba(255,255,255,.03)" }}>
                                  <div className="rounded-full flex-shrink-0"
                                    style={{ width: 14, height: 14, border: `1.5px solid ${tf === "True" ? "rgba(16,185,129,.5)" : "rgba(239,68,68,.4)"}` }} />
                                  <span className="text-xs font-semibold"
                                    style={{ color: tf === "True" ? "rgba(16,185,129,.7)" : "rgba(239,68,68,.6)" }}>{tf}</span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}

                        {/* Short Answer */}
                        {q.type === "short" && (
                          <>
                            <p className="text-sm leading-relaxed mb-3.5" style={{ color: "rgba(255,255,255,.8)" }}>{q.question}</p>
                            <div className="flex flex-col gap-1.5">
                              {[1, 2, 3].map(l => (
                                <div key={l} className="w-full" style={{ borderBottom: "1px solid rgba(99,210,255,.15)", height: 24 }} />
                              ))}
                            </div>
                          </>
                        )}

                      </div>
                    );
                  })}

                  {/* Footer note */}
                  <div className="flex gap-2.5 items-start p-4 rounded-xl mt-1"
                    style={{ background: "rgba(14,165,233,.06)", border: "1px solid rgba(14,165,233,.15)" }}>
                    <span style={{ fontSize: 16 }}>💡</span>
                    <div>
                      <div className="font-bold mb-1" style={{ fontSize: 10, color: "#63d2ff", fontFamily: "'Space Mono',monospace" }}>Teacher Note</div>
                      <p className="leading-relaxed" style={{ fontSize: 11, color: "rgba(255,255,255,.4)" }}>
                        Review questions before distributing. Click <strong style={{ color: "rgba(255,255,255,.6)" }}>Download</strong> to save as a text file, or use your browser's print function for a clean printed copy.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>

        {/* Status bar */}
        <div className="no-print fixed bottom-0 left-0 right-0 z-20 flex items-center gap-2 px-7 py-2.5"
          style={{ borderTop: "1px solid rgba(99,210,255,.07)", background: "rgba(5,13,26,.9)", backdropFilter: "blur(12px)" }}>
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
          <span className="text-xs" style={{ color: "rgba(255,255,255,.2)", fontFamily: "'Space Mono',monospace", letterSpacing: .5 }}>
            AI Systems Online · 99.9% Uptime · EduAI Smart Classroom
          </span>
        </div>

      </div>
    </>
  );
}