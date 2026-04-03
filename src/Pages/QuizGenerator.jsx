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
  @keyframes shimmerIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes revealAns { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }

  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Outfit', sans-serif; }

  .anim-fade-up  { animation: fadeUp .55s ease both; }
  .anim-slide-r  { animation: slideR .45s ease both; }
  .anim-orb-1    { animation: floatOrb 12s ease-in-out infinite; }
  .anim-orb-2    { animation: floatOrb 15s ease-in-out infinite 4s; }
  .anim-grid     { animation: gridPulse 5s ease-in-out infinite; }
  .anim-scan     { animation: scanLine 9s linear infinite; }
  .anim-spin     { animation: spinRing .7s linear infinite; }
  .anim-shimmer  { animation: shimmerIn .4s ease both; }
  .anim-reveal   { animation: revealAns .3s ease both; }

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
    width: 100%; padding: 14px 18px;
    background: rgba(255,255,255,.04);
    border: 1px solid rgba(99,210,255,.15); border-radius: 10px;
    color: #e8f4ff; font-size: 14px; font-family: 'Outfit', sans-serif;
    outline: none; transition: all .3s ease;
  }
  .field-input:focus {
    background: rgba(99,210,255,.07);
    border-color: rgba(99,210,255,.5);
    box-shadow: 0 0 0 3px rgba(99,210,255,.08), 0 0 20px rgba(99,210,255,.1);
  }
  .field-input::placeholder { color: rgba(255,255,255,.2); }
  select.field-input { cursor: pointer; }

  .gen-btn {
    width: 100%; padding: 16px; border: none; border-radius: 10px;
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
    cursor: pointer; border-radius: 8px; padding: 8px 16px;
    font-size: 11px; font-family: 'Space Mono', monospace;
    transition: all .2s; letter-spacing: .3px;
    background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08);
    color: rgba(255,255,255,.4);
  }
  .action-btn:hover { background: rgba(14,165,233,.15); color: #63d2ff; border-color: rgba(14,165,233,.3); }

  .opt-row {
    display: flex; align-items: center; gap: 14px;
    padding: 13px 18px; border-radius: 10px; cursor: default;
    transition: all .2s;
  }
  .opt-row.correct { background: rgba(16,185,129,.1); border: 1px solid rgba(16,185,129,.28); }
  .opt-row.neutral { background: rgba(255,255,255,.03); border: 1px solid rgba(99,210,255,.08); }

  .reveal-btn {
    width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 14px; font-size: 12px; font-weight: 600; letter-spacing: .6px;
    font-family: 'Space Mono', monospace; border: none; cursor: pointer;
    background: rgba(14,165,233,.04); color: rgba(99,210,255,.45);
    transition: all .2s;
  }
  .reveal-btn:hover { background: rgba(14,165,233,.1); color: #63d2ff; }

  @media print { .no-print { display: none !important; } }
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

const DIFFICULTIES = [
  { key:"easy",   label:"Easy",   color:"#10b981", desc:"Basic recall & definitions" },
  { key:"medium", label:"Medium", color:"#f59e0b", desc:"Application & reasoning" },
  { key:"hard",   label:"Hard",   color:"#ef4444", desc:"Analysis & evaluation" },
];

function generateQuiz({ subject, grade, topic, count, difficulty }) {
  const n = parseInt(count) || 5;
  const diffMap = { easy:"Basic", medium:"Intermediate", hard:"Advanced" };
  const banks = {
    easy: [
      { q:`What is the definition of ${topic} in ${subject}?`, opts:["A fundamental concept","An advanced theory","A historical event","A mathematical formula"], ans:0, exp:`${topic} is defined as a fundamental concept within ${subject}.` },
      { q:`Which of the following is true about ${topic}?`, opts:[`It is studied in ${subject}`,"It has no real-world uses","It was disproven","None of the above"], ans:0, exp:`${topic} is indeed studied as part of the ${subject} curriculum.` },
      { q:`${topic} is primarily associated with which field?`, opts:[subject,"Literature","Politics","Sports"], ans:0, exp:`${topic} belongs to the field of ${subject}.` },
      { q:`Who would most likely study ${topic}?`, opts:[`A ${subject} student`,"A chef","An athlete","A musician"], ans:0, exp:`${topic} is a core topic for ${subject} students in ${grade}.` },
      { q:`In ${grade}, ${topic} is best described as:`, opts:["A core learning objective","An optional enrichment","A graduate-level topic","An unrelated concept"], ans:0, exp:`${topic} is a core learning objective for ${grade} students.` },
      { q:`Which statement about ${topic} is most accurate?`, opts:[`It is part of ${subject}`,`It contradicts ${subject}`,`It replaces ${subject}`,`It predates ${subject}`], ans:0, exp:`${topic} is an integral part of ${subject}.` },
    ],
    medium: [
      { q:`How does ${topic} apply to real-world scenarios in ${subject}?`, opts:["It provides a framework for problem-solving","It is purely theoretical","It only applies to historical contexts","It cannot be applied"], ans:0, exp:`${topic} provides a practical framework widely used in ${subject}-related problem-solving.` },
      { q:`Which concept in ${subject} is most closely related to ${topic}?`, opts:["Analytical reasoning","Unrelated fields","Random chance","Historical anecdotes"], ans:0, exp:`Analytical reasoning is the concept in ${subject} most closely related to ${topic}.` },
      { q:`A student applying ${topic} would most likely:`, opts:["Use it to analyse data","Ignore established methods","Rely on guesswork","Skip foundational steps"], ans:0, exp:`Applying ${topic} involves using it to systematically analyse data and draw conclusions.` },
      { q:`What differentiates ${topic} from basic concepts in ${subject}?`, opts:["It requires deeper analysis","It is simpler to understand","It was discovered earlier","It is less relevant"], ans:0, exp:`${topic} requires deeper analytical thinking compared to introductory ${subject} concepts.` },
      { q:`Which skill is most developed when studying ${topic}?`, opts:["Critical thinking","Rote memorisation","Physical dexterity","Artistic creativity"], ans:0, exp:`Studying ${topic} primarily develops critical thinking and reasoning skills.` },
      { q:`In ${grade} ${subject}, ${topic} is important because:`, opts:["It builds conceptual foundations","It is the easiest chapter","It appears in every exam","It requires no prior knowledge"], ans:0, exp:`${topic} builds the conceptual foundations needed for advanced ${subject} study.` },
    ],
    hard: [
      { q:`Evaluate the significance of ${topic} within the broader framework of ${subject}. Which claim is most defensible?`, opts:["It underpins multiple advanced theories","It is an isolated concept with limited impact","Its significance is overstated","It was more relevant historically"], ans:0, exp:`${topic} underpins multiple advanced theories and is foundational to higher-level ${subject}.` },
      { q:`A researcher encounters a contradiction in ${topic}. What is the most rigorous approach?`, opts:[`Re-examine assumptions using ${subject} methodology`,"Accept the contradiction as inherent","Discard existing evidence","Apply a different subject's framework"], ans:0, exp:`The most rigorous approach is to re-examine foundational assumptions using established ${subject} methodology.` },
      { q:`Which critique of ${topic} is most theoretically grounded?`, opts:["Its scope may be limited by contextual variables","It is completely unreliable","It ignores all empirical data","It was never tested"], ans:0, exp:`A legitimate critique is that ${topic}'s scope can be constrained by contextual variables not accounted for in its original formulation.` },
      { q:`How would mastery of ${topic} most likely influence a ${grade} student's approach to ${subject}?`, opts:["It would enable synthesis of interdisciplinary ideas","It would only improve memorisation","It would reduce creativity","It would make other topics obsolete"], ans:0, exp:`Mastery of ${topic} enables students to synthesise ideas across disciplines, elevating their approach to ${subject}.` },
      { q:`Which best represents expert-level understanding of ${topic}?`, opts:["Identifying its limitations and contextual applications","Recalling its definition accurately","Applying it to familiar examples only","Recognising its name in a list"], ans:0, exp:`Expert understanding involves critically identifying ${topic}'s limitations and knowing when and how to apply it contextually.` },
      { q:`If ${topic} were removed from the ${subject} curriculum for ${grade}, the most significant consequence would be:`, opts:["Loss of foundational reasoning skills","No measurable impact","Improved student performance","Faster curriculum completion"], ans:0, exp:`Removing ${topic} would deprive students of the foundational reasoning skills that enable deeper ${subject} learning.` },
    ],
  };
  const pool = banks[difficulty] || banks.medium;
  const questions = [];
  for (let i = 0; i < n; i++) {
    const base = pool[i % pool.length];
    questions.push({
      num: i + 1,
      question: base.q,
      options: base.opts,
      answer: base.ans,
      explanation: base.exp,
      difficulty,
    });
  }
  return { title:`${topic} Quiz`, subject, grade, topic, difficulty: diffMap[difficulty], totalQuestions: n, questions };
}

export default function QuizGenerator() {
  const [form, setForm]         = useState({ subject:"", grade:"", topic:"", count:"5", difficulty:"medium" });
  const [stage, setStage]       = useState("idle");
  const [progress, setProgress] = useState(0);
  const [output, setOutput]     = useState(null);
  const [genMsg, setGenMsg]     = useState("");
  const [revealed, setRevealed] = useState({});
  const [showAll, setShowAll]   = useState(false);
  const [copied, setCopied]     = useState(false);

  const msgs = ["Analysing topic & difficulty…","Generating quiz questions…","Crafting answer choices…","Writing explanations…","Finalising quiz…"];

  const handleGenerate = () => {
    if (!form.subject || !form.topic) return;
    setStage("generating"); setProgress(0); setRevealed({}); setShowAll(false);
    let p = 0, mi = 0; setGenMsg(msgs[0]);
    const t = setInterval(() => {
      p += Math.random() * 14 + 5;
      if (p >= 100) {
        clearInterval(t); setProgress(100);
        setTimeout(() => { setOutput(generateQuiz(form)); setStage("done"); }, 400);
      } else {
        const ni = Math.min(Math.floor(p / 22), msgs.length - 1);
        if (ni !== mi) { mi = ni; setGenMsg(msgs[ni]); }
        setProgress(Math.floor(p));
      }
    }, 180);
  };

  const handleReset = () => {
    setStage("idle"); setOutput(null); setRevealed({}); setShowAll(false);
    setForm({ subject:"", grade:"", topic:"", count:"5", difficulty:"medium" });
  };

  const toggleReveal = (i) => setRevealed(r => ({ ...r, [i]: !r[i] }));
  const toggleAll = () => {
    if (!output) return;
    if (showAll) { setRevealed({}); setShowAll(false); }
    else { const all = {}; output.questions.forEach((_, i) => { all[i] = true; }); setRevealed(all); setShowAll(true); }
  };

  const handleDownload = () => {
    if (!output) return;
    const lines = [
      `QUIZ: ${output.title}`,
      `Subject: ${output.subject}  |  Grade: ${output.grade}  |  Difficulty: ${output.difficulty}  |  Total: ${output.totalQuestions} Questions`,
      "═".repeat(64), "",
    ];
    output.questions.forEach(q => {
      lines.push(`Q${q.num}. ${q.question}`);
      q.options.forEach((o, i) => lines.push(`   ${["A","B","C","D"][i]}) ${o}`));
      lines.push("");
    });
    lines.push("═".repeat(64));
    lines.push("ANSWER KEY"); lines.push("═".repeat(64));
    output.questions.forEach(q => {
      lines.push(`Q${q.num}. ${["A","B","C","D"][q.answer]}  —  ${q.explanation}`);
    });
    const blob = new Blob([lines.join("\n")], { type:"text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${output.title.replace(/\s+/g,"_")}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    if (!output) return;
    const text = output.questions.map(q => `Q${q.num}. ${q.question}\nAnswer: ${["A","B","C","D"][q.answer]}) ${q.options[q.answer]}`).join("\n\n");
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const canGenerate = form.subject && form.topic;
  const diffColor = { easy:"#10b981", medium:"#f59e0b", hard:"#ef4444" };

  return (
    <>
      <style>{keyframes}</style>

      <div className="relative min-h-screen overflow-hidden" style={{ background:"#050d1a" }}>

        {/* Grid */}
        <div className="grid-bg anim-grid fixed inset-0 pointer-events-none" />

        {/* Scan line */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="anim-scan absolute left-0 right-0"
            style={{ height:"1px", background:"linear-gradient(90deg,transparent,rgba(99,210,255,.12),transparent)" }} />
        </div>

        {/* Orbs */}
        <div className="anim-orb-1 fixed pointer-events-none"
          style={{ top:"5%", left:"10%", width:600, height:600, background:"radial-gradient(circle,rgba(14,165,233,.1) 0%,transparent 65%)" }} />
        <div className="anim-orb-2 fixed pointer-events-none"
          style={{ bottom:"5%", right:"5%", width:480, height:480, background:"radial-gradient(circle,rgba(59,130,246,.08) 0%,transparent 65%)" }} />

        {/* Neural net */}
        <div className="fixed inset-0 pointer-events-none">
          <svg className="absolute inset-0 w-full h-full">
            {connections.map((c,i) => (
              <line key={i} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
                stroke="rgba(99,210,255,.07)" strokeWidth="1" strokeDasharray="4,8" />
            ))}
          </svg>
          {nodes.map((n,i) => (
            <div key={i} className={`absolute w-1.5 h-1.5 rounded-full ${n.c}`}
              style={{ left:n.x, top:n.y, background:"rgba(99,210,255,.5)", boxShadow:"0 0 8px rgba(99,210,255,.6)" }} />
          ))}
        </div>

        {/* ── PAGE ── */}
        <div className="relative z-10 mx-auto px-8 py-12 pb-24" style={{ maxWidth:1320 }}>

          {/* Header */}
          <div className="anim-fade-up flex items-center gap-5 mb-12" style={{ animationDelay:".05s" }}>
            <div className="flex items-center justify-center rounded-2xl text-3xl flex-shrink-0"
              style={{ width:64, height:64, background:"linear-gradient(135deg,rgba(14,165,233,.2),rgba(59,130,246,.2))", border:"1px solid rgba(99,210,255,.25)", boxShadow:"0 0 30px rgba(14,165,233,.2)" }}>
              🧠
            </div>
            <div>
              <h1 className="font-bold leading-tight" style={{ fontSize:28, color:"#e8f4ff", letterSpacing:"-.4px" }}>Quiz Generator</h1>
              <div className="mt-1.5 text-xs uppercase" style={{ letterSpacing:4, color:"rgba(99,210,255,.5)", fontFamily:"'Space Mono',monospace" }}>
                AI-Powered · EduAI Smart Classroom
              </div>
            </div>
          </div>

          {/* Layout */}
          <div className="grid gap-8" style={{
            gridTemplateColumns: stage === "done" ? "400px 1fr" : "minmax(0,500px)",
            justifyContent: stage === "done" ? "stretch" : "center",
            transition: "grid-template-columns .4s ease",
          }}>

            {/* ── FORM CARD ── */}
            <div className="anim-fade-up flex flex-col rounded-2xl overflow-hidden"
              style={{ background:"rgba(8,20,40,.88)", backdropFilter:"blur(20px)", border:"1px solid rgba(99,210,255,.12)", boxShadow:"0 40px 80px rgba(0,0,0,.55),0 0 0 1px rgba(99,210,255,.04) inset", animationDelay:".1s" }}>

              {/* Card header */}
              <div className="px-8 py-6 rounded-t-2xl"
                style={{ borderBottom:"1px solid rgba(99,210,255,.08)", background:"linear-gradient(135deg,rgba(14,165,233,.07),transparent)" }}>
                <div className="font-semibold" style={{ fontSize:15, color:"#e8f4ff" }}>Quiz Details</div>
                <div className="mt-1" style={{ fontSize:12, color:"rgba(255,255,255,.3)" }}>Configure your quiz settings</div>
              </div>

              {/* Fields */}
              <div className="flex-1 overflow-y-auto px-8 py-7 flex flex-col gap-7">

                {/* Subject */}
                <div className="anim-slide-r" style={{ animationDelay:".12s" }}>
                  <label className="block font-bold uppercase mb-3" style={{ fontSize:11, letterSpacing:"1.5px", color:"rgba(99,210,255,.55)", fontFamily:"'Space Mono',monospace" }}>Subject</label>
                  <select className="field-input" value={form.subject} onChange={set("subject")}>
                    <option value="" style={{ background:"#0a1628" }}>Select subject…</option>
                    {["Mathematics","Science","English","History","Geography","Physics","Chemistry","Biology","Computer Science","Economics","Art","Music"].map(s => (
                      <option key={s} value={s} style={{ background:"#0a1628" }}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Grade */}
                <div className="anim-slide-r" style={{ animationDelay:".17s" }}>
                  <label className="block font-bold uppercase mb-3" style={{ fontSize:11, letterSpacing:"1.5px", color:"rgba(99,210,255,.55)", fontFamily:"'Space Mono',monospace" }}>Grade Level</label>
                  <select className="field-input" value={form.grade} onChange={set("grade")}>
                    <option value="" style={{ background:"#0a1628" }}>Select grade…</option>
                    {["Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"].map(g => (
                      <option key={g} value={g} style={{ background:"#0a1628" }}>{g}</option>
                    ))}
                  </select>
                </div>

                {/* Topic */}
                <div className="anim-slide-r" style={{ animationDelay:".22s" }}>
                  <label className="block font-bold uppercase mb-3" style={{ fontSize:11, letterSpacing:"1.5px", color:"rgba(99,210,255,.55)", fontFamily:"'Space Mono',monospace" }}>Topic</label>
                  <input className="field-input" placeholder="e.g. Photosynthesis, Quadratic Equations…" value={form.topic} onChange={set("topic")} />
                </div>

                {/* Question Count */}
                <div className="anim-slide-r" style={{ animationDelay:".26s" }}>
                  <label className="block font-bold uppercase mb-3" style={{ fontSize:11, letterSpacing:"1.5px", color:"rgba(99,210,255,.55)", fontFamily:"'Space Mono',monospace" }}>Number of Questions</label>
                  <div className="flex gap-3">
                    {["5","10","15","20"].map(n => {
                      const active = form.count === n;
                      return (
                        <button key={n} onClick={() => setForm(f => ({ ...f, count:n }))}
                          className="flex-1 rounded-xl font-semibold transition-all duration-200 cursor-pointer"
                          style={{ padding:"12px 0", fontFamily:"'Outfit',sans-serif", fontSize:14, border:"none",
                            background: active ? "rgba(14,165,233,.2)" : "rgba(255,255,255,.04)",
                            color: active ? "#63d2ff" : "rgba(255,255,255,.35)",
                            outline: active ? "1px solid rgba(14,165,233,.4)" : "1px solid rgba(99,210,255,.1)" }}>
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Difficulty */}
                <div className="anim-slide-r" style={{ animationDelay:".30s" }}>
                  <label className="block font-bold uppercase mb-3" style={{ fontSize:11, letterSpacing:"1.5px", color:"rgba(99,210,255,.55)", fontFamily:"'Space Mono',monospace" }}>Difficulty Level</label>
                  <div className="flex flex-col gap-3">
                    {DIFFICULTIES.map(d => {
                      const active = form.difficulty === d.key;
                      return (
                        <button key={d.key} onClick={() => setForm(f => ({ ...f, difficulty:d.key }))}
                          className="flex items-center gap-4 text-left transition-all duration-200 cursor-pointer rounded-xl"
                          style={{ padding:"14px 18px", fontFamily:"'Outfit',sans-serif", border:"none",
                            background: active ? `${d.color}15` : "rgba(255,255,255,.03)",
                            outline: active ? `1px solid ${d.color}45` : "1px solid rgba(99,210,255,.1)" }}>
                          <div className="rounded-full flex-shrink-0 transition-all duration-200"
                            style={{ width:12, height:12, background: active ? d.color : "rgba(255,255,255,.15)", boxShadow: active ? `0 0 10px ${d.color}` : "none" }} />
                          <div className="flex-1">
                            <div className="font-semibold" style={{ fontSize:14, color: active ? "#e8f4ff" : "rgba(255,255,255,.4)" }}>{d.label}</div>
                            <div className="mt-0.5" style={{ fontSize:11, color: active ? d.color : "rgba(255,255,255,.25)", fontFamily:"'Space Mono',monospace" }}>{d.desc}</div>
                          </div>
                          {active && (
                            <div className="flex-shrink-0 rounded-full flex items-center justify-center font-bold text-white"
                              style={{ width:20, height:20, fontSize:10, background:d.color }}>✓</div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* CTA */}
              <div className="px-8 py-6" style={{ borderTop:"1px solid rgba(99,210,255,.08)" }}>
                {stage === "idle" && (
                  <button className="gen-btn" disabled={!canGenerate} onClick={handleGenerate}>
                    ✦ Generate Quiz
                  </button>
                )}
                {stage === "generating" && (
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between" style={{ fontSize:12, fontFamily:"'Space Mono',monospace" }}>
                      <span style={{ color:"rgba(99,210,255,.7)" }}>{genMsg}</span>
                      <span style={{ color:"#63d2ff" }}>{progress}%</span>
                    </div>
                    <div className="rounded-full overflow-hidden" style={{ height:5, background:"rgba(255,255,255,.06)" }}>
                      <div className="h-full rounded-full" style={{ width:`${progress}%`, transition:"width .25s ease", background:"linear-gradient(90deg,#0ea5e9,#3b82f6)", boxShadow:"0 0 10px rgba(14,165,233,.5)" }} />
                    </div>
                    <div className="flex items-center justify-center gap-2.5 pt-1">
                      <div className="anim-spin rounded-full flex-shrink-0"
                        style={{ width:14, height:14, border:"2px solid rgba(14,165,233,.3)", borderTopColor:"#0ea5e9" }} />
                      <span style={{ fontSize:12, color:"rgba(255,255,255,.3)", fontFamily:"'Space Mono',monospace" }}>AI is building your quiz…</span>
                    </div>
                  </div>
                )}
                {stage === "done" && (
                  <button className="gen-btn" onClick={handleReset}>↺ New Quiz</button>
                )}
              </div>
            </div>

            {/* ── OUTPUT CARD ── */}
            {stage === "done" && output && (
              <div className="anim-fade-up flex flex-col rounded-2xl overflow-hidden"
                style={{ background:"rgba(8,20,40,.88)", backdropFilter:"blur(20px)", border:"1px solid rgba(99,210,255,.12)", boxShadow:"0 40px 80px rgba(0,0,0,.55),0 0 0 1px rgba(99,210,255,.04) inset", animationDelay:".05s" }}>

                {/* Output header */}
                <div className="flex items-start justify-between gap-6 px-8 py-6 rounded-t-2xl"
                  style={{ borderBottom:"1px solid rgba(99,210,255,.08)", background:"linear-gradient(135deg,rgba(14,165,233,.07),transparent)" }}>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background:"#22c55e", boxShadow:"0 0 8px #22c55e" }} />
                      <span className="uppercase" style={{ fontSize:10, letterSpacing:1.5, color:"rgba(99,210,255,.5)", fontFamily:"'Space Mono',monospace" }}>Quiz Preview</span>
                    </div>
                    <div className="font-bold mb-3" style={{ fontSize:16, color:"#e8f4ff" }}>{output.title}</div>
                    <div className="flex flex-wrap gap-2">
                      {[output.subject, output.grade, `${output.totalQuestions} Questions`].map(t => (
                        <span key={t} className="px-3 py-1 rounded-full"
                          style={{ fontSize:10, background:"rgba(14,165,233,.12)", color:"#63d2ff", border:"1px solid rgba(14,165,233,.2)", fontFamily:"'Space Mono',monospace" }}>{t}</span>
                      ))}
                      <span className="px-3 py-1 rounded-full"
                        style={{ fontSize:10, background:`${diffColor[form.difficulty]}15`, color:diffColor[form.difficulty], border:`1px solid ${diffColor[form.difficulty]}40`, fontFamily:"'Space Mono',monospace" }}>
                        {output.difficulty}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2.5 flex-shrink-0 flex-wrap justify-end items-start">
                    <button className="action-btn" onClick={handleCopy}>{copied ? "✓ Copied!" : "⎘ Copy"}</button>
                    <button className="action-btn" onClick={toggleAll}
                      style={showAll ? { background:"rgba(14,165,233,.12)", color:"#63d2ff", borderColor:"rgba(14,165,233,.25)" } : {}}>
                      {showAll ? "🙈 Hide All" : "👁 Show All"}
                    </button>
                    <button className="action-btn" onClick={handleDownload}
                      style={{ background:"rgba(14,165,233,.12)", color:"#63d2ff", borderColor:"rgba(14,165,233,.25)" }}>
                      ⬇ Download
                    </button>
                  </div>
                </div>

                {/* Stats bar */}
                <div className="flex items-center gap-10 px-8 py-4"
                  style={{ borderBottom:"1px solid rgba(99,210,255,.07)", background:"rgba(255,255,255,.012)" }}>
                  {[
                    { label:"Total",      val:output.totalQuestions,                                              color:"#63d2ff" },
                    { label:"Difficulty", val:output.difficulty,                                                  color:diffColor[form.difficulty] },
                    { label:"Subject",    val:output.subject,                                                     color:"#a855f7" },
                    { label:"Revealed",   val:`${Object.keys(revealed).length} / ${output.totalQuestions}`,       color:"#10b981" },
                  ].map(s => (
                    <div key={s.label} className="flex flex-col gap-0.5">
                      <span style={{ fontSize:9, color:"rgba(99,210,255,.4)", fontFamily:"'Space Mono',monospace", letterSpacing:1, textTransform:"uppercase" }}>{s.label}</span>
                      <span className="font-bold" style={{ fontSize:14, color:s.color }}>{s.val}</span>
                    </div>
                  ))}
                </div>

                {/* Questions list */}
                <div className="flex-1 overflow-y-auto px-8 py-8 flex flex-col gap-7" style={{ maxHeight:"calc(100vh - 360px)" }}>
                  {output.questions.map((q, qi) => {
                    const isRevealed = !!revealed[qi];
                    const dc = diffColor[form.difficulty];
                    return (
                      <div key={qi} className="anim-shimmer rounded-2xl overflow-hidden"
                        style={{ animationDelay:`${qi * .05}s`, border:"1px solid rgba(255,255,255,.08)", borderLeft:`3px solid ${dc}50` }}>

                        {/* Question body */}
                        <div className="px-7 pt-7 pb-6" style={{ background:"rgba(255,255,255,.022)" }}>

                          {/* Number + question text */}
                          <div className="flex items-start gap-4 mb-6">
                            <div className="flex items-center justify-center rounded-xl flex-shrink-0 font-bold"
                              style={{ width:34, height:34, minWidth:34, background:`${dc}20`, border:`1px solid ${dc}40`, fontSize:12, color:dc, fontFamily:"'Space Mono',monospace" }}>
                              {q.num}
                            </div>
                            <p className="flex-1 leading-relaxed" style={{ fontSize:15, color:"rgba(255,255,255,.88)", paddingTop:5 }}>{q.question}</p>
                          </div>

                          {/* Options */}
                          <div className="flex flex-col gap-3 ml-12">
                            {q.options.map((opt, oi) => {
                              const letter = ["A","B","C","D"][oi];
                              const isCorrect = oi === q.answer;
                              const cls = isRevealed && isCorrect ? "correct" : "neutral";
                              return (
                                <div key={oi} className={`opt-row ${cls}`}>
                                  <div className="flex items-center justify-center rounded-full flex-shrink-0 font-bold transition-all duration-200"
                                    style={{ width:26, height:26, fontSize:11, fontFamily:"'Space Mono',monospace",
                                      background: isRevealed && isCorrect ? "rgba(16,185,129,.25)" : "rgba(255,255,255,.05)",
                                      border: isRevealed && isCorrect ? "1.5px solid rgba(16,185,129,.55)" : "1.5px solid rgba(99,210,255,.2)",
                                      color: isRevealed && isCorrect ? "#10b981" : "rgba(99,210,255,.6)" }}>
                                    {isRevealed && isCorrect ? "✓" : letter}
                                  </div>
                                  <span style={{ fontSize:13, color: isRevealed && isCorrect ? "rgba(16,185,129,.95)" : "rgba(255,255,255,.6)" }}>{opt}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Reveal strip */}
                        <div style={{ borderTop:"1px solid rgba(99,210,255,.07)" }}>
                          {!isRevealed ? (
                            <button className="reveal-btn" onClick={() => toggleReveal(qi)}>
                              👁 Reveal Answer
                            </button>
                          ) : (
                            <div className="anim-reveal px-7 py-5" style={{ background:"rgba(16,185,129,.07)" }}>
                              <div className="flex items-start gap-4">
                                <div className="flex items-center justify-center rounded-xl flex-shrink-0"
                                  style={{ width:34, height:34, background:"rgba(16,185,129,.18)", border:"1px solid rgba(16,185,129,.35)", fontSize:16 }}>✅</div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold" style={{ fontSize:11, color:"#10b981", fontFamily:"'Space Mono',monospace", letterSpacing:.8, textTransform:"uppercase" }}>
                                      Answer: {["A","B","C","D"][q.answer]}) {q.options[q.answer]}
                                    </span>
                                    <button onClick={() => toggleReveal(qi)} className="cursor-pointer"
                                      style={{ fontSize:10, color:"rgba(255,255,255,.25)", fontFamily:"'Space Mono',monospace", background:"none", border:"none" }}>
                                      hide ✕
                                    </button>
                                  </div>
                                  <p style={{ fontSize:13, color:"rgba(255,255,255,.5)", lineHeight:1.7 }}>{q.explanation}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>
                    );
                  })}

                  {/* Footer tip */}
                  <div className="flex gap-4 items-start p-6 rounded-2xl"
                    style={{ background:"rgba(14,165,233,.06)", border:"1px solid rgba(14,165,233,.14)" }}>
                    <span style={{ fontSize:18 }}>💡</span>
                    <div>
                      <div className="font-bold mb-1.5" style={{ fontSize:10, color:"#63d2ff", fontFamily:"'Space Mono',monospace", letterSpacing:1 }}>TEACHER NOTE</div>
                      <p style={{ fontSize:12, color:"rgba(255,255,255,.4)", lineHeight:1.75 }}>
                        Click <strong style={{ color:"rgba(255,255,255,.65)" }}>Reveal Answer</strong> per question or <strong style={{ color:"rgba(255,255,255,.65)" }}>Show All</strong> to display all answers at once. Use <strong style={{ color:"rgba(255,255,255,.65)" }}>Download</strong> to export the full quiz with the answer key as a text file.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>

        {/* Status bar */}
        <div className="no-print fixed bottom-0 left-0 right-0 z-20 flex items-center gap-2.5 px-8 py-3"
          style={{ borderTop:"1px solid rgba(99,210,255,.07)", background:"rgba(5,13,26,.92)", backdropFilter:"blur(12px)" }}>
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background:"#22c55e", boxShadow:"0 0 8px #22c55e" }} />
          <span style={{ fontSize:10, color:"rgba(255,255,255,.2)", fontFamily:"'Space Mono',monospace", letterSpacing:.5 }}>
            AI Systems Online · 99.9% Uptime · EduAI Smart Classroom
          </span>
        </div>

      </div>
    </>
  );
}