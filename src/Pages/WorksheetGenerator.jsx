import { useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Outfit', sans-serif; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideR    { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
  @keyframes floatOrb  { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-40px) scale(1.05)} 66%{transform:translate(-20px,20px) scale(.97)} }
  @keyframes gridPulse { 0%,100%{opacity:.03} 50%{opacity:.07} }
  @keyframes scanLine  { from{transform:translateY(-100%)} to{transform:translateY(100vh)} }
  @keyframes spinRing  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes nodeFloat { 0%,100%{transform:translateY(0);opacity:.6} 50%{transform:translateY(-8px);opacity:1} }
  @keyframes shimmerIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }

  .fade-up { animation: fadeUp .55s ease both; }
  .slide-r { animation: slideR .45s ease both; }

  .grid-bg {
    background-image:
      linear-gradient(rgba(99,210,255,.04) 1px,transparent 1px),
      linear-gradient(90deg,rgba(99,210,255,.04) 1px,transparent 1px);
    background-size:48px 48px;
    animation: gridPulse 5s ease-in-out infinite;
  }
  .scan-line {
    position:absolute;left:0;right:0;height:1px;
    background:linear-gradient(90deg,transparent,rgba(99,210,255,.12),transparent);
    animation: scanLine 9s linear infinite;
  }
  .orb-1 { animation: floatOrb 12s ease-in-out infinite; }
  .orb-2 { animation: floatOrb 15s ease-in-out infinite 4s; }

  .node { position:absolute;width:6px;height:6px;border-radius:50%;background:rgba(99,210,255,.5);box-shadow:0 0 8px rgba(99,210,255,.6); }
  .n0{animation:nodeFloat 3s ease-in-out 0s infinite}
  .n1{animation:nodeFloat 3s ease-in-out .5s infinite}
  .n2{animation:nodeFloat 3s ease-in-out 1s infinite}
  .n3{animation:nodeFloat 3s ease-in-out 1.5s infinite}
  .n4{animation:nodeFloat 3s ease-in-out .8s infinite}
  .n5{animation:nodeFloat 3s ease-in-out 1.2s infinite}
  .n6{animation:nodeFloat 3s ease-in-out .3s infinite}

  .glass-card {
    background:rgba(8,20,40,.88);
    backdrop-filter:blur(20px);
    border:1px solid rgba(99,210,255,.12);
    border-radius:20px;
    box-shadow:0 40px 80px rgba(0,0,0,.55),0 0 0 1px rgba(99,210,255,.04) inset;
  }
  .card-header {
    padding:22px 28px;
    border-bottom:1px solid rgba(99,210,255,.08);
    background:linear-gradient(135deg,rgba(14,165,233,.07),transparent);
    border-radius:20px 20px 0 0;
  }

  .field-label {
    display:block;font-size:11px;letter-spacing:1.5px;
    text-transform:uppercase;color:rgba(99,210,255,.55);
    font-family:'Space Mono',monospace;margin-bottom:8px;font-weight:700;
  }
  .field-input {
    width:100%;padding:13px 16px;
    background:rgba(255,255,255,.04);
    border:1px solid rgba(99,210,255,.15);border-radius:10px;
    color:#e8f4ff;font-size:14px;font-family:'Outfit',sans-serif;
    outline:none;transition:all .3s ease;
  }
  .field-input:focus {
    background:rgba(99,210,255,.07);
    border-color:rgba(99,210,255,.5);
    box-shadow:0 0 0 3px rgba(99,210,255,.08),0 0 20px rgba(99,210,255,.1);
  }
  .field-input::placeholder { color:rgba(255,255,255,.2); }
  select.field-input { cursor:pointer; }

  .qtype-btn {
    flex:1;padding:11px 6px;border-radius:10px;border:none;
    cursor:pointer;font-size:11px;font-weight:600;
    transition:all .25s;font-family:'Outfit',sans-serif;
    letter-spacing:.4px;text-align:center;line-height:1.4;
  }

  .gen-btn {
    width:100%;padding:15px;border:none;border-radius:10px;
    color:#fff;font-size:14px;font-weight:600;font-family:'Outfit',sans-serif;
    letter-spacing:1px;text-transform:uppercase;cursor:pointer;
    background:linear-gradient(135deg,#0ea5e9,#06b6d4,#3b82f6);
    background-size:200% auto;transition:all .3s ease;
    position:relative;overflow:hidden;
  }
  .gen-btn:hover:not(:disabled){
    background-position:right center;
    box-shadow:0 8px 30px rgba(14,165,233,.4);
    transform:translateY(-1px);
  }
  .gen-btn:active:not(:disabled){transform:translateY(0);}
  .gen-btn:disabled{opacity:.45;cursor:not-allowed;}

  .action-btn {
    cursor:pointer;border-radius:8px;padding:7px 14px;
    font-size:11px;font-family:'Space Mono',monospace;
    transition:all .2s;letter-spacing:.3px;
    background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);
    color:rgba(255,255,255,.4);
  }
  .action-btn:hover{background:rgba(14,165,233,.15);color:#63d2ff;border-color:rgba(14,165,233,.3);}

  /* Worksheet print styles */
  .ws-question { animation: shimmerIn .35s ease both; }

  .option-bubble {
    display:inline-flex;align-items:center;justify-content:center;
    width:22px;height:22px;border-radius:50%;
    border:1.5px solid rgba(99,210,255,.3);
    font-size:10px;font-weight:700;color:rgba(99,210,255,.7);
    font-family:'Space Mono',monospace;flex-shrink:0;
    margin-right:10px;
  }
  .fill-line {
    display:inline-block;border-bottom:1px solid rgba(99,210,255,.3);
    min-width:120px;margin:0 6px;
  }
  .tf-pill {
    display:inline-flex;align-items:center;gap:6px;
    padding:5px 14px;border-radius:99px;margin-right:10px;
    border:1px solid rgba(99,210,255,.15);background:rgba(255,255,255,.03);
    font-size:12px;color:rgba(255,255,255,.5);cursor:pointer;
    transition:all .2s;
  }
  .tf-circle {
    width:14px;height:14px;border-radius:50%;
    border:1.5px solid rgba(99,210,255,.3);flex-shrink:0;
  }

  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:rgba(99,210,255,.15);border-radius:2px;}

  @media print {
    body { background: white !important; }
    .no-print { display:none !important; }
    .print-area {
      background: white !important;
      color: #111 !important;
      padding: 40px !important;
    }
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
  { key:"mcq",    label:"MCQ",             icon:"◉", color:"#0ea5e9", desc:"Multiple choice" },
  { key:"fill",   label:"Fill in Blanks",  icon:"__", color:"#a855f7", desc:"Complete the sentence" },
  { key:"tf",     label:"True / False",    icon:"T/F", color:"#10b981", desc:"Binary judgment" },
  { key:"short",  label:"Short Answer",    icon:"✎",  color:"#f59e0b", desc:"Written response" },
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
  let qi = 0;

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

  return {
    title: `${topic} Worksheet`,
    subject, grade, topic,
    totalQuestions: n,
    questions,
  };
}

export default function WorksheetGenerator() {
  const [form, setForm] = useState({ subject:"", grade:"", topic:"", qtypes:["mcq"], count:"5" });
  const [stage, setStage] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [output, setOutput] = useState(null);
  const [genMsg, setGenMsg] = useState("");

  const msgs = ["Analysing topic content…","Generating questions…","Formatting answer spaces…","Applying worksheet layout…","Finalising document…"];

  const toggleQType = (key) => {
    setForm(f => {
      const has = f.qtypes.includes(key);
      if (has && f.qtypes.length === 1) return f;
      return { ...f, qtypes: has ? f.qtypes.filter(k=>k!==key) : [...f.qtypes, key] };
    });
  };

  const handleGenerate = () => {
    if (!form.subject || !form.topic) return;
    setStage("generating"); setProgress(0);
    let p = 0, mi = 0; setGenMsg(msgs[0]);
    const t = setInterval(() => {
      p += Math.random()*14+5;
      if (p >= 100) {
        clearInterval(t); setProgress(100);
        setTimeout(() => { setOutput(generateWorksheet(form)); setStage("done"); }, 400);
      } else {
        const ni = Math.min(Math.floor(p/22), msgs.length-1);
        if (ni !== mi) { mi = ni; setGenMsg(msgs[ni]); }
        setProgress(Math.floor(p));
      }
    }, 180);
  };

  const handleReset = () => { setStage("idle"); setOutput(null); setForm({subject:"",grade:"",topic:"",qtypes:["mcq"],count:"5"}); };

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
      if (q.type==="mcq") {
        lines.push(q.question);
        q.options.forEach((o,i)=>lines.push(`   ${["A","B","C","D"][i]}) ${o}`));
      } else if (q.type==="fill") {
        lines.push(q.sentence);
      } else if (q.type==="tf") {
        lines.push(q.statement);
        lines.push("   [ ] True    [ ] False");
      } else {
        lines.push(q.question);
        lines.push("   _______________________________________________");
        lines.push("   _______________________________________________");
      }
      lines.push("");
    });
    const blob = new Blob([lines.join("\n")], { type:"text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${output.title.replace(/\s+/g,"_")}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };

  const set = k => e => setForm(f => ({...f, [k]: e.target.value}));
  const canGenerate = form.subject && form.topic;

  const typeColor = { mcq:"#0ea5e9", fill:"#a855f7", tf:"#10b981", short:"#f59e0b" };
  const typeLabel = { mcq:"MCQ", fill:"Fill in Blanks", tf:"True / False", short:"Short Answer" };
  const typeIcon  = { mcq:"◉", fill:"__", tf:"T/F", short:"✎" };

  return (
    <>
      <style>{css}</style>
      <div style={{minHeight:"100vh",background:"#050d1a",position:"relative",overflow:"hidden"}}>

        {/* Grid */}
        <div className="grid-bg" style={{position:"fixed",inset:0,pointerEvents:"none"}} />

        {/* Scan */}
        <div style={{position:"fixed",inset:0,overflow:"hidden",pointerEvents:"none"}}>
          <div className="scan-line" />
        </div>

        {/* Orbs */}
        <div className="orb-1" style={{position:"fixed",top:"5%",left:"10%",width:600,height:600,background:"radial-gradient(circle,rgba(14,165,233,.1) 0%,transparent 65%)",pointerEvents:"none"}} />
        <div className="orb-2" style={{position:"fixed",bottom:"5%",right:"5%",width:480,height:480,background:"radial-gradient(circle,rgba(59,130,246,.08) 0%,transparent 65%)",pointerEvents:"none"}} />

        {/* Neural net */}
        <div style={{position:"fixed",inset:0,pointerEvents:"none"}}>
          <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
            {connections.map((c,i)=>(
              <line key={i} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
                stroke="rgba(99,210,255,.07)" strokeWidth="1" strokeDasharray="4,8"/>
            ))}
          </svg>
          {nodes.map((n,i)=><div key={i} className={`node ${n.c}`} style={{left:n.x,top:n.y}} />)}
        </div>

        {/* Page */}
        <div style={{position:"relative",zIndex:10,maxWidth:1280,margin:"0 auto",padding:"40px 24px 80px"}}>

          {/* Header */}
          <div className="fade-up" style={{marginBottom:36,animationDelay:".05s"}}>
            <div style={{display:"flex",alignItems:"center",gap:16}}>
              <div style={{
                width:56,height:56,borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",
                background:"linear-gradient(135deg,rgba(14,165,233,.2),rgba(59,130,246,.2))",
                border:"1px solid rgba(99,210,255,.25)",boxShadow:"0 0 30px rgba(14,165,233,.2)",fontSize:26,
              }}>📄</div>
              <div>
                <h1 style={{fontSize:26,fontWeight:700,color:"#e8f4ff",letterSpacing:"-.3px",lineHeight:1.2}}>Worksheet Generator</h1>
                <div style={{fontSize:10,letterSpacing:4,color:"rgba(99,210,255,.5)",fontFamily:"'Space Mono',monospace",textTransform:"uppercase",marginTop:4}}>
                  AI-Powered · EduAI Smart Classroom
                </div>
              </div>
            </div>
          </div>

          {/* Layout */}
          <div style={{display:"grid",gap:24,gridTemplateColumns: stage==="done" ? "380px 1fr" : "minmax(0,480px)",justifyContent: stage==="done" ? "stretch" : "center",transition:"grid-template-columns .4s ease"}}>

            {/* ── FORM ── */}
            <div className="glass-card fade-up" style={{display:"flex",flexDirection:"column",animationDelay:".1s"}}>
              <div className="card-header">
                <div style={{fontSize:13,fontWeight:600,color:"#e8f4ff"}}>Worksheet Details</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,.3)",marginTop:3}}>Configure your worksheet settings</div>
              </div>

              <div style={{flex:1,overflowY:"auto",padding:"24px 28px",display:"flex",flexDirection:"column",gap:22}}>

                {/* Subject */}
                <div className="slide-r" style={{animationDelay:".12s"}}>
                  <label className="field-label">Subject</label>
                  <select className="field-input" value={form.subject} onChange={set("subject")}>
                    <option value="" style={{background:"#0a1628"}}>Select subject…</option>
                    {["Mathematics","Science","English","History","Geography","Physics","Chemistry","Biology","Computer Science","Economics","Art","Music"].map(s=>(
                      <option key={s} value={s} style={{background:"#0a1628"}}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Grade */}
                <div className="slide-r" style={{animationDelay:".17s"}}>
                  <label className="field-label">Grade Level</label>
                  <select className="field-input" value={form.grade} onChange={set("grade")}>
                    <option value="" style={{background:"#0a1628"}}>Select grade…</option>
                    {["Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"].map(g=>(
                      <option key={g} value={g} style={{background:"#0a1628"}}>{g}</option>
                    ))}
                  </select>
                </div>

                {/* Topic */}
                <div className="slide-r" style={{animationDelay:".22s"}}>
                  <label className="field-label">Topic</label>
                  <input className="field-input" placeholder="e.g. Photosynthesis, Algebra, World War II…" value={form.topic} onChange={set("topic")} />
                </div>

                {/* Question Count */}
                <div className="slide-r" style={{animationDelay:".26s"}}>
                  <label className="field-label">Number of Questions</label>
                  <div style={{display:"flex",gap:8}}>
                    {["5","10","15","20"].map(n=>(
                      <button key={n} onClick={()=>setForm(f=>({...f,count:n}))} style={{
                        flex:1,padding:"10px 0",borderRadius:8,border:"none",cursor:"pointer",
                        fontSize:13,fontWeight:600,fontFamily:"'Outfit',sans-serif",transition:"all .2s",
                        background: form.count===n ? "rgba(14,165,233,.2)" : "rgba(255,255,255,.04)",
                        color: form.count===n ? "#63d2ff" : "rgba(255,255,255,.35)",
                        borderColor: form.count===n ? "rgba(14,165,233,.4)" : "rgba(99,210,255,.1)",
                        outline: form.count===n ? "1px solid rgba(14,165,233,.4)" : "1px solid rgba(99,210,255,.1)",
                      }}>{n}</button>
                    ))}
                  </div>
                </div>

                {/* Question Types */}
                <div className="slide-r" style={{animationDelay:".30s"}}>
                  <label className="field-label">Question Types</label>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                    {QTYPES.map(qt=>{
                      const active = form.qtypes.includes(qt.key);
                      return (
                        <button key={qt.key} onClick={()=>toggleQType(qt.key)} style={{
                          padding:"12px 10px",borderRadius:10,border:"none",cursor:"pointer",
                          fontFamily:"'Outfit',sans-serif",transition:"all .25s",textAlign:"left",
                          background: active ? `${qt.color}18` : "rgba(255,255,255,.03)",
                          outline: active ? `1px solid ${qt.color}50` : "1px solid rgba(99,210,255,.1)",
                          position:"relative",
                        }}>
                          {active && (
                            <div style={{position:"absolute",top:8,right:8,width:16,height:16,borderRadius:"50%",background:qt.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#fff",fontWeight:700}}>✓</div>
                          )}
                          <div style={{fontSize:16,marginBottom:4}}>{qt.icon === "__" ? <span style={{fontSize:11,fontFamily:"'Space Mono',monospace",letterSpacing:2,color:active?qt.color:"rgba(255,255,255,.3)"}}>___</span> : <span style={{color:active?qt.color:"rgba(255,255,255,.35)"}}>{qt.icon}</span>}</div>
                          <div style={{fontSize:12,fontWeight:600,color: active ? "#e8f4ff" : "rgba(255,255,255,.4)",lineHeight:1.3}}>{qt.label}</div>
                          <div style={{fontSize:10,color: active ? qt.color : "rgba(255,255,255,.25)",marginTop:2,fontFamily:"'Space Mono',monospace"}}>{qt.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                  <div style={{marginTop:8,fontSize:10,color:"rgba(255,255,255,.2)",fontFamily:"'Space Mono',monospace"}}>
                    {form.qtypes.length} type{form.qtypes.length!==1?"s":""} selected · questions will cycle through types
                  </div>
                </div>

              </div>

              {/* CTA */}
              <div style={{padding:"20px 28px",borderTop:"1px solid rgba(99,210,255,.08)"}}>
                {stage==="idle" && (
                  <button className="gen-btn" disabled={!canGenerate} onClick={handleGenerate}>
                    ✦ Generate Worksheet
                  </button>
                )}
                {stage==="generating" && (
                  <div style={{display:"flex",flexDirection:"column",gap:12}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:11,fontFamily:"'Space Mono',monospace"}}>
                      <span style={{color:"rgba(99,210,255,.7)"}}>{genMsg}</span>
                      <span style={{color:"#63d2ff"}}>{progress}%</span>
                    </div>
                    <div style={{height:5,borderRadius:99,background:"rgba(255,255,255,.06)",overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${progress}%`,transition:"width .25s ease",background:"linear-gradient(90deg,#0ea5e9,#3b82f6)",borderRadius:99,boxShadow:"0 0 10px rgba(14,165,233,.5)"}} />
                    </div>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,paddingTop:4}}>
                      <div style={{width:13,height:13,border:"2px solid rgba(14,165,233,.3)",borderTopColor:"#0ea5e9",borderRadius:"50%",animation:"spinRing .7s linear infinite"}} />
                      <span style={{fontSize:11,color:"rgba(255,255,255,.3)",fontFamily:"'Space Mono',monospace"}}>AI is building your worksheet…</span>
                    </div>
                  </div>
                )}
                {stage==="done" && (
                  <button className="gen-btn" onClick={handleReset}>↺ New Worksheet</button>
                )}
              </div>
            </div>

            {/* ── PREVIEW ── */}
            {stage==="done" && output && (
              <div className="glass-card fade-up" style={{display:"flex",flexDirection:"column",animationDelay:".05s"}}>

                {/* Preview header */}
                <div className="card-header" style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:16}}>
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{width:8,height:8,borderRadius:"50%",background:"#22c55e",boxShadow:"0 0 8px #22c55e"}} />
                      <span style={{fontSize:10,color:"rgba(99,210,255,.5)",fontFamily:"'Space Mono',monospace",letterSpacing:1.5,textTransform:"uppercase"}}>Worksheet Preview</span>
                    </div>
                    <div style={{fontSize:15,fontWeight:700,color:"#e8f4ff"}}>{output.title}</div>
                    <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
                      {[output.subject, output.grade, `${output.totalQuestions} Questions`].map(t=>(
                        <span key={t} style={{fontSize:9,padding:"3px 10px",borderRadius:99,background:"rgba(14,165,233,.12)",color:"#63d2ff",border:"1px solid rgba(14,165,233,.2)",fontFamily:"'Space Mono',monospace",letterSpacing:.5}}>{t}</span>
                      ))}
                      {form.qtypes.map(k=>(
                        <span key={k} style={{fontSize:9,padding:"3px 10px",borderRadius:99,background:`${typeColor[k]}15`,color:typeColor[k],border:`1px solid ${typeColor[k]}30`,fontFamily:"'Space Mono',monospace"}}>{typeLabel[k]}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{display:"flex",gap:8,flexShrink:0}}>
                    <button className="action-btn" onClick={handleDownload}>⬇ Download</button>
                    <button className="action-btn" style={{background:"rgba(14,165,233,.12)",color:"#63d2ff",borderColor:"rgba(14,165,233,.25)"}} onClick={handleGenerate}>↻ Regenerate</button>
                  </div>
                </div>

                {/* Student info bar */}
                <div style={{padding:"14px 28px",borderBottom:"1px solid rgba(99,210,255,.07)",display:"flex",gap:24,alignItems:"center",background:"rgba(255,255,255,.015)"}}>
                  {["Name","Date","Score"].map((f,i)=>(
                    <div key={f} style={{display:"flex",alignItems:"center",gap:8,flex: i===0?2:1}}>
                      <span style={{fontSize:10,color:"rgba(99,210,255,.45)",fontFamily:"'Space Mono',monospace",letterSpacing:1,textTransform:"uppercase",flexShrink:0}}>{f}:</span>
                      <div style={{flex:1,borderBottom:"1px solid rgba(99,210,255,.2)",height:16}} />
                    </div>
                  ))}
                </div>

                {/* Questions */}
                <div style={{flex:1,overflowY:"auto",padding:"24px 28px",display:"flex",flexDirection:"column",gap:20,maxHeight:"calc(100vh - 320px)"}}>
                  {output.questions.map((q,qi)=>{
                    const c = typeColor[q.type];
                    return (
                      <div key={qi} className="ws-question" style={{animationDelay:`${qi*.04}s`,padding:"18px 20px",borderRadius:14,background:"rgba(255,255,255,.025)",border:`1px solid rgba(255,255,255,.07)`,borderLeft:`3px solid ${c}60`}}>
                        {/* Q number + type badge */}
                        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                          <div style={{width:28,height:28,borderRadius:8,background:`${c}20`,border:`1px solid ${c}40`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:c,fontFamily:"'Space Mono',monospace",flexShrink:0}}>
                            {q.num}
                          </div>
                          <span style={{fontSize:9,padding:"2px 8px",borderRadius:99,background:`${c}15`,color:c,border:`1px solid ${c}25`,fontFamily:"'Space Mono',monospace",letterSpacing:.5}}>{typeLabel[q.type]}</span>
                        </div>

                        {/* MCQ */}
                        {q.type==="mcq" && (
                          <>
                            <p style={{fontSize:13,color:"rgba(255,255,255,.8)",lineHeight:1.6,marginBottom:14}}>{q.question}</p>
                            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                              {q.options.map((opt,oi)=>(
                                <div key={oi} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:9,background:"rgba(255,255,255,.03)",border:"1px solid rgba(99,210,255,.1)"}}>
                                  <div className="option-bubble">{["A","B","C","D"][oi]}</div>
                                  <span style={{fontSize:12,color:"rgba(255,255,255,.6)"}}>{opt}</span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}

                        {/* Fill in blanks */}
                        {q.type==="fill" && (
                          <p style={{fontSize:13,color:"rgba(255,255,255,.75)",lineHeight:2}}>
                            {q.sentence.split("________").map((part,pi,arr)=>(
                              <span key={pi}>
                                {part}
                                {pi<arr.length-1 && (
                                  <span className="fill-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                                )}
                              </span>
                            ))}
                          </p>
                        )}

                        {/* True / False */}
                        {q.type==="tf" && (
                          <>
                            <p style={{fontSize:13,color:"rgba(255,255,255,.8)",lineHeight:1.6,marginBottom:14}}>{q.statement}</p>
                            <div style={{display:"flex",gap:12}}>
                              {["True","False"].map(tf=>(
                                <div key={tf} className="tf-pill">
                                  <div className="tf-circle" style={{borderColor: tf==="True"?"rgba(16,185,129,.5)":"rgba(239,68,68,.4)"}} />
                                  <span style={{color: tf==="True"?"rgba(16,185,129,.7)":"rgba(239,68,68,.6)",fontSize:12,fontWeight:600}}>{tf}</span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}

                        {/* Short Answer */}
                        {q.type==="short" && (
                          <>
                            <p style={{fontSize:13,color:"rgba(255,255,255,.8)",lineHeight:1.6,marginBottom:14}}>{q.question}</p>
                            <div style={{display:"flex",flexDirection:"column",gap:7}}>
                              {[1,2,3].map(l=>(
                                <div key={l} style={{borderBottom:"1px solid rgba(99,210,255,.15)",height:24,width:"100%"}} />
                              ))}
                            </div>
                          </>
                        )}

                      </div>
                    );
                  })}

                  {/* Footer note */}
                  <div style={{marginTop:4,padding:"14px 18px",borderRadius:12,background:"rgba(14,165,233,.06)",border:"1px solid rgba(14,165,233,.15)",display:"flex",gap:10,alignItems:"flex-start"}}>
                    <span style={{fontSize:16}}>💡</span>
                    <div>
                      <div style={{fontSize:10,fontWeight:700,color:"#63d2ff",marginBottom:4,fontFamily:"'Space Mono',monospace"}}>Teacher Note</div>
                      <p style={{fontSize:11,lineHeight:1.6,color:"rgba(255,255,255,.4)"}}>Review questions before distributing. Click <strong style={{color:"rgba(255,255,255,.6)"}}>Download</strong> to save as a text file, or use your browser's print function for a clean printed copy.</p>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>

        {/* Status bar */}
        <div className="no-print" style={{position:"fixed",bottom:0,left:0,right:0,zIndex:20,padding:"10px 28px",borderTop:"1px solid rgba(99,210,255,.07)",background:"rgba(5,13,26,.9)",backdropFilter:"blur(12px)",display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:6,height:6,borderRadius:"50%",background:"#22c55e",boxShadow:"0 0 8px #22c55e"}} />
          <span style={{fontSize:10,color:"rgba(255,255,255,.2)",fontFamily:"'Space Mono',monospace",letterSpacing:.5}}>
            AI Systems Online · 99.9% Uptime · EduAI Smart Classroom
          </span>
        </div>

      </div>
    </>
  );
}