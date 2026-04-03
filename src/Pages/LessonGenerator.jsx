import { useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Outfit', sans-serif; }

  @keyframes fadeUp     { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideRight { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
  @keyframes floatOrb   { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-40px) scale(1.05)} 66%{transform:translate(-20px,20px) scale(.97)} }
  @keyframes gridPulse  { 0%,100%{opacity:.03} 50%{opacity:.07} }
  @keyframes scanLine   { from{transform:translateY(-100%)} to{transform:translateY(100vh)} }
  @keyframes spinRing   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes nodeFloat  { 0%,100%{transform:translateY(0);opacity:.6} 50%{transform:translateY(-8px);opacity:1} }

  .fade-up  { animation: fadeUp .55s ease both; }
  .slide-r  { animation: slideRight .45s ease both; }

  .grid-bg {
    background-image:
      linear-gradient(rgba(99,210,255,.04) 1px,transparent 1px),
      linear-gradient(90deg,rgba(99,210,255,.04) 1px,transparent 1px);
    background-size: 48px 48px;
    animation: gridPulse 5s ease-in-out infinite;
  }
  .scan-line {
    position:absolute; left:0; right:0; height:1px;
    background:linear-gradient(90deg,transparent,rgba(99,210,255,.12),transparent);
    animation: scanLine 9s linear infinite;
  }
  .orb-1 { animation: floatOrb 12s ease-in-out infinite; }
  .orb-2 { animation: floatOrb 15s ease-in-out infinite 4s; }

  .node { position:absolute; width:6px; height:6px; border-radius:50%; background:rgba(99,210,255,.5); box-shadow:0 0 8px rgba(99,210,255,.6); }
  .n0 { animation: nodeFloat 3s ease-in-out 0s infinite; }
  .n1 { animation: nodeFloat 3s ease-in-out .5s infinite; }
  .n2 { animation: nodeFloat 3s ease-in-out 1s infinite; }
  .n3 { animation: nodeFloat 3s ease-in-out 1.5s infinite; }
  .n4 { animation: nodeFloat 3s ease-in-out .8s infinite; }
  .n5 { animation: nodeFloat 3s ease-in-out 1.2s infinite; }
  .n6 { animation: nodeFloat 3s ease-in-out .3s infinite; }

  .glass-card {
    background: rgba(8,20,40,.88);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(99,210,255,.12);
    border-radius: 20px;
    box-shadow: 0 40px 80px rgba(0,0,0,.55), 0 0 0 1px rgba(99,210,255,.04) inset;
  }
  .card-header {
    padding: 22px 28px;
    border-bottom: 1px solid rgba(99,210,255,.08);
    background: linear-gradient(135deg,rgba(14,165,233,.07),transparent);
    border-radius: 20px 20px 0 0;
  }

  .field-label {
    display:block; font-size:11px; letter-spacing:1.5px;
    text-transform:uppercase; color:rgba(99,210,255,.55);
    font-family:'Space Mono',monospace; margin-bottom:8px; font-weight:700;
  }
  .field-input {
    width:100%; padding:13px 16px;
    background:rgba(255,255,255,.04);
    border:1px solid rgba(99,210,255,.15); border-radius:10px;
    color:#e8f4ff; font-size:14px; font-family:'Outfit',sans-serif;
    outline:none; transition:all .3s ease;
  }
  .field-input:focus {
    background:rgba(99,210,255,.07);
    border-color:rgba(99,210,255,.5);
    box-shadow:0 0 0 3px rgba(99,210,255,.08),0 0 20px rgba(99,210,255,.1);
  }
  .field-input::placeholder { color:rgba(255,255,255,.2); }
  textarea.field-input { resize:vertical; min-height:84px; line-height:1.6; }
  select.field-input { cursor:pointer; }

  .dur-btn {
    flex:1; padding:10px 0; border-radius:8px; border:none;
    cursor:pointer; font-size:13px; font-weight:600;
    transition:all .2s; font-family:'Outfit',sans-serif;
  }

  .gen-btn {
    width:100%; padding:15px; border:none; border-radius:10px;
    color:#fff; font-size:14px; font-weight:600; font-family:'Outfit',sans-serif;
    letter-spacing:1px; text-transform:uppercase; cursor:pointer;
    background:linear-gradient(135deg,#0ea5e9,#06b6d4,#3b82f6);
    background-size:200% auto; transition:all .3s ease;
    position:relative; overflow:hidden;
  }
  .gen-btn:hover:not(:disabled) {
    background-position:right center;
    box-shadow:0 8px 30px rgba(14,165,233,.4);
    transform:translateY(-1px);
  }
  .gen-btn:active:not(:disabled) { transform:translateY(0); }
  .gen-btn:disabled { opacity:.5; cursor:not-allowed; }

  .out-tab {
    cursor:pointer; border:none; font-family:'Outfit',sans-serif;
    background:transparent; transition:all .2s ease;
    padding:10px 16px; font-size:12px; font-weight:600;
    border-bottom:2px solid transparent; white-space:nowrap;
    letter-spacing:.4px;
  }
  .out-tab:hover { color:rgba(255,255,255,.6) !important; }

  .action-btn {
    cursor:pointer; border-radius:8px; padding:7px 14px;
    font-size:11px; font-family:'Space Mono',monospace;
    transition:all .2s; letter-spacing:.3px;
    background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08);
    color:rgba(255,255,255,.4);
  }
  .action-btn:hover { background:rgba(14,165,233,.15); color:#63d2ff; border-color:rgba(14,165,233,.3); }

  .step-row { transition:transform .2s,box-shadow .2s; }
  .step-row:hover { transform:translateX(4px); }

  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-track { background:transparent; }
  ::-webkit-scrollbar-thumb { background:rgba(99,210,255,.15); border-radius:2px; }
`;

const connections = [
  { x1:"15%",y1:"20%",x2:"35%",y2:"40%" },
  { x1:"35%",y1:"40%",x2:"60%",y2:"25%" },
  { x1:"60%",y1:"25%",x2:"80%",y2:"55%" },
  { x1:"35%",y1:"40%",x2:"55%",y2:"65%" },
  { x1:"55%",y1:"65%",x2:"75%",y2:"80%" },
  { x1:"20%",y1:"70%",x2:"55%",y2:"65%" },
];
const nodes = [
  {x:"15%",y:"20%",c:"n0"},{x:"35%",y:"40%",c:"n1"},{x:"60%",y:"25%",c:"n2"},
  {x:"80%",y:"55%",c:"n3"},{x:"55%",y:"65%",c:"n4"},{x:"20%",y:"70%",c:"n5"},{x:"75%",y:"80%",c:"n6"},
];

function generateMockLesson(form) {
  const subj = form.subject || "Science";
  const topic = form.topic || "Photosynthesis";
  const grade = form.grade || "Grade 7";
  const duration = form.duration || "45";
  const obj = form.objective || "Understand the process of photosynthesis";
  return {
    lessonPlan: {
      title:`${topic} — ${subj} Lesson Plan`,
      grade, duration:`${duration} min`,
      objective:obj,
      overview:`This lesson introduces students to ${topic} in ${subj} for ${grade}. Students will explore key concepts through direct instruction, guided inquiry, and hands-on activities designed to build conceptual understanding and critical thinking.`,
      materials:["Whiteboard & markers","Printed handouts","Lab notebooks","Digital projector","Reference textbooks"],
      standards:[`${subj} Core Standard 7.2`,"Critical Thinking & Inquiry","Collaborative Learning Objective"],
    },
    teachingSteps:[
      {phase:"Warm-Up",time:"5 min",icon:"🔥",color:"#f59e0b",desc:`Begin with a thought-provoking question: "What do you already know about ${topic}?" Allow 2 min to write, then share with a partner.`},
      {phase:"Direct Instruction",time:"12 min",icon:"📣",color:"#0ea5e9",desc:`Introduce core concepts of ${topic} using visual aids and diagrams. Present key vocabulary using the think-aloud strategy.`},
      {phase:"Guided Practice",time:"10 min",icon:"🤝",color:"#a855f7",desc:`Walk students through 2–3 worked examples together. Use gradual release: teacher models → students follow → attempt with support.`},
      {phase:"Independent Practice",time:"12 min",icon:"✏️",color:"#10b981",desc:`Students complete practice problems independently. Circulate for targeted feedback and encourage metacognitive self-checking.`},
      {phase:"Closure & Review",time:"6 min",icon:"🎯",color:"#ec4899",desc:`Summarise key takeaways with "3-2-1" exit strategy: 3 things learned, 2 connections, 1 question remaining.`},
    ],
    activities:[
      {title:"Think-Pair-Share",type:"Discussion",icon:"💬",color:"#0ea5e9",desc:`Pose an open-ended question about ${topic}. Think (1 min) → pair to discuss (2 min) → share with class.`},
      {title:"Concept Mapping",type:"Visual",icon:"🗺️",color:"#a855f7",desc:`Students create a visual map linking key terms. Provide a starter template with 3–4 anchor nodes.`},
      {title:"Mini Lab",type:"Hands-On",icon:"🔬",color:"#10b981",desc:`8-minute investigation: students test a hypothesis related to ${topic} and record in lab notebooks.`},
      {title:"Kahoot! Quiz",type:"Interactive",icon:"🎮",color:"#f59e0b",desc:`10-question quiz covering lesson vocabulary and concepts to identify gaps before homework.`},
    ],
    homework:[
      {title:"Reading Reflection",due:"Next class",icon:"📖",color:"#0ea5e9",desc:`Read pages 42–48 on ${topic}. Write a half-page reflection: "What surprised you? What real-life connections can you make?"`},
      {title:"Practice Problem Set",due:"Next class",icon:"📝",color:"#a855f7",desc:`Complete worksheet problems 1–10. Show all work, applying today's guided-practice concepts.`},
      {title:"Creative Extension",due:"End of week",icon:"🌟",color:"#f59e0b",desc:`Optional: create a short video, poster, or comic strip explaining ${topic} to a younger student.`},
    ],
  };
}

const TABS = [
  {key:"plan",      label:"Lesson Plan",    icon:"📋",color:"#0ea5e9"},
  {key:"steps",     label:"Teaching Steps", icon:"👣",color:"#a855f7"},
  {key:"activities",label:"Activities",     icon:"🎯",color:"#10b981"},
  {key:"homework",  label:"Homework",       icon:"🏠",color:"#f59e0b"},
];

export default function LessonGenerator() {
  const [form, setForm]       = useState({subject:"",grade:"",topic:"",duration:"",objective:""});
  const [stage, setStage]     = useState("idle");
  const [progress, setProgress] = useState(0);
  const [output, setOutput]   = useState(null);
  const [activeTab, setActiveTab] = useState("plan");
  const [copied, setCopied]   = useState(false);
  const [genMsg, setGenMsg]   = useState("");

  const msgs = ["Analysing learning objectives…","Structuring curriculum flow…","Crafting teaching strategies…","Designing activity ideas…","Finalising homework tasks…"];

  const handleGenerate = () => {
    if (!form.subject || !form.topic) return;
    setStage("generating"); setProgress(0);
    let p=0, mi=0; setGenMsg(msgs[0]);
    const t = setInterval(() => {
      p += Math.random()*14+5;
      if (p>=100) {
        clearInterval(t); setProgress(100);
        setTimeout(() => { setOutput(generateMockLesson(form)); setStage("done"); setActiveTab("plan"); },400);
      } else {
        const ni = Math.min(Math.floor(p/22),msgs.length-1);
        if (ni!==mi) { mi=ni; setGenMsg(msgs[ni]); }
        setProgress(Math.floor(p));
      }
    },180);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(output,null,2))
      .then(() => { setCopied(true); setTimeout(()=>setCopied(false),2000); });
  };

  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));

  return (
    <>
      <style>{css}</style>
      <div style={{minHeight:"100vh",background:"#050d1a",position:"relative",overflow:"hidden"}}>

        {/* Grid */}
        <div className="grid-bg" style={{position:"fixed",inset:0,pointerEvents:"none"}} />

        {/* Scan line */}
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
          {nodes.map((n,i)=>(
            <div key={i} className={`node ${n.c}`} style={{left:n.x,top:n.y}} />
          ))}
        </div>

        {/* Content */}
        <div style={{position:"relative",zIndex:10,maxWidth:1200,margin:"0 auto",padding:"40px 24px 60px"}}>

          {/* ── HEADER ── */}
          <div className="fade-up" style={{marginBottom:36,animationDelay:".05s"}}>
            <div style={{display:"flex",alignItems:"center",gap:16}}>
              <div style={{
                width:56,height:56,borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",
                background:"linear-gradient(135deg,rgba(14,165,233,.2),rgba(59,130,246,.2))",
                border:"1px solid rgba(99,210,255,.25)",
                boxShadow:"0 0 30px rgba(14,165,233,.2)",fontSize:26,
              }}>📘</div>
              <div>
                <h1 style={{fontSize:26,fontWeight:700,color:"#e8f4ff",letterSpacing:"-.3px",lineHeight:1.2}}>Lesson Generator</h1>
                <div style={{fontSize:10,letterSpacing:4,color:"rgba(99,210,255,.5)",fontFamily:"'Space Mono',monospace",textTransform:"uppercase",marginTop:4}}>
                  AI-Powered · EduAI Smart Classroom
                </div>
              </div>
            </div>
          </div>

          {/* ── LAYOUT ── */}
          <div style={{display:"grid",gap:24,gridTemplateColumns: stage==="done" ? "380px 1fr" : "minmax(0,480px)",justifyContent: stage==="done" ? "stretch" : "center",transition:"grid-template-columns .4s ease"}}>

            {/* ── FORM CARD ── */}
            <div className="glass-card fade-up" style={{display:"flex",flexDirection:"column",animationDelay:".1s"}}>

              <div className="card-header">
                <div style={{fontSize:13,fontWeight:600,color:"#e8f4ff"}}>Lesson Details</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,.3)",marginTop:3}}>Fill in the fields to generate your lesson</div>
              </div>

              <div style={{flex:1,overflowY:"auto",padding:"24px 28px",display:"flex",flexDirection:"column",gap:20}}>

                {/* Subject */}
                <div className="slide-r" style={{animationDelay:".12s"}}>
                  <label className="field-label">Subject</label>
                  <input className="field-input" placeholder="e.g. Biology, Mathematics, History…" value={form.subject} onChange={set("subject")} />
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
                  <input className="field-input" placeholder="e.g. Photosynthesis, Quadratic Equations…" value={form.topic} onChange={set("topic")} />
                </div>

                {/* Duration */}
                <div className="slide-r" style={{animationDelay:".27s"}}>
                  <label className="field-label">Duration (minutes)</label>
                  <div style={{display:"flex",gap:8,marginBottom:8}}>
                    {["30","45","60","90"].map(d=>(
                      <button key={d} className="dur-btn" onClick={()=>setForm(f=>({...f,duration:d}))} style={{
                        background: form.duration===d ? "rgba(14,165,233,.2)" : "rgba(255,255,255,.04)",
                        color: form.duration===d ? "#63d2ff" : "rgba(255,255,255,.35)",
                        border: form.duration===d ? "1px solid rgba(14,165,233,.4)" : "1px solid rgba(99,210,255,.1)",
                      }}>{d}</button>
                    ))}
                  </div>
                  <input className="field-input" type="number" placeholder="Or enter custom…" value={form.duration} onChange={set("duration")} />
                </div>

                {/* Objective */}
                <div className="slide-r" style={{animationDelay:".32s"}}>
                  <label className="field-label">Learning Objective</label>
                  <textarea className="field-input" placeholder="e.g. Students will be able to explain the process of photosynthesis…" value={form.objective} onChange={set("objective")} />
                </div>

              </div>

              {/* CTA */}
              <div style={{padding:"20px 28px",borderTop:"1px solid rgba(99,210,255,.08)"}}>

                {stage==="idle" && (
                  <button className="gen-btn" disabled={!form.subject||!form.topic} onClick={handleGenerate}>
                    ✦ Generate Lesson Plan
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
                      <span style={{fontSize:11,color:"rgba(255,255,255,.3)",fontFamily:"'Space Mono',monospace"}}>AI is building your lesson…</span>
                    </div>
                  </div>
                )}

                {stage==="done" && (
                  <button className="gen-btn" onClick={()=>{setStage("idle");setOutput(null);setForm({subject:"",grade:"",topic:"",duration:"",objective:""});}}>
                    ↺ Generate New Lesson
                  </button>
                )}

              </div>
            </div>

            {/* ── OUTPUT CARD ── */}
            {stage==="done" && output && (
              <div className="glass-card fade-up" style={{display:"flex",flexDirection:"column",animationDelay:".05s"}}>

                {/* Output header */}
                <div className="card-header" style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12}}>
                  <div>
                    <div style={{fontSize:14,fontWeight:700,color:"#e8f4ff"}}>{output.lessonPlan.title}</div>
                    <div style={{display:"flex",gap:8,marginTop:8}}>
                      {[output.lessonPlan.grade,output.lessonPlan.duration].map(t=>(
                        <span key={t} style={{
                          fontSize:9,padding:"3px 10px",borderRadius:99,
                          background:"rgba(14,165,233,.12)",color:"#63d2ff",
                          border:"1px solid rgba(14,165,233,.2)",fontFamily:"'Space Mono',monospace",
                          letterSpacing:.5,
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{display:"flex",gap:8,flexShrink:0}}>
                    <button className="action-btn" onClick={handleCopy}>{copied?"✓ Copied!":"⎘ Copy All"}</button>
                    <button className="action-btn" style={{background:"rgba(14,165,233,.12)",color:"#63d2ff",borderColor:"rgba(14,165,233,.25)"}}>⬇ Export</button>
                  </div>
                </div>

                {/* Tabs */}
                <div style={{display:"flex",gap:0,padding:"0 20px",borderBottom:"1px solid rgba(99,210,255,.08)"}}>
                  {TABS.map(t=>(
                    <button key={t.key} className="out-tab" onClick={()=>setActiveTab(t.key)} style={{
                      color: activeTab===t.key ? t.color : "rgba(255,255,255,.28)",
                      borderBottom: activeTab===t.key ? `2px solid ${t.color}` : "2px solid transparent",
                    }}>
                      <span style={{marginRight:6}}>{t.icon}</span>{t.label}
                    </button>
                  ))}
                </div>

                {/* Tab body */}
                <div style={{flex:1,overflowY:"auto",padding:"24px 28px",maxHeight:"calc(100vh - 300px)"}}>

                  {/* ── PLAN ── */}
                  {activeTab==="plan" && (
                    <div className="fade-up" style={{display:"flex",flexDirection:"column",gap:20}}>

                      <div style={{padding:"18px 20px",borderRadius:14,background:"rgba(14,165,233,.07)",border:"1px solid rgba(14,165,233,.15)"}}>
                        <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#63d2ff",fontFamily:"'Space Mono',monospace",marginBottom:10}}>Overview</div>
                        <p style={{fontSize:13,lineHeight:1.7,color:"rgba(255,255,255,.65)"}}>{output.lessonPlan.overview}</p>
                      </div>

                      <div>
                        <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"rgba(99,210,255,.5)",fontFamily:"'Space Mono',monospace",marginBottom:10}}>Learning Objective</div>
                        <div style={{display:"flex",gap:12,padding:"14px 18px",borderRadius:12,background:"rgba(16,185,129,.07)",border:"1px solid rgba(16,185,129,.2)",alignItems:"flex-start"}}>
                          <span style={{fontSize:18,marginTop:1}}>🎯</span>
                          <p style={{fontSize:13,lineHeight:1.7,color:"rgba(255,255,255,.7)"}}>{output.lessonPlan.objective}</p>
                        </div>
                      </div>

                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
                        {[
                          {label:"Materials Needed",items:output.lessonPlan.materials,dot:"#0ea5e9"},
                          {label:"Standards Aligned",items:output.lessonPlan.standards,dot:"#a855f7"},
                        ].map(col=>(
                          <div key={col.label}>
                            <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"rgba(99,210,255,.5)",fontFamily:"'Space Mono',monospace",marginBottom:10}}>{col.label}</div>
                            <div style={{display:"flex",flexDirection:"column",gap:6}}>
                              {col.items.map((m,i)=>(
                                <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 14px",borderRadius:9,background:"rgba(255,255,255,.03)",border:"1px solid rgba(99,210,255,.08)"}}>
                                  <div style={{width:5,height:5,borderRadius:"50%",background:col.dot,boxShadow:`0 0 6px ${col.dot}`,flexShrink:0}} />
                                  <span style={{fontSize:12,color:"rgba(255,255,255,.6)"}}>{m}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>
                  )}

                  {/* ── STEPS ── */}
                  {activeTab==="steps" && (
                    <div className="fade-up" style={{display:"flex",flexDirection:"column",gap:14}}>
                      {output.teachingSteps.map((s,i)=>(
                        <div key={i} className="step-row" style={{display:"flex",gap:16,padding:"16px 18px",borderRadius:14,background:"rgba(255,255,255,.03)",border:"1px solid rgba(99,210,255,.08)"}}>
                          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,flexShrink:0}}>
                            <div style={{width:42,height:42,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",background:`${s.color}18`,border:`1px solid ${s.color}35`,fontSize:20}}>{s.icon}</div>
                            {i<output.teachingSteps.length-1 && (
                              <div style={{width:2,flex:1,minHeight:20,borderRadius:99,background:`linear-gradient(180deg,${s.color}40,transparent)`}} />
                            )}
                          </div>
                          <div style={{flex:1}}>
                            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                              <span style={{fontSize:13,fontWeight:700,color:"#e8f4ff"}}>{s.phase}</span>
                              <span style={{fontSize:9,padding:"3px 10px",borderRadius:99,background:`${s.color}18`,color:s.color,border:`1px solid ${s.color}30`,fontFamily:"'Space Mono',monospace"}}>{s.time}</span>
                            </div>
                            <p style={{fontSize:13,lineHeight:1.65,color:"rgba(255,255,255,.55)"}}>{s.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* ── ACTIVITIES ── */}
                  {activeTab==="activities" && (
                    <div className="fade-up" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:16}}>
                      {output.activities.map((a,i)=>(
                        <div key={i} style={{padding:"18px 20px",borderRadius:14,background:`rgba(${a.color==="0ea5e9"?"14,165,233":a.color==="a855f7"?"168,85,247":a.color==="10b981"?"16,185,129":"245,158,11"},.07)`,border:`1px solid ${a.color}28`}}>
                          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                            <div style={{width:40,height:40,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",background:`${a.color}1e`,fontSize:20}}>{a.icon}</div>
                            <div>
                              <div style={{fontSize:13,fontWeight:700,color:"#e8f4ff"}}>{a.title}</div>
                              <span style={{fontSize:9,padding:"2px 8px",borderRadius:99,background:`${a.color}20`,color:a.color,fontFamily:"'Space Mono',monospace"}}>{a.type}</span>
                            </div>
                          </div>
                          <p style={{fontSize:12,lineHeight:1.65,color:"rgba(255,255,255,.55)"}}>{a.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* ── HOMEWORK ── */}
                  {activeTab==="homework" && (
                    <div className="fade-up" style={{display:"flex",flexDirection:"column",gap:14}}>
                      {output.homework.map((h,i)=>(
                        <div key={i} style={{display:"flex",gap:16,padding:"16px 18px",borderRadius:14,background:"rgba(255,255,255,.03)",border:`1px solid ${h.color}20`}}>
                          <div style={{width:42,height:42,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",background:`${h.color}18`,border:`1px solid ${h.color}30`,fontSize:20,flexShrink:0}}>{h.icon}</div>
                          <div style={{flex:1}}>
                            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                              <span style={{fontSize:13,fontWeight:700,color:"#e8f4ff"}}>{h.title}</span>
                              <span style={{fontSize:9,padding:"3px 10px",borderRadius:99,background:`${h.color}15`,color:h.color,border:`1px solid ${h.color}25`,fontFamily:"'Space Mono',monospace"}}>Due: {h.due}</span>
                            </div>
                            <p style={{fontSize:13,lineHeight:1.65,color:"rgba(255,255,255,.55)"}}>{h.desc}</p>
                          </div>
                        </div>
                      ))}
                      <div style={{display:"flex",gap:12,padding:"14px 18px",borderRadius:14,background:"rgba(245,158,11,.07)",border:"1px solid rgba(245,158,11,.2)",marginTop:4,alignItems:"flex-start"}}>
                        <span style={{fontSize:18}}>💡</span>
                        <div>
                          <div style={{fontSize:11,fontWeight:700,color:"#f59e0b",marginBottom:5,fontFamily:"'Space Mono',monospace"}}>Teacher Tip</div>
                          <p style={{fontSize:12,lineHeight:1.6,color:"rgba(255,255,255,.45)"}}>Send homework details via your LMS before end of class. Allow 2 minutes for student questions.</p>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}

          </div>
        </div>

        {/* Status bar */}
        <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:20,padding:"10px 28px",borderTop:"1px solid rgba(99,210,255,.07)",background:"rgba(5,13,26,.85)",backdropFilter:"blur(12px)",display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:6,height:6,borderRadius:"50%",background:"#22c55e",boxShadow:"0 0 8px #22c55e"}} />
          <span style={{fontSize:10,color:"rgba(255,255,255,.2)",fontFamily:"'Space Mono',monospace",letterSpacing:.5}}>
            AI Systems Online · 99.9% Uptime · EduAI Smart Classroom
          </span>
        </div>

      </div>
    </>
  );
}