(() => {
const data=window.PORTFOLIO, params=new URLSearchParams(location.search), slideCount=7;
let lang=params.get('lang')==='zh'?'zh':params.get('lang')==='en'?'en':read('honghu-language','en');
let view=read('honghu-view','research'), step=0, slide=Math.max(0,Math.min(slideCount-1,Number(params.get('slide'))||0));
const file=location.pathname.split('/').pop()||'index.html';
const project=data.projects.find(p=>file===p.id+'.html');
const isInterview=file==='interview.html';
const app=document.getElementById('app');
function read(k,fallback){try{return localStorage.getItem(k)||fallback}catch{return fallback}}
function store(k,v){try{localStorage.setItem(k,v)}catch{}}
const t=()=>data.ui[lang], text=o=>o[lang], arrow='<span aria-hidden="true">↗</span>';
function href(page='',anchor=''){return `${page||'index.html'}?lang=${lang}${anchor?'#'+anchor:''}`}
const icon={eye:'<circle cx="12" cy="12" r="4"/><path d="M2 12Q12-1 22 12Q12 25 2 12Z"/>',brain:'<path d="M8 4Q2 3 4 10Q0 16 7 19Q7 23 12 19Q17 23 17 18Q24 16 20 10Q22 4 16 4Q12 0 8 4ZM12 5v14M6 9l4 2M18 9l-4 2M6 15l4-1M18 15l-4-1"/>',loop:'<path d="M19 8A8 8 0 1 0 19 17M19 3v6h-6M8 12h8M12 8v8"/>'};
function smallIcon(k){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">${icon[k]}</svg>`}
function header(){return `<header class="site-header"><div class="wrap header-inner"><a class="brand" href="${href()}"><img class="brand-mark" src="assets/mark.svg" alt=""><span>${t().name}<small>${t().brand}</small></span></a><button class="menu-toggle" aria-label="${t().menu}" aria-expanded="false">☰</button><nav class="nav" aria-label="${lang==='zh'?'主导航':'Main navigation'}"><a href="${href('','work')}">${t().work}</a><a href="${href('','publications')}">${t().publications}</a><a href="${href('','background')}">${t().background}</a><a href="${href('','contact')}">${t().contact}</a></nav><button class="language" aria-label="${lang==='en'?'切换为中文':'Switch to English'}">${lang==='en'?'EN / 中文':'中文 / EN'}</button></div></header>`}
function footer(){return `<footer class="wrap footer"><span>© 2026 ${t().footer} <span aria-hidden="true">·</span> ${t().updated}</span><div class="footer-links"><a href="${data.scholar}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a><a href="${data.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="${data.researchgate}" target="_blank" rel="noopener noreferrer">ResearchGate ↗</a><a href="assets/Hong_Hu_CV_EN.pdf" download>${t().downloadEN} ↓</a><a href="assets/Hong_Hu_CV_ZH.pdf" download>${t().downloadZH} ↓</a></div></footer>`}
function contact(){return `<section class="contact-section" id="contact"><div class="wrap contact-inner"><div><h2>${t().contactTitle}</h2><p>${t().contactText}</p></div><div><a class="contact-email" href="mailto:${data.email}">${data.email}</a><div class="contact-buttons"><a href="${data.scholar}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a><a href="${data.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><button data-copy>${t().copy}</button><a href="mailto:${data.email}">${t().emailAction}</a><a href="${data.researchgate}" target="_blank" rel="noopener noreferrer">ResearchGate ↗</a></div></div></div></section>`}
function visual(p,extra=''){
 let art='',label='';
 if(p.kind==='agent'){
  label='PERCEPTION → REASONING → FEEDBACK';
  let circles='';for(let r=0;r<4;r++)for(let c=0;c<6;c++){const k=(r*7+c*3)%5;circles+=`<circle cx="${51+c*19}" cy="${91+r*24}" r="6.7" fill="${['#e0e7cf','#b3cda5','#7fa887','#427a63','#c8d4b2'][k]}" stroke="#779879" stroke-width=".6"/>`}
  art=`<defs><marker id="arr-agent" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L8 4L0 8" fill="none" stroke="#6c9272"/></marker></defs><rect x="29" y="67" width="139" height="123" rx="11" fill="#fbfcf7" stroke="#b4c7ad"/>${circles}<path d="M174 128H219M320 128H363" stroke="#6c9272" fill="none" marker-end="url(#arr-agent)"/><rect x="226" y="83" width="88" height="89" rx="16" fill="#174f43"/><path d="M247 113h45M247 127h29M247 141h39" stroke="#c9dfbd" stroke-width="3"/><circle cx="402" cy="128" r="34" fill="#fff" stroke="#a0bca1"/><path d="M388 133l11-19 15 11-7 17-19-9Z" fill="#bad1b1" stroke="#648b6e"/><path d="M400 168V205H100v-9" fill="none" stroke="#8fa78d" stroke-dasharray="4 4" marker-end="url(#arr-agent)"/><text x="99" y="59" text-anchor="middle">IMAGES & HISTORY</text><text x="270" y="71" text-anchor="middle">AGENT</text><text x="402" y="77" text-anchor="middle">EXPERIMENT</text><text x="249" y="220" text-anchor="middle" font-size="8">OBSERVATION RETURNS TO THE NEXT CYCLE</text>`;
 }else if(p.kind==='atoms'){
  label='CONFIGURATIONS → SPECTRA → PROBABILITIES';
  let atoms='';for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=50+c*22+r*9,y=87+r*27-c*4;if(c<4)atoms+=`<path d="M${x} ${y}l22 -4" stroke="#b1c7b4"/>`;if(r<3)atoms+=`<path d="M${x} ${y}l9 27" stroke="#b1c7b4"/>`;atoms+=`<circle cx="${x}" cy="${y}" r="6" fill="${['#9abc9a','#174f43','#b6bd95'][(r+c*2)%3]}" stroke="#fff" stroke-width="1.5"/>`}
  art=`${atoms}<path d="M191 130h29M336 130h25" stroke="#9db49b"/><text x="201" y="124">→</text><text x="343" y="124">→</text><rect x="232" y="68" width="97" height="120" rx="5" fill="#fafcf6" stroke="#bdceba"/><path d="M244 167h72M244 167V87" stroke="#c7d1bd"/><path d="M246 158c12 0 11-48 24-42s12 30 19 22 10-20 25-19" fill="none" stroke="#2e705b" stroke-width="2"/><path d="M246 160c10 0 15-44 25-43s12 26 18 22 12-20 25-18" fill="none" stroke="#a5b879" stroke-width="1.5" stroke-dasharray="3 3"/><g fill="#366e57"><rect x="375" y="145" width="10" height="30" rx="2"/><rect x="392" y="119" width="10" height="56" rx="2"/><rect x="409" y="94" width="10" height="81" rx="2"/><rect x="426" y="135" width="10" height="40" rx="2"/></g><path d="M366 177h77" stroke="#a5b99e"/><text x="108" y="212" text-anchor="middle">CANDIDATE STRUCTURES</text><text x="281" y="212" text-anchor="middle">MULTI-EDGE XANES</text><text x="405" y="212" text-anchor="middle">POSTERIOR</text>`;
 }else if(p.kind==='period'){
  label='PERIODIC STRUCTURE × EXOGENOUS CONTEXT';let grid='';for(let r=0;r<5;r++)for(let c=0;c<7;c++)grid+=`<rect x="${220+c*17}" y="${78+r*22}" width="14" height="19" rx="2" fill="${['#d7e3ca','#a3c39a','#457e63','#749e78','#bacfa9'][(c+r)%5]}"/>`;
  art=`<path d="M30 128c9-55 17-55 25 0s17 55 26 0 17-55 26 0 17 55 26 0 17-55 26 0" fill="none" stroke="#356d55" stroke-width="2.5"/><path d="M32 182h133" stroke="#afbea2"/><path d="M178 130h24" stroke="#a1b696"/><text x="182" y="122">→</text>${grid}<path d="M349 130h28" stroke="#a1b696"/><text x="353" y="122">→</text><path d="M391 145l13-20 13 10 13-35 13 12" stroke="#245f4c" stroke-width="2.5" fill="none"/><path d="M391 166l13-16 13 7 13-27 13 12" stroke="#b0c09b" stroke-width="2" fill="none"/><text x="98" y="210" text-anchor="middle">TEMPORAL PATCHES</text><text x="276" y="210" text-anchor="middle">2D REPRESENTATION</text><text x="417" y="210" text-anchor="middle">FUSION</text>`;
 }else if(p.id==='emergency'){
  label='ENTERPRISE SOURCES → REST API → SAFETY PLATFORM';
  art='<g fill="#fafcf6" stroke="#a5bea3"><rect x="35" y="75" width="100" height="35" rx="5"/><rect x="35" y="125" width="100" height="35" rx="5"/><rect x="35" y="175" width="100" height="35" rx="5"/><rect x="210" y="104" width="85" height="75" rx="8" fill="#174f43"/><rect x="365" y="85" width="85" height="112" rx="6"/></g><path d="M138 92h30v50h40M138 142h70M138 192h30v-50M299 142h62" stroke="#8ba98b" fill="none"/><g text-anchor="middle"><text x="85" y="97">ENTERPRISE A</text><text x="85" y="147">ENTERPRISE B</text><text x="85" y="197">ENTERPRISE C</text><text x="252" y="145" fill="white">REST API</text><text x="408" y="130">STANDARDIZED</text><text x="408" y="150">MONITORING</text><text x="408" y="170">INDICATORS</text></g>';
 }else{
  label='WEATHER + SENSOR DATA → TEMPORAL ANALYSIS';
  let paths='';for(let r=0;r<3;r++){let d='';for(let i=0;i<55;i++){let y=95+r*40+Math.sin(i*.47+r)*10+Math.cos(i*.89)*4;d+=(i?'L':'M')+(33+i*5.1).toFixed(1)+' '+y.toFixed(1)}paths+=`<path d="${d}" stroke="${['#386e57','#84a57c','#b1b98b'][r]}" stroke-width="1.8" fill="none"/>`}
  art=`<path d="M30 72V199H315" fill="none" stroke="#c3ceb8"/>${paths}<rect x="123" y="73" width="34" height="125" fill="#ffffff88"/><path d="M141 73v124" stroke="#9ab196" stroke-dasharray="3 4"/><rect x="346" y="75" width="103" height="122" rx="6" fill="#fbfcf7" stroke="#b5c9ab"/><path d="M361 97h73M361 114h58M361 131h64" stroke="#c8d6bc" stroke-width="3"/><path d="M365 169l12-12 13 9 14-22 25 9" stroke="#2b6c52" stroke-width="2" fill="none"/><text x="141" y="220" text-anchor="middle">MISSINGNESS & TIME GAPS</text><text x="398" y="220" text-anchor="middle">CHRONOLOGICAL SPLIT</text>`;
 }
 return `<div class="project-visual ${extra}"><div class="visual-topline"><span>${label}</span><span>HH / ${String(data.projects.indexOf(p)+1).padStart(2,'0')}</span></div><svg viewBox="0 0 480 260" role="img" aria-label="${text(p).subtitle}"><g font-family="Segoe UI,Microsoft YaHei,sans-serif" font-size="8" letter-spacing=".6" fill="#56745d">${art}</g></svg><span class="visual-foot">${lang==='zh'?'方法示意 · 非实验数据':'METHOD ILLUSTRATION · NOT EXPERIMENTAL DATA'}</span></div>`;
}
function projectImage(p){
 if (p.id !== 'deepassemble') return visual(p);
 return `<a class="film" href="${href('deepassemble.html','demo')}" aria-label="${t().demoLink} (1:32)">
   <img src="assets/deepassemble-demo-cover.jpg" width="1920" height="1080" loading="lazy" alt="">
   <span aria-hidden="true">▶ &nbsp; ${t().demoLink} &nbsp; 1:32</span>
 </a>`;
}
function home(){
 const selected=view==='engineering'?['industrial-sensing','emergency','deepassemble','heo'].map(id=>data.projects.find(p=>p.id===id)):data.projects.filter(p=>p.id!=='emergency'); const cards=selected.map((p,i)=>`<article class="project-row" id="project-${p.id}">${projectImage(p)}<div class="project-copy"><div class="meta">${text(p).meta}</div><h3>${p.name}</h3><div class="subtitle">${text(p).subtitle}</div><p>${view==='research'?text(p).summary:text(p).engineering}</p><div class="tags">${p.tags.map(x=>`<span class="tag">${x}</span>`).join('')}</div><a class="text-link" href="${href(p.id+'.html')}">${t().read} ${arrow}</a>${p.id==='deepassemble'?` <a class="text-link project-demo-link" href="${href('deepassemble.html','demo')}">${lang==='zh'?'观看演示':'Watch demo'} ${arrow}</a>`:''}</div></article>`).join('');
 return `<main id="main"><div class="wrap"><section class="hero"><div><div class="eyebrow">${t().eyebrow}</div><h1>${t().hero}</h1><p class="hero-lead">${t().lead}</p><div class="actions"><a class="btn primary" href="#work">${t().explore}<span aria-hidden="true">↓</span></a><a class="btn" href="assets/Hong_Hu_CV_${lang==='zh'?'ZH':'EN'}.pdf" download>${t().cv}<span aria-hidden="true">↓</span></a><a class="text-link demo-entry" href="${href('deepassemble.html','demo')}"><span aria-hidden="true">▶</span> ${t().demoLink} · 1:32</a></div><div class="hero-note"><span class="dot"></span>${t().available}<a class="text-link" href="${href('interview.html')}">${t().presentation} ↗</a></div></div><div class="hero-art"><span class="art-caption">OBSERVE / MODEL / ACT / LEARN</span><div class="portrait-panel"><img src="assets/portrait.jpg" alt="${lang==='zh'?'胡鸿的个人照片':'Portrait of Hong Hu'}" width="338" height="363"></div></div></section><section class="section" id="work"><div class="section-heading"><div><h2>${t().selectedTitle}</h2></div><div class="view-switch" role="group" aria-label="${lang==='zh'?'项目介绍视角':'Project perspective'}"><button data-view="research" class="${view==='research'?'active':''}" aria-pressed="${view==='research'}">${t().research}</button><button data-view="engineering" class="${view==='engineering'?'active':''}" aria-pressed="${view==='engineering'}">${t().engineering}</button></div></div>${cards}</section></div><section class="band" id="publications"><div class="wrap section"><div class="section-heading"><div><h2>${t().pubTitle}</h2></div><a class="text-link" href="${data.scholar}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a></div><article class="publication"><div class="pub-venue">Scientific Reports<b>2026</b></div><div><h3 class="pub-title">P2D-former for time-series forecasting with period-aware 2D representations and exogenous covariates</h3><p class="pub-finding">${t().pub1line}</p><p class="pub-author">${t().pub1authors}<br>Scientific Reports 16, 17218 · DOI: 10.1038/s41598-026-45499-w</p></div><div class="pub-links"><a class="text-link" href="${data.projects[2].doi}" target="_blank" rel="noopener noreferrer">${t().paper}</a></div></article><article class="publication"><div class="pub-venue">IEEE IICSPI<b>2025</b></div><div><h3 class="pub-title">A Method for False Alarm Identification in Industrial Gas Detection Systems through the Integration of Meteorological and Multi-Sensor Data</h3><p class="pub-finding">${t().pub2line}</p><p class="pub-author">${t().pub2authors}<br>IEEE IICSPI 2025, pp. 208–215 · DOI: 10.1109/IICSPI66775.2025.11437860</p></div><div class="pub-links"><a class="text-link" href="${data.projects[3].doi}" target="_blank" rel="noopener noreferrer">${t().paper}</a></div></article></div></section><section class="wrap section" id="background"><div class="section-heading"><h2>${t().backgroundTitle}</h2></div><div class="background-grid"><div><div class="subheading">${t().education}</div>${data.education.map(x=>`<div class="timeline-item"><time>${x.date}</time><div><h3>${text(x).title}</h3><p>${text(x).text}</p></div></div>`).join('')}</div><div><div class="subheading">${t().skills}</div>${data.skills.map(x=>`<div class="skill"><h3>${text(x).title}</h3><p>${text(x).text}</p></div>`).join('')}</div></div><div class="awards">${t().awards}</div></section>${contact()}</main>`;
}
function methodContent(){const s=text(project).steps[step];return `<h3>${s.head}</h3><p>${s.body}</p><div class="method-formula">${s.formula}</div>`}
function deepAssembleDemo(){
  const zh=lang==='zh';
  const chapters=[
    [0,'项目开场','Introduction'],
    [8,'自动配液','Liquid handling'],
    [24,'样品转运与封盖','Transfer and capping'],
    [48,'成像与监测','Imaging and monitoring'],
    [72,'决策与收获','Decision and harvest']
  ];
  return `<section id="demo" class="project-demo" aria-labelledby="demo-title">
    <div class="demo-heading"><h2 id="demo-title">${zh?'完整流程演示':'Full workflow demo'}</h2><span>1:32</span></div>
    <p>${zh?'从自动配液、样品转运和封盖，到图像监测与收获决策。':'Follow the workflow from automated liquid handling, transfer, and capping to image-based monitoring and harvest decisions.'}</p>
    <video id="demo-video" controls playsinline preload="none" width="1920" height="1080" poster="assets/deepassemble-demo-cover.jpg" aria-labelledby="demo-title">
      <source src="assets/deepassemble-demo.mp4" type="video/mp4">
      <a href="assets/deepassemble-demo.mp4">${zh?'打开 MP4 视频':'Open the MP4 video'}</a>
    </video>
    <div class="demo-chapters" role="group" aria-label="${zh?'视频章节':'Video chapters'}">${chapters.map(([seconds,cn,en])=>`<button type="button" data-demo-time="${seconds}" aria-controls="demo-video"><span>${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}</span> ${zh?cn:en}</button>`).join('')}</div>
    <p class="note">${zh?'我独立开发智能体与决策工作流，实验设备集成由团队同学完成。':'I independently developed the agent and decision workflow. Teammates integrated the experimental hardware.'}</p>
  </section>`;
}
function labStory(heo,zh){
 const rows=heo?(zh?[
 ['构型','相同组成能对应多少种排列？','XRD 限定晶相，ICP 和 XPS 分别约束整体与表面组成。改变原子的近邻排布，保留不同局域环境。','实验约束','候选原子构型'],
 ['弛豫','先给每种构型一个起点','用 MACE 弛豫候选构型。结合构型出现频次与弛豫能量，得到后续拟合的先验权重。','候选构型','弛豫结构与先验权重'],
 ['谱学','哪些构型能解释实测谱？','汇总等价吸收位点，用 FEFF 计算不同元素的模拟谱。逐个吸收边对齐实测 XANES，再用同一组权重合成各元素的谱。','局域原子环境','多吸收边模拟谱'],
 ['后验','怎样检查权重是否可靠？','拟合时要求权重非负、总和为一，用 KL 散度约束它们偏离先验的幅度。留出连续能量区间，检查重建谱的误差。','实测谱与模拟谱','用于性能建模的构型分布']
 ]:[
 ['Structures','One composition, many arrangements','XRD constrains the phase. ICP and XPS constrain bulk and surface composition. Vary neighboring atoms to sample distinct local environments.','Experimental constraints','Candidate structures'],
 ['Relaxation','Assign starting weights','Relax candidates with MACE. Combine their sampling frequencies and relaxed energies to assign prior weights.','Candidates','Relaxed structures and priors'],
 ['Spectra','Which structures explain the spectra?','Pool equivalent absorber sites and simulate spectra with FEFF. Align each edge to measured XANES and reconstruct every edge with shared weights.','Local environments','Multi-edge spectra'],
 ['Posterior','How well do the weights transfer?','Fit nonnegative weights that sum to one. A KL penalty limits drift from the prior. Check reconstruction error over withheld energy intervals.','Simulated and measured spectra','Distribution for FE modeling']
 ]):(zh?[
 ['文献','哪些实验条件有文献依据？','文献智能体检索相近的单晶生长方法，整理溶剂选择、操作条件与对应出处，交给后续模块核对。','目标材料与文献','有出处的候选条件'],
 ['建模','哪些溶剂值得先试？','建模智能体读取已有的 PFP 计算结果，将候选溶剂与计算证据对应起来，给出建议顺序。','候选条件与已有计算','溶剂排序与依据'],
 ['主管','怎样把建议交给实验系统？','主管智能体核对文献与计算依据，把可执行条件交给生长智能体。每轮结束后汇总操作记录，供下一轮复验或探索。','候选排序与证据','实验任务与反馈记录'],
 ['生长','同一块板上，每瓶都要单独判断','生长智能体分配孔位，结合 DINOv2 与 SVM 追踪成熟度。点击示意孔位，查看观察、请求与设备回执的区别。','排板与连续图像','逐瓶记录与下一轮计划']
 ]:[
 ['Literature','Which conditions have precedent?','The literature agent retrieves related growth methods and links proposed solvents and operating conditions to their sources.','Target material and papers','Sourced conditions'],
 ['Modeling','Which solvents should we try first?','The modeling agent matches solvent candidates to existing PFP calculations and ranks them with supporting evidence.','Candidates and existing calculations','Solvent ranking'],
 ['Supervisor','How does a proposal reach the lab?','The supervisor checks references and calculations, hands feasible tasks to the growth agent, and collects feedback for replication or exploration.','Ranking and evidence','Tasks and feedback'],
 ['Growth','Each vial has its own history','The growth agent assigns wells and tracks maturity with DINOv2 and an SVM. Select a well to inspect an observation, request or device receipt.','Plate and image sequences','Vial histories and next plan']
 ]);
 const entries=zh?[
 ['文献检索','生长方法','条件与出处'],['候选溶剂','PFP 结果匹配','建议顺序'],['证据核对','任务下发','回执汇总 ↺']
 ]:[['Search papers','Extract methods','Link to sources'],['List solvents','Match PFP results','Rank candidates'],['Check evidence','Assign tasks','Collect receipts ↺']];
 const wells=zh?['继续观察 · 生长变化不足，保留历史。','请求已发出 · 等待设备确认收获。','已确认换瓶 · 新瓶独立计时。']:['Observe · Keep tracking the same vial.','Requested · Await harvest confirmation.','Replaced · Start a fresh vial history.'];
 const plate=`<div class="lab-plate"><small>${zh?'模拟孔板 · 点击任一孔位':'Illustrative plate · Select a well'}</small><div>${[0,1,0,2,0,2,1,0,1,0,2,1].map((n,k)=>`<button type="button" data-well="${wells[n]}" aria-pressed="${k===0}" aria-label="${zh?'示意孔位':'Example well'} ${k+1}">${['◷','↗','✓'][n]}</button>`).join('')}</div><output>${wells[0]}</output></div>`;
 return `<div class="workflow-gallery lab-story">
 <div class="lab-tabs">${rows.map(([name],i)=>`<button type="button" class="lab-step" aria-pressed="${i===0}" aria-controls="workflow-track">0${i+1} · ${name}</button>`).join('')}</div>
 <div class="workflow-track" id="workflow-track" tabindex="0" aria-label="${zh?'滑动查看流程':'Swipe through the workflow'}">${rows.map(([name,title,desc,input,out],i)=>`<figure inert class="lab-scene"><div><small>${heo?(zh?'构型推断案例':'Structure inference'):(zh?'四智能体 · 脱敏演示':'Four agents · Illustrative demo')}</small><h3>${title}</h3><p>${desc}</p><b>${input} → ${out}</b></div>${heo?`<canvas width="384" height="192" data-heo-art="${['composition','structures','spectra','probability'][i]}" aria-hidden="true"></canvas>`:i===3?plate:`<div class="lab-chain">${entries[i].map(e=>`<span>${e}</span>`).join('')}</div>`}</figure>`).join('')}</div>
 <div class="workflow-controls"><button type="button" data-workflow-prev aria-label="${zh?'上一步':'Previous'}" disabled>‹</button><span data-workflow-index aria-live="polite">1 / 4</span><button type="button" data-workflow-next aria-label="${zh?'下一步':'Next'}">›</button></div></div>`;
}
function deepAssembleOverview(){
  const zh=lang==='zh';
  return `<section class="workflow-overview" id="workflow" aria-labelledby="workflow-title">
    <details class="workflow-disclosure">
      <summary>
        <h2 id="workflow-title">${zh?'四智能体协作与单晶生长':'Four agents for crystal growth'}</h2>
        <span class="workflow-toggle"><span class="workflow-show">${zh?'查看详情':'View details'}</span><span class="workflow-hide">${zh?'收起详情':'Hide details'}</span><span class="workflow-chevron" aria-hidden="true">⌄</span></span>
      </summary>
      ${labStory(false,zh)}
    </details>
  </section>`;
}
function heoStage([art,name,caption]){
  return `<canvas width="384" height="192" data-heo-art="${art}" aria-hidden="true"></canvas>
    <h4>${name}</h4><p>${caption}</p>`;
}
function heoPerformanceFigure(zh){
  const [title,prediction,measurement,comparison]=zh?[
    '乙醇与正丙醇 FE：预测与实测',
    ['模型预测',[
      ['inputs','构型权重 + ICP','图 1 的后验概率、局域结构和元素组成'],
      ['adsorption','PFP 吸附候选','CO、乙醛及共吸附态，按构型和位点匹配']
    ],['models','汇总特征并建模','概率加权汇总结构描述符，比较加入 PFP 能量特征的模型'],['products','预测 FE','分别输出乙醇、正丙醇 FE (%)']],
    ['实测 FE 换算',[
      ['charge','电解电荷','对同一采样时间窗的电流积分，得到总电荷 Q'],
      ['nmr','NMR 产物定量','测得该时间窗内乙醇和正丙醇的物质的量']
    ],['ratio','按产物分别换算','FE = 100 × 产物对应电荷 / 电解总电荷'],['products','实测 FE','乙醇、正丙醇 FE (%)，用于训练和留出评估']],
    ['compare','预测与实测对照','按相同样品、工况和产物配对，在留出样品上计算误差。']
  ]:[
    'Ethanol and n-propanol FE: prediction and measurement',
    ['Model prediction',[
      ['inputs','Weights + ICP','Posterior weights from Figure 1, local structures, and elemental composition'],
      ['adsorption','PFP adsorption candidates','Match CO, acetaldehyde, and co-adsorption states by structure and site']
    ],['models','Feature aggregation and modeling','Aggregate structure descriptors using posterior weights and test models with PFP energy features'],['products','Predicted FE','Separate ethanol and n-propanol FE (%) outputs']],
    ['Measured FE calculation',[
      ['charge','Electrolysis charge','Integrate current over the sample collection window to obtain total charge Q'],
      ['nmr','NMR product quantification','Quantify ethanol and n-propanol collected in the same window']
    ],['ratio','Calculate FE by product','FE = 100 × product-equivalent charge / total electrolysis charge'],['products','Measured FE','Ethanol and n-propanol FE (%) for training and held-out evaluation']],
    ['compare','Predicted vs. measured','Match sample, condition, and product, then compute error on held-out samples.']
  ];
  return `<figure class="heo-flow heo-fe">
    <figcaption><span>${zh?'图 2':'Figure 2'}</span><h3>${title}</h3></figcaption>
    <div class="heo-fe-map">
      ${[prediction,measurement].map(([label,inputs,method,output],index)=>`<div class="heo-fe-lane ${index?'heo-fe-measured':'heo-fe-predicted'}" role="group" aria-label="${label}">
        <h4 class="heo-fe-label">${label}</h4>
        <ol class="heo-fe-steps">
          <li class="heo-fe-sources" aria-label="${zh?'两项输入':'Two inputs'}">
            ${inputs.map(input=>`<div class="heo-fe-source">${heoStage(input)}</div>`).join('')}
          </li>
          <li>${heoStage(method)}</li>
          <li>${heoStage(output)}</li>
        </ol>
      </div>`).join('')}
      <div class="heo-fe-comparison">${heoStage(comparison)}</div>
    </div>
  </figure>`;
}
function heoWorkflow(){
  const zh=lang==='zh';
  const stages=zh?[
    ['composition','实验约束','XRD 晶相 · ICP 整体组成 · XPS 表面组成'],
    ['structures','候选原子构型','约束采样 → MACE 弛豫 → 结构与能量'],
    ['spectra','多吸收边谱学拟合','FEFF 模拟谱 + 实测 XANES'],
    ['probability','构型概率分布','能量先验 + 谱学拟合 → 后验权重']
  ]:[
    ['composition','Experimental constraints','XRD phases · ICP bulk composition · XPS surface composition'],
    ['structures','Candidate atomic structures','Constrained sampling → MACE relaxation → structures and energies'],
    ['spectra','Multi-edge spectral fit','FEFF simulations + measured XANES'],
    ['probability','Configuration probabilities','Energy prior + spectral fit → posterior weights']
  ];
  return `<section class="workflow-overview" id="workflow" aria-labelledby="workflow-title">
    <details class="workflow-disclosure" id="heo-disclosure">
      <summary>
        <h2 id="workflow-title">${zh?'高熵氧化物催化剂工作流':'High-entropy oxide catalyst workflow'}</h2>
        <span class="workflow-toggle"><span class="workflow-show">${zh?'查看详情':'View details'}</span><span class="workflow-hide">${zh?'收起详情':'Hide details'}</span><span class="workflow-chevron" aria-hidden="true">⌄</span></span>
      </summary>
      <figure class="heo-flow">
        <figcaption><span>${zh?'图 1':'Figure 1'}</span><h3>${zh?'从原子构型到概率分布':'From atomic configurations to a probability distribution'}</h3></figcaption>
        <ol class="heo-flow-steps">${stages.map(stage=>`<li>${heoStage(stage)}</li>`).join('')}</ol>
      </figure>
      ${labStory(true,zh)}
      ${heoPerformanceFigure(zh)}
    </details>
  </section>`;
}
function bindWorkflowGallery(){
  const track=document.getElementById('workflow-track');
  if(!track)return;
  const total=track.children.length;
  const previous=document.querySelector('[data-workflow-prev]');
  const next=document.querySelector('[data-workflow-next]');
  const counter=document.querySelector('[data-workflow-index]');
  const current=()=>Math.min(total-1,Math.max(0,Math.round(track.scrollLeft/(track.clientWidth||1))));
  const go=direction=>track.scrollTo({left:Math.min(total-1,Math.max(0,current()+direction))*track.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  const tabs=[...document.querySelectorAll('.lab-step')];
  const select=index=>tabs.forEach((tab,i)=>{
    tab.setAttribute('aria-pressed',String(i===index));
    track.children[i].inert=i!==index;
  });
  select(0);
  tabs.forEach((tab,i)=>tab.onclick=()=>go(i-current()));
  track.querySelectorAll('[data-well]').forEach(button=>button.onclick=()=>{
    track.querySelectorAll('[data-well]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    track.querySelector('output').textContent=button.dataset.well;
  });
  previous.onclick=()=>go(-1);
  next.onclick=()=>go(1);
  track.addEventListener('scroll',()=>{
    const index=current();
    select(index);
    counter.textContent=(index+1)+' / '+total;
    previous.disabled=index===0;
    next.disabled=index===total-1;
  },{passive:true});
}
function detail(){const p=project,c=text(p),i=data.projects.indexOf(p),prev=data.projects[(i+data.projects.length-1)%data.projects.length],next=data.projects[(i+1)%data.projects.length];return `<main id="main" class="wrap"><div class="detail-head"><div class="breadcrumb"><a href="${href('','work')}">← ${t().back}</a> / ${p.name}</div><div class="eyebrow">${c.meta}</div><h1>${p.name}</h1><div class="detail-subtitle">${c.subtitle}</div><p class="detail-intro">${c.intro}</p><div class="detail-meta"><div><span>${t().role}</span><p>${c.role}</p></div><div><span>${t().context}</span><p>${c.context}</p></div><div><span>${t().status}</span><p>${c.status}</p></div></div></div>${p.id==='deepassemble'?deepAssembleDemo():visual(p,'detail-visual')}<div class="detail-layout"><aside class="detail-aside" aria-label="${lang==='zh'?'页面目录':'On this page'}"><a href="#overview">01 / ${t().overview}</a><a href="#method">02 / ${t().method}</a><a href="#contribution">03 / ${t().contribution}</a><a href="#validation">04 / ${t().validation}</a><a href="#technical">05 / ${t().technical}</a>${p.doi?`<a class="text-link" href="${p.doi}" target="_blank" rel="noopener noreferrer">${t().paper}</a>`:''}</aside><div class="detail-body">${p.id==='deepassemble'?deepAssembleOverview():p.id==='heo'?heoWorkflow():''}<section id="overview"><h2>${t().overview}</h2><p>${c.overview}</p><div class="tags">${p.tags.map(x=>`<span class="tag">${x}</span>`).join('')}</div></section><section id="method"><h2>${t().method}</h2><div class="method-nav" role="tablist" aria-label="${t().method}">${c.steps.map((s,j)=>`<button role="tab" data-step="${j}" id="step-${j}" aria-controls="method-panel" aria-selected="${j===step}" class="${j===step?'active':''}"><b>0${j+1}</b>${s.title}</button>`).join('')}</div><div class="method-content" id="method-panel" role="tabpanel" aria-labelledby="step-${step}">${methodContent()}</div><p class="note">${t().workflowNote}</p></section><section id="contribution"><h2>${t().contribution}</h2><div class="contribution"><ul>${c.contributions.map(x=>`<li>${x}</li>`).join('')}</ul></div></section><section id="validation"><h2>${t().validation}</h2><div class="outcome-grid">${c.outcomes.map(o=>`<div class="outcome"><div class="big">${o.big}</div><p>${o.text}</p></div>`).join('')}</div></section><section id="technical"><h2>${t().technical}</h2>${c.technical.map((o,j)=>`<details class="accordion" ${j===0?'open':''}><summary>${o.title}</summary><p>${o.text}</p></details>`).join('')}</section><div class="next-project"><a href="${href(prev.id+'.html')}">← ${prev.name}</a><a href="${href(next.id+'.html')}">${next.name} →</a></div></div></div></main>`}
function interview(){
const zh=lang==='zh';let content='';
if(slide===0)content=`<div><div class="eyebrow">${t().eyebrow}</div><h1>${zh?'胡鸿<br>科研与工程经历':'Hong Hu<br>Research & engineering'}</h1><p>${zh?'重庆科技大学 · 电子信息硕士研究生<br>北京大学深圳研究生院 · 新材料学院联培':'Master’s student · Electronic Information, CQUST<br>Joint research training · PKU Shenzhen Graduate School'}</p><div class="tags"><span class="tag">AI for Science</span><span class="tag">Scientific agents</span><span class="tag">Time-series learning</span></div><p>${zh?'预计 2027 年硕士毕业':'Expected master’s completion: 2027'}</p></div><img class="slide-portrait" src="assets/portrait.jpg" alt="${t().name}">`;
else if(slide===1)content=`<div><div class="eyebrow">02 / ${zh?'研究主线':'RESEARCH THREAD'}</div><h1>${zh?'从时间序列，<br>走向科学智能体。':'From temporal data<br>to scientific agents.'}</h1><p>${zh?'用机器学习理解观测，用软件系统连接实验与计算。':'Using machine learning to understand observations, and software to connect experiments with computation.'}</p></div><div>${data.education.map(e=>`<div class="timeline-item"><time>${e.date}</time><div><h3>${text(e).title}</h3><p>${text(e).text}</p></div></div>`).join('')}</div>`;
else if(slide===2||slide===3){const p=data.projects[slide===2?0:1],c=text(p);content=`<div><div class="eyebrow">0${slide+1} / ${zh?'独立开发 · 团队协作':'INDEPENDENT DEVELOPMENT · COLLABORATION'}</div><h1>${p.name}</h1><p>${c.subtitle}</p><ul>${c.contributions.map(s=>`<li>${s}</li>`).join('')}</ul></div>${visual(p)}`}
else if(slide===4)content=`<div><div class="eyebrow">05 / ${zh?'建模能力':'MODELING EXPERIENCE'}</div><h1>${zh?'周期结构、外生信息<br>与工业时序。':'Periodic structure,<br>external context.'}</h1><ul><li>${zh?'P2D-Former：二维周期表示与 Intersect-Attention，独立完成模型及实验。':'P2D-Former: period-aware 2D representations and Intersect-Attention; independent model and experiments.'}</li><li>${zh?'工业传感：融合气象与多传感器数据，研究环境干扰与误报。':'Industrial sensing: meteorological and multi-sensor data for environmental interference and false alarms.'}</li><li>${zh?'一作成果：Scientific Reports（2026）、IEEE IICSPI（2025）。':'First-author publications: Scientific Reports (2026), IEEE IICSPI (2025).'}</li></ul></div>${visual(data.projects[2])}`;
else if(slide===5)content=`<div><div class="eyebrow">06 / ${zh?'从实践到研究问题':'FROM IMPLEMENTATION TO RESEARCH'}</div><h1>${zh?'让每次决策，<br>都能追溯到依据。':'Connect each decision<br>to its evidence.'}</h1><ul><li>${zh?'DeepAssemble：状态识别必须结合实验时间与历史。':'DeepAssemble: interpret a state with its experimental age and history.'}</li><li>${zh?'区分模型建议、实际操作和新观测。':'Keep model recommendations, executed actions, and new observations distinct.'}</li><li>${zh?'下一步：围绕导师和团队的问题，研究更可靠的科学智能体。':'Next: develop more reliable scientific agents around the supervisor’s and team’s research questions.'}</li></ul></div><div class="slide-statement">${zh?'观测 → 历史 → 推理<br>约束校验 → 实验反馈':'Observation → History → Reasoning<br>Constraint checks → Experimental feedback'}<small>${zh?'来自 DeepAssemble 开发实践的研究思考':'Research questions emerging from DeepAssemble development'}</small></div>`;
else content=`<div class="future-copy">
  <div class="eyebrow">07 / ${zh ? "博士研究兴趣" : "FUTURE RESEARCH INTERESTS"}</div>
  <h1>${zh ? "面向机器人灵巧操作的<br>视触觉融合与闭环决策" : "Visuotactile fusion for<br>dexterous manipulation"}</h1>
  <p class="future-question">${zh ? "夹取实验瓶时，指尖挡住了接触面。能否在瓶子明显滑动前识别风险，及时调整握力？" : "When the fingers obscure the contact surface, can a robot adjust its grip before a vial visibly slips?"}</p>
  <ul>
    <li><strong>DeepAssemble</strong> · ${zh ? "结合连续图像与设备反馈，判断何时收获晶体。" : "Linked image sequences and device feedback to time crystal harvesting."}</li>
    <li><strong>${zh ? "P2D-Former" : "P2D-Former"}</strong> · ${zh ? "从多变量历史和外部条件中预测状态变化。" : "Forecast changes from multivariate histories and external signals."}</li>
  </ul>
</div>
<div class="future-plan">
  <div class="future-plan-heading">${zh ? "拟研究任务 · 遮挡下的实验瓶抓取" : "PROPOSED TASK · GRASPING A VIAL UNDER OCCLUSION"}</div>
  <div class="future-stage"><span>01</span><div><h2>${zh ? "对齐视觉与触觉" : "Align vision and touch"}</h2><p>${zh ? "同步瓶身位姿、指尖压力与关节状态，用交叉注意力融合接触前后的信息。" : "Align vial pose, fingertip pressure and joint state in time. Fuse signals across contact using cross-attention."}</p></div></div>
  <div class="future-connector" aria-hidden="true">↓</div>
  <div class="future-stage"><span>02</span><div><h2>${zh ? "预判滑移，调整握力" : "Anticipate slip and adapt"}</h2><p>${zh ? "根据近期变化预测滑移风险，限幅调整握力。若仍不稳定，则重新抓取。" : "Predict slip risk from recent changes. Adjust force within limits and regrasp if instability persists."}</p></div></div>
  <div class="future-connector" aria-hidden="true">↓</div>
  <div class="future-stage"><span>03</span><div><h2>${zh ? "在新物体上检验" : "Test on unseen objects"}</h2><p>${zh ? "留出不同材质和形状的瓶子，对比仅视觉、仅触觉与融合模型的预警提前量、掉落率和峰值握力。" : "Compare vision, touch and fusion on unseen shapes and materials. Measure warning time, drops and peak grip force."}</p></div></div>
  <a class="future-source" href="https://doi.org/10.1007/s11263-025-02469-5" target="_blank" rel="noopener noreferrer">${zh ? "时序视觉参考 · TR4TR，IJCV 2025 ↗" : "Temporal vision · TR4TR, IJCV 2025 ↗"}</a>
</div>`;
return `<main id="main" class="wrap interview-main"><div class="interview-top"><span>${t().slideLabel} / 2027</span><div class="interview-bar"><button data-fullscreen>${t().fullscreen} ⛶</button><a href="${href()}">${t().exit} ↗</a></div></div><div class="slide${slide===6?' slide-future':''}">${content}</div><div class="slide-bottom"><div class="slide-dots" role="group" aria-label="${zh?'选择页面':'Choose slide'}">${Array.from({length:slideCount},(_,j)=>j).map(j=>`<button data-slide="${j}" class="${j===slide?'active':''}" aria-label="${zh?'第':'Slide '}${j+1}${zh?'页':''}" aria-pressed="${j===slide}"></button>`).join('')}</div><div class="slide-controls"><button data-prev ${slide===0?'disabled':''}>←</button><span>${String(slide+1).padStart(2,'0')} / ${String(slideCount).padStart(2,'0')}</span><button data-next ${slide===slideCount-1?'disabled':''}>→</button></div></div><p class="note">${t().slideHint}</p></main>`}
function render(){document.documentElement.lang=lang;
 const description=document.querySelector('meta[name=description]');
 if(description)description.content=project?text(project).subtitle:isInterview?t().slideLabel:t().lead.replace(/<br>/g,' ').replace(/<[^>]+>/g,'');
 document.title=(project?project.name:isInterview?t().presentation:t().name)+' · '+(lang==='zh'?'胡鸿｜科研作品集':'Hong Hu | Research portfolio');app.innerHTML=header()+(project?detail():isInterview?interview():home())+(isInterview?'':footer());bind()}
function toast(s){const el=document.querySelector('.toast');el.textContent=s;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function showStep(n,focus=false){step=(n+4)%4;document.querySelectorAll('[data-step]').forEach(b=>{const active=Number(b.dataset.step)===step;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));if(active&&focus)b.focus()});const panel=document.getElementById('method-panel');panel.innerHTML=methodContent();panel.setAttribute('aria-labelledby','step-'+step)}
function changeSlide(n){slide=Math.min(slideCount-1,Math.max(0,n));const url=new URL(location.href);url.searchParams.set('slide',slide+1===1?'0':String(slide));history.replaceState(null,'',url);render()}
function bind(){bindWorkflowGallery();if(project?.id==='heo')window.bindHeoIllustrations();const demo=document.getElementById('demo-video');if(demo)document.querySelectorAll('[data-demo-time]').forEach(button=>{button.onclick=()=>{demo.currentTime=Number(button.dataset.demoTime);demo.play().catch(()=>{});};});document.querySelector('.language').onclick=()=>{lang=lang==='en'?'zh':'en';store('honghu-language',lang);const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);render()};document.querySelector('.menu-toggle').onclick=e=>{const n=document.querySelector('.nav');n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(n.classList.contains('open')))};document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{const y=scrollY;view=b.dataset.view;store('honghu-view',view);render();window.scrollTo({top:y,behavior:'instant'})});document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(data.email);toast(t().copied)}catch{toast(t().copyFailed)}});document.querySelectorAll('[data-step]').forEach(b=>{b.onclick=()=>showStep(Number(b.dataset.step));b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showStep(step+(e.key==='ArrowRight'?1:-1),true)}}});document.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>changeSlide(Number(b.dataset.slide)));const prev=document.querySelector('[data-prev]'),next=document.querySelector('[data-next]'),fs=document.querySelector('[data-fullscreen]');if(prev)prev.onclick=()=>changeSlide(slide-1);if(next)next.onclick=()=>changeSlide(slide+1);if(fs)fs.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast(lang==='zh'?'可按 F11 进入浏览器全屏':'Use F11 for browser full screen')}}}
document.addEventListener('keydown',e=>{if(!isInterview||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight'){e.preventDefault();changeSlide(slide+1)}if(e.key==='ArrowLeft'){e.preventDefault();changeSlide(slide-1)}if(e.key==='Escape'&&!document.fullscreenElement)location.href=href()});render();if(project?.id==='deepassemble'&&location.hash==='#demo')document.getElementById('demo')?.scrollIntoView();
})();
