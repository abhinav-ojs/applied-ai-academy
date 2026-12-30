(() => {
  'use strict';
  const KEY = 'aaea-progress-v1';
  const state = loadState();
  state.sectionDone = state.sectionDone || {};
  state.demonstrated = state.demonstrated || [];
  state.demonstrationEvidence = state.demonstrationEvidence || {};
  state.quizResults = state.quizResults || {};
  state.activeSection = state.activeSection || {};
  state.activityDates = state.activityDates || [];
  state.portfolioProjects = state.portfolioProjects || [];
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
  const esc = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');
  const sectionOrder = ['concept','application','exercises','quiz'];
  const sectionLabels = {concept:'Concept',application:'Application',exercises:'Exercises',quiz:'Quiz'};
  function loadState() { try { return JSON.parse(localStorage.getItem(KEY)) || {completed:[], lastDay:1, visited:[], activityDates:[], sectionDone:{}}; } catch (_) { return {completed:[],lastDay:1,visited:[],activityDates:[],sectionDone:{}}; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); renderProgress(); }
  function allLessons() { return ACADEMY.phases.flatMap(p => p.lessons || []); }
  function getLesson(day) { return allLessons().find(l => l.day === Number(day)); }
  function getPhase(day) { return ACADEMY.phases.find(p => day >= p.start && day <= p.end) || ACADEMY.phases[0]; }
  function sectionKey(day, id) { return String(day) + '-' + id; }
  function updateSectionProgress(day) {
    const ids=sectionOrder;
    const done=ids.filter(id=>state.sectionDone[sectionKey(day,id)]).length;
    $$('.lesson-side-link').forEach(link=>{const complete=!!state.sectionDone[sectionKey(day,link.dataset.tabLink)];const status=$('.rail-status',link);if(status)status.textContent=complete?'✓':'';});
    $$('.section-complete').forEach(button=>{const complete=!!state.sectionDone[sectionKey(day,button.dataset.completeSection)];button.textContent=complete?'✓ Section completed':'Mark section complete';button.classList.toggle('completed',complete);});
    const button=$('#mark-complete');
    if(button){button.disabled=done!==ids.length&&!state.completed.includes(day);button.textContent=state.completed.includes(day)?'✓ Lesson completed':done===ids.length?'Mark lesson complete →':'Complete all 4 sections first';button.classList.toggle('completed',state.completed.includes(day));}
    const fill=$('#rail-progress-fill');if(fill)fill.style.width=(done/4*100)+'%';
    const label=$('#rail-progress-label');if(label)label.textContent=done+' of 4 sections complete';
  }
  function toast(message) { const el=$('#toast'); el.textContent=message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1900); }
  function currentStreak() { const dates=Array.from(new Set(state.activityDates || [])).sort().reverse(); if (!dates.length) return 0; const today=new Date(); const fmt=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); const yesterday=new Date(today); yesterday.setDate(today.getDate()-1); let cursor=dates.includes(fmt(today))?today:yesterday; if (!dates.includes(fmt(cursor))) return 0; let count=0; while (dates.includes(fmt(cursor))) { count++; cursor.setDate(cursor.getDate()-1); } return count; }
  let sidebarScrollY=0;
  function setSidebarBackgroundInert(open) {
    ['#main-content','.top-brand','.top-nav','.top-actions'].forEach(selector=>{
      const node=$(selector);
      if(node)node.inert=!!open;
    });
  }
  function closeSidebar(returnFocus=false) {
    const sidebar=$('#sidebar'),toggle=$('#menu-toggle'),backdrop=$('#sidebar-backdrop');
    const restoreScroll=document.body.dataset.sidebarLocked==='true';
    sidebar.classList.remove('open');
    sidebar.setAttribute('role','complementary');
    sidebar.removeAttribute('aria-modal');
    if(window.matchMedia('(max-width: 900px)').matches)sidebar.setAttribute('aria-hidden','true');
    else sidebar.removeAttribute('aria-hidden');
    document.body.classList.remove('sidebar-open');
    document.documentElement.classList.remove('sidebar-open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open learning path');
    backdrop.hidden=true;
    setSidebarBackgroundInert(false);
    if(restoreScroll){
      document.body.style.position='';
      document.body.style.top='';
      document.body.style.insetInline='';
      document.body.style.width='';
      delete document.body.dataset.sidebarLocked;
      window.scrollTo(0,sidebarScrollY);
    }
    if(returnFocus)toggle.focus();
  }
  function openSidebar() {
    const sidebar=$('#sidebar'),toggle=$('#menu-toggle'),backdrop=$('#sidebar-backdrop');
    sidebar.classList.add('open');
    if(window.matchMedia('(max-width: 900px)').matches){
      sidebar.setAttribute('role','dialog');
      sidebar.setAttribute('aria-modal','true');
      sidebar.setAttribute('aria-hidden','false');
    }
    document.body.classList.add('sidebar-open');
    document.documentElement.classList.add('sidebar-open');
    toggle.setAttribute('aria-expanded','true');
    toggle.setAttribute('aria-label','Close learning path');
    backdrop.hidden=false;
    setSidebarBackgroundInert(true);
    if(window.matchMedia('(max-width: 760px)').matches){
      sidebarScrollY=window.scrollY;
      document.body.dataset.sidebarLocked='true';
      document.body.style.position='fixed';
      document.body.style.top=(-sidebarScrollY)+'px';
      document.body.style.insetInline='0';
      document.body.style.width='100%';
    }
    const first=sidebar.querySelector('a,button,summary,[tabindex]:not([tabindex="-1"])');
    if(first)first.focus();
  }
  function navigate() {
    const focusWasInSidebar=$('#sidebar').contains(document.activeElement);
    const hash=location.hash || '#home';
    const match=hash.match(/^#lesson\/day-(\d+)/);
    let route='home';
    if (match) { route='lesson'; renderLesson(Number(match[1])); }
    else if (hash==='#overview') route='overview';
    else if (hash==='#curriculum') { route='curriculum'; renderCurriculum(); }
    else if (hash==='#glossary') { route='glossary'; renderGlossary(); }
    else if (hash==='#portfolio') { route='portfolio'; renderPortfolio(); }
    $$('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+route));
    document.body.classList.toggle('course-started',route==='lesson');
    $$('.top-nav-link').forEach(a=>{
      const active=a.dataset.route===route;
      a.classList.toggle('active',active);
      if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    const crumb=$('#crumb-current');if(crumb)crumb.textContent=route==='lesson'?'LESSON':route.toUpperCase();
    $$('.side-phase-group').forEach(group=>{
      const active=route==='lesson' && Number(group.dataset.phase)===getPhase(state.lastDay).id;
      group.classList.toggle('active',active);if(active)group.open=true;
    });
    $$('.side-lesson').forEach(link=>{
      const active=route==='lesson' && Number(link.getAttribute('href').split('day-')[1])===Number(state.lastDay);
      link.classList.toggle('current',active);
      if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
    });
    closeSidebar(false);
    if(focusWasInSidebar)$('#main-content').focus();
    window.scrollTo({top:0,behavior:prefs.reduceMotion?'auto':'smooth'});
  }
  function updateSidebarExpandControl() {
    const groups=$$('.side-phase-group');
    const allOpen=groups.length>0 && groups.every(group=>group.open);
    const button=$('#side-expand-all');
    if(!button) return;
    button.textContent=allOpen?'Collapse all':'Expand all';
    button.setAttribute('aria-label',allOpen?'Collapse all learning phases':'Expand all learning phases');
    button.setAttribute('aria-expanded',String(allOpen));
  }
  function renderSidebar() {
    $('#side-phases').innerHTML=ACADEMY.phases.map(p=>{
      const lessons=p.lessons||[];
      const lessonItems=lessons.length
        ? lessons.map(l=>'<a class="side-lesson '+(Number(l.day)===Number(state.lastDay)?'current':'')+'" href="#lesson/day-'+l.day+'" '+(Number(l.day)===Number(state.lastDay)?'aria-current="page"':'')+'><span>Day '+String(l.day).padStart(2,'0')+'</span><strong>'+esc(l.title)+'</strong><span class="side-lesson-state">'+(state.completed.includes(l.day)?'✓':'→')+'</span></a>').join('')
        : '<p class="side-phase-note">Day-wise lessons for this phase have not been published yet.</p>';
      return '<details class="side-phase-group" data-phase="'+p.id+'" '+(p.id===getPhase(state.lastDay).id?'open':'')+'><summary><span class="side-phase-copy"><strong>'+p.id+'. '+esc(p.name)+'</strong><small>DAYS '+p.start+'–'+p.end+'</small></span><span class="side-phase-chevron" aria-hidden="true"></span></summary><div class="side-phase-lessons">'+lessonItems+'</div></details>';
    }).join('');
    $$('.side-phase-group').forEach(group=>group.addEventListener('toggle',updateSidebarExpandControl));
    const toggle=$('#side-expand-all');
    if(toggle) toggle.addEventListener('click',()=>{
      const groups=$('.side-phase-group');
      const shouldExpand=groups.some(group=>!group.open);
      groups.forEach(group=>{group.open=shouldExpand;});
      updateSidebarExpandControl();
    });
    updateSidebarExpandControl();
  }
  function phaseProgress(p) { const days=(p.lessons||[]).map(l=>l.day); return days.length ? Math.round(days.filter(d=>state.completed.includes(d)).length/days.length*100) : 0; }
  function lessonAvailability(l) {
    return l && l.concept && l.application && l.exercises && l.quiz ? 'published' : 'in-development';
  }
  function phaseAvailability(p) {
    const lessons=p.lessons||[];
    if(!lessons.length) return 'planned';
    const published=lessons.filter(l=>lessonAvailability(l)==='published').length;
    return published===lessons.length?'published':published?'in-development':'in-development';
  }
  function renderProgress() {
    const total=state.completed.length;
    const pct=Math.round(total/90*100);
    const available=allLessons().filter(l=>lessonAvailability(l)==='published');
    const lastVisited=getLesson(state.lastDay);
    const next=lastVisited && lessonAvailability(lastVisited)==='published' && !state.completed.includes(lastVisited.day)
      ? lastVisited : available.find(l=>!state.completed.includes(l.day));
    const p=getPhase(next ? next.day : state.lastDay || 1);
    const streak=currentStreak();
    const practised=available.filter(l=>state.sectionDone[sectionKey(l.day,'application')] && state.sectionDone[sectionKey(l.day,'exercises')]).length;
    const demonstrated=(state.demonstrated||[]).filter(day=>available.some(l=>l.day===day)).length;
    $('#overall-percent').textContent=pct+'%';
    $('#overall-bar').style.width=pct+'%';
    $('#completed-count').textContent=total+' of 90 learning days completed';
    $('#current-phase').textContent=String(p.id).padStart(2,'0');
    $('#current-phase-name').textContent=p.name;
    $('#continue-title').textContent=next?'Day '+next.day+' · '+next.title:'Phase 1 pilot review';
    $('#continue-description').textContent=next?next.subtitle:'The next lessons are being developed. Review your demonstrated skills and revisit the curriculum.';
    $('#continue-link').href=next?'#lesson/day-'+next.day:'#curriculum';
    const topStart=$('#top-start-course');
    if(topStart) topStart.href=next?'#lesson/day-'+next.day:'#curriculum';
    $('#streak-number').textContent=streak;
    $('#streak-value').textContent=streak+' day streak';
    const studied=$('#studied-count'); if(studied) studied.textContent=total;
    const practisedNode=$('#practised-count'); if(practisedNode) practisedNode.textContent=practised;
    const demonstratedNode=$('#demonstrated-count'); if(demonstratedNode) demonstratedNode.textContent=demonstrated;
    $('#phase-grid').innerHTML=ACADEMY.phases.map(x=>{
      const status=phaseAvailability(x);
      const label=status==='published'?'PUBLISHED':status==='in-development'?'IN DEVELOPMENT':'PLANNED';
      const done=(x.lessons||[]).filter(l=>state.completed.includes(l.day)).length;
      const availableInPhase=(x.lessons||[]).filter(l=>lessonAvailability(l)==='published').length;
      return '<a class="phase-card '+(x.id===p.id?'current-phase':'')+'" href="'+(availableInPhase?'#lesson/day-'+x.lessons.find(l=>lessonAvailability(l)==='published').day:'#curriculum')+'"><div class="phase-card-top"><span class="phase-number">PHASE 0'+x.id+' / DAYS '+x.days+'</span><span class="phase-symbol">'+x.icon+'</span></div><h3>'+esc(x.name)+'</h3><p>'+esc(x.focus)+'</p><div class="phase-card-bottom"><small>'+label+(x.lessons.length?' · '+done+'/'+x.lessons.length+' MAPPED':'')+'</small><span>'+(availableInPhase?'Start phase':status==='in-development'?'View progress':'View plan')+' ↗</span></div></a>';
    }).join('');
  }
  function renderCurriculum() {
    $('#curriculum-list').innerHTML=ACADEMY.phases.map((p,index)=>{
      const lessons=p.lessons||[];
      const status=phaseAvailability(p);
      const published=lessons.filter(l=>lessonAvailability(l)==='published').length;
      const inDev=lessons.length-published;
      const phaseLabel=status==='published'?'PUBLISHED':status==='in-development'?'IN DEVELOPMENT':'PLANNED';
      const lessonRows=lessons.length?lessons.map(l=>{
        const availability=lessonAvailability(l);
        const done=state.completed.includes(l.day);
        const label=availability==='published'?'PUBLISHED':'IN DEVELOPMENT';
        const row='<span class="lesson-day">DAY '+String(l.day).padStart(2,'0')+'</span><span class="lesson-row-copy"><span class="lesson-row-title"><strong>'+esc(l.title)+'</strong><span class="availability-badge '+availability+'">'+label+'</span></span><small>'+esc(l.subtitle)+'</small></span><span class="lesson-state '+(done?'done':'')+'">'+(done?'✓':availability==='published'?'↗':'—')+'</span>';
        return availability==='published'?'<a class="lesson-row" href="#lesson/day-'+l.day+'">'+row+'</a>':'<div class="lesson-row coming-soon">'+row+'</div>';
      }).join(''):'<div class="lesson-row coming-soon"><span class="lesson-day">DAYS '+p.days+'</span><span class="lesson-row-copy"><span class="lesson-row-title"><strong>Phase curriculum planned</strong><span class="availability-badge planned">PLANNED</span></span><small>Lesson titles, teaching material and assessments have not yet been published.</small></span></div>';
      const counts=lessons.length?published+' published · '+inDev+' in development':'Detailed lesson sequence not yet published';
      return '<details class="curriculum-phase" '+(index===0?'open':'')+'><summary class="curriculum-phase-head"><span class="phase-big-number">0'+p.id+'</span><span class="phase-summary-copy"><strong>'+esc(p.name)+'</strong><span>'+esc(p.focus)+'</span></span><span class="phase-days">DAYS '+p.days+'</span><span class="phase-expand-icon" aria-hidden="true">+</span></summary><div class="phase-availability"><span class="availability-badge '+status+'">'+phaseLabel+'</span><span>'+counts+'</span></div><div class="lesson-list">'+lessonRows+'</div></details>';
    }).join('');
  }

  function renderPortfolio() {
    const days=(state.demonstrated||[]).slice().sort((a,b)=>a-b), projects=state.portfolioProjects||[];
    const evidence=days.length?days.map(day=>{const l=getLesson(day);return '<article class="portfolio-evidence"><div><span class="portfolio-kicker">DAY '+day+' · DEMONSTRATED</span><h3>'+esc(l?l.title:'Lesson '+day)+'</h3><p>'+esc(state.demonstrationEvidence[String(day)]||'Evidence recorded.')+'</p></div><b>✓</b></article>';}).join(''):'<div class="portfolio-empty">No demonstrated competencies yet. Complete a lesson, then record evidence in its Learning Studio.</div>';
    const cards=projects.length?projects.map((p,i)=>'<article class="portfolio-project"><div class="portfolio-project-head"><div><span class="portfolio-kicker">PROJECT '+(i+1)+' · '+esc(p.status).toUpperCase()+'</span><h3>'+esc(p.name)+'</h3></div><button class="portfolio-delete" data-delete-project="'+i+'">Delete</button></div><p>'+esc(p.problem)+'</p><div class="portfolio-project-grid"><div><strong>Architecture</strong><p>'+esc(p.architecture||'Not documented')+'</p></div><div><strong>Testing & evaluation</strong><p>'+esc(p.testing||'Not documented')+'</p></div><div><strong>Decisions & trade-offs</strong><p>'+esc(p.decisions||'Not documented')+'</p></div></div><div class="portfolio-links">'+(p.repo?'<a href="'+esc(p.repo)+'" target="_blank" rel="noopener">Repository ↗</a>':'')+(p.demo?'<a href="'+esc(p.demo)+'" target="_blank" rel="noopener">Live demo ↗</a>':'')+'</div></article>').join(''):'<div class="portfolio-empty">No project case studies yet. Add a project below and document how it works and how you verified it.</div>';
    $('#portfolio-content').innerHTML='<div class="portfolio-summary"><article><span>DEMONSTRATED SKILLS</span><strong>'+days.length+'</strong><small>Recorded competencies</small></article><article><span>PROJECT CASE STUDIES</span><strong>'+projects.length+'</strong><small>Documented projects</small></article><article><span>LESSONS STUDIED</span><strong>'+state.completed.length+'</strong><small>Completed learning days</small></article></div><section class="portfolio-section"><div class="eyebrow">COMPETENCY RECORD</div><h2>What you can demonstrate</h2><div class="portfolio-evidence-list">'+evidence+'</div></section><section class="portfolio-section"><div class="portfolio-section-head"><div class="eyebrow">PROJECT CASE STUDIES</div><button class="button button-dark" id="export-portfolio">Export portfolio ↗</button></div><h2>Work worth showing</h2><div class="portfolio-project-list">'+cards+'</div><form class="portfolio-form" id="portfolio-form"><div class="eyebrow">ADD A PROJECT</div><h3>Document an engineering outcome</h3><div class="portfolio-form-grid"><label>Project name<input name="name" required maxlength="90" placeholder="Document-grounded AI assistant"></label><label>Status<select name="status"><option>In progress</option><option>Completed</option><option>Deployed</option></select></label><label class="wide">Problem and intended users<textarea name="problem" required rows="3"></textarea></label><label>Repository URL<input name="repo" type="url" placeholder="https://github.com/..."></label><label>Live demo URL<input name="demo" type="url" placeholder="https://..."></label><label class="wide">Architecture and implementation<textarea name="architecture" rows="3"></textarea></label><label class="wide">Testing and evaluation<textarea name="testing" rows="3"></textarea></label><label class="wide">Engineering decisions and trade-offs<textarea name="decisions" rows="3"></textarea></label></div><button class="button button-primary" type="submit">Save project case study →</button></form></section><p class="portfolio-footnote">Portfolio data is stored locally in this browser with your Academy progress.</p>';
    $('#portfolio-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget),v=k=>String(f.get(k)||'').trim();state.portfolioProjects.push({name:v('name'),status:v('status'),problem:v('problem'),repo:v('repo'),demo:v('demo'),architecture:v('architecture'),testing:v('testing'),decisions:v('decisions')});save();renderPortfolio();toast('Project case study saved');});
    $$('[data-delete-project]').forEach(b=>b.addEventListener('click',()=>{if(confirm('Delete this project case study?')){state.portfolioProjects.splice(Number(b.dataset.deleteProject),1);save();renderPortfolio();}}));
    $('#export-portfolio').addEventListener('click',()=>{const lines=['# Applied AI Engineering Portfolio','','Lessons completed: '+state.completed.length,'Demonstrated competencies: '+days.length,'','## Demonstrated competencies',''];days.forEach(day=>{const l=getLesson(day);lines.push('### Day '+day+' — '+(l?l.title:'Lesson '+day),state.demonstrationEvidence[String(day)]||'','');});lines.push('## Project case studies','');projects.forEach(p=>lines.push('### '+p.name,'Status: '+p.status,'',p.problem,'','Architecture: '+(p.architecture||''),'Testing: '+(p.testing||''),'Decisions: '+(p.decisions||''),'Repository: '+(p.repo||''),'Demo: '+(p.demo||''),''));const blob=new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='applied-ai-engineering-portfolio.md';a.click();URL.revokeObjectURL(url);toast('Portfolio export prepared');});
  }

  function renderGlossary() { $('#glossary-list').innerHTML=ACADEMY.glossary.map(pair=>'<article class="glossary-item"><strong>'+esc(pair[0])+'</strong><p>'+esc(pair[1])+'</p></article>').join(''); }
  const tabs=[['concept','CONCEPT'],['application','APPLICATION'],['exercises','EXERCISES'],['quiz','QUIZ']];
  function richText(value) {
    const inlineCode = [];
    let html = esc(String(value??'')).replace(/\x60([^\x60]+)\x60/g, (_, code) => {
      const token = '\uE000' + inlineCode.length + '\uE001';
      inlineCode.push('<code class="inline-notation">' + code + '</code>');
      return token;
    });
    html = html
      .replace(/\*\*([^*]+)\*\*/g,'<strong class="term-emphasis">$1</strong>')
      .replace(/==([^=]+)==/g,'<mark class="focus-mark">$1</mark>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a class="lesson-resource-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return html.replace(/\uE000(\d+)\uE001/g, (_, index) => inlineCode[Number(index)]);
  }
  function renderCodeWindow(block) {
    const language=block.language||'text', code=esc(block.code||''), filename=esc(block.filename||'untitled');
    return '<figure class="code-block reference-code"><figcaption class="code-head"><span><span class="code-file-dot"></span>'+filename+(block.caption?'<small>'+richText(block.caption)+'</small>':'')+'</span><button class="copy-code" type="button">Copy code</button></figcaption><pre class="reference-code-panel"><code class="language-'+esc(language)+'">'+code+'</code></pre></figure>'+(block.explain?'<p class="code-explanation">'+richText(block.explain)+'</p>':'');
  }
  function renderTeachingBlock(b) {
    if(b.type==='heading') return '<h3 class="teaching-heading">'+richText(b.text)+'</h3>';
    if(b.type==='code') return renderCodeWindow(b);
    if(b.type==='callout'||b.type==='note') return '<aside class="teaching-note '+(b.type==='note'?'note-subtle':'')+'"><strong>'+richText(b.label)+'</strong><p>'+richText(b.text)+'</p></aside>';
    if(b.type==='diagram') return '<figure class="process-diagram" aria-label="Process diagram">'+b.steps.map((x,i)=>'<div class="process-step"><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+richText(x)+'</strong></div>'+(i<b.steps.length-1?'<div class="process-arrow" aria-hidden="true">↓</div>':'')).join('')+'</figure>';
    if(b.type==='table') return '<div class="teaching-table-wrap" role="region" aria-label="Reference table" tabindex="0"><table class="teaching-table"><thead><tr>'+b.headers.map(x=>'<th scope="col">'+richText(x)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(row=>'<tr>'+row.map(x=>'<td>'+richText(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
    return '';
  }
  function renderConcept(l) {
    if(!l.concept)return '<h2>Concept</h2><p>Lesson material is being developed.</p>';
    const c=l.concept;
    const contents=c.sections.map((item,i)=>'<a href="#concept-part-'+i+'" class="chapter-index-link">'+richText(item[0])+'</a>').join('');
    const objectives=l.objectives.map(x=>'<li>'+richText(x)+'</li>').join('');
    const sections=c.sections.map((item,i)=>'<section class="concept-section" id="concept-part-'+i+'"><div class="concept-section-number">'+String(i+1).padStart(2,'0')+'</div><div><h3>'+richText(item[0])+'</h3><p>'+richText(item[1])+'</p></div></section>').join('');
    const checkpoints=(c.checkpoints||[]).map((item,i)=>'<details class="learning-check"><summary><span>Pause and check</span>'+richText(item.prompt)+'</summary><div class="learning-check-answer"><p><strong>Think it through before opening the explanation.</strong></p><p>'+richText(item.answer)+'</p></div></details>').join('');
    return '<div class="chapter-opening"><div class="chapter-label">DAY '+String(l.day).padStart(2,'0')+' · FIELD GUIDE</div><h2>Understand the tools before you build</h2><p class="chapter-intro">'+richText(c.intro)+'</p><div class="chapter-outcomes"><div><strong>By the end, you can</strong><ul>'+objectives+'</ul></div><div class="chapter-prerequisites"><strong>What you need</strong><p>'+l.prerequisites.map(richText).join(' · ')+'</p></div></div></div><nav class="chapter-index" aria-label="In this chapter"><strong>In this chapter</strong>'+contents+'</nav><div class="chapter-reading">'+sections+'</div><div class="teaching-content">'+(c.teaching||[]).map(renderTeachingBlock).join('')+'</div>'+checkpoints+'<section class="chapter-takeaways"><h3>Keep these ideas</h3><ul>'+c.takeaways.map(x=>'<li>'+richText(x)+'</li>').join('')+'</ul></section>';
  }
  function renderApplication(l) {
    if(!l.application)return '<h2>Guided implementation</h2><p>Implementation is being prepared.</p>';
    const a=l.application;
    const setup=a.setup.map((x,i)=>'<li><span class="setup-step-number">'+String(i+1).padStart(2,'0')+'</span><span>'+richText(x)+'</span></li>').join('');
    const steps=a.steps.map((item,i)=>'<section class="lab-step"><div class="lab-step-label">STEP '+String(i+1).padStart(2,'0')+'</div><h3>'+richText(item[0])+'</h3><p>'+richText(item[1])+'</p></section>').join('');
    const walkthrough=a.codeWalkthrough?'<section class="code-walkthrough"><h3>Read the code, line by line</h3><div class="teaching-table-wrap" role="region" aria-label="Code walkthrough" tabindex="0"><table class="teaching-table"><thead><tr><th scope="col">Code</th><th scope="col">What it does</th></tr></thead><tbody>'+a.codeWalkthrough.map(row=>'<tr><td><code class="inline-notation">'+richText(row[0])+'</code></td><td>'+richText(row[1])+'</td></tr>').join('')+'</tbody></table></div></section>':'';
    const troubleshooting=a.troubleshooting?'<section class="debugging-clinic"><h3>When something goes wrong</h3><p>Start with the symptom. Check one cause at a time; avoid reinstalling tools before you have evidence.</p><div class="teaching-table-wrap" role="region" aria-label="Troubleshooting guide" tabindex="0"><table class="teaching-table"><thead><tr><th scope="col">What you see</th><th scope="col">What to check next</th></tr></thead><tbody>'+a.troubleshooting.map(row=>'<tr><td>'+richText(row[0])+'</td><td>'+richText(row[1])+'</td></tr>').join('')+'</tbody></table></div></section>':'';
    const fileName=a.fileName||'main.py';
    const projectFolder=a.projectFolder||'the project folder';
    const tree=(a.projectTree||[]).length?'<h3 class="lab-section-heading">Project structure</h3><div class="project-tree">'+a.projectTree.map(x=>'<span>'+richText(x)+'</span>').join('')+'</div>':'';
    const runCommand=a.runCommand||('python '+fileName);
    return '<div class="lab-opening"><div class="chapter-label">GUIDED ENGINEERING LAB</div><h2>'+(a.labTitle?richText(a.labTitle):'Build and verify the lesson project')+'</h2><p>'+richText(a.scenario)+'</p><div class="lab-result"><strong>Your finished result</strong><span>'+(a.resultDescription?richText(a.resultDescription):'A working implementation with a verified result.')+'</span></div></div><section class="setup-panel"><h3>Before you begin</h3><p>Complete these setup tasks in order. If a tool is already installed, verify it rather than installing it again.</p><ol class="setup-checklist">'+setup+'</ol></section>'+tree+steps+renderCodeWindow({filename:fileName,language:'python',caption:'Save this file in the project location described above.',code:a.code,explain:'Before running the script, read each statement and predict the result.'})+walkthrough+'<section class="lab-run"><h3>Run the program</h3><p>In the VS Code integrated terminal, confirm that the current folder is <code class="inline-notation">'+esc(projectFolder)+'</code>. Then run the command below. If the <code>python</code> command is not recognised but the Windows launcher works, use the equivalent <code>py</code> command.</p>'+renderCodeWindow({filename:'PowerShell terminal',language:'powershell',caption:'Run the lesson program from its project folder',code:runCommand})+'<h4>Expected terminal output</h4>'+renderCodeWindow({filename:'Terminal output',language:'text',caption:'Your output should match these lines',code:a.output})+'</section><section class="lab-explanation"><h3>Make sense of the result</h3><p>'+richText(a.explanation)+'</p></section>'+renderCodeWindow({filename:'PowerShell terminal',language:'powershell',caption:'Inspect, stage and commit your work',code:a.commands})+'<section class="verification-panel"><h3>Verify your work</h3><ol><li>Run <code>git status</code> and inspect the working tree.</li><li>Run <code>git log -1 --oneline</code> and confirm your commit appears.</li><li>Change an appropriate part of <code>'+esc(fileName)+'</code>, save and run it again. Confirm the result changes as expected.</li></ol></section>'+troubleshooting+'<section class="lab-experiments"><h3>Stretch the result</h3><p>Try these only after the main workflow works.</p><ol>'+a.experiments.map(x=>'<li>'+richText(x)+'</li>').join('')+'</ol></section><aside class="teaching-note"><strong>THREE-PASS LEARNING METHOD</strong><p>First follow the steps. Then explain each command and code line in your own words. Finally close the reference and recreate the result independently.</p></aside>';
  }
  function renderExercises(l) {
    if(!l.exercises)return '<h2>Exercises</h2><p>Exercises are being prepared.</p>';
    return '<div class="eyebrow">INDEPENDENT PRACTICE · FOUR LEVELS</div><h2>Prove that you can do it</h2><p>Attempt each task before revealing its hints or reference answer. Use the evaluation criteria to judge your work, not just whether the code runs.</p>'+l.exercises.map((e,i)=>'<article class="exercise-card"><div class="level">'+esc(e.level)+'</div><h3>'+esc(e.title)+'</h3><p>'+richText(e.problem)+'</p><h4>Learning objective</h4><p>'+richText(e.objective)+'</p><h4>Requirements</h4><ul>'+e.requirements.map(x=>'<li>'+richText(x)+'</li>').join('')+'</ul><h4>Expected behaviour</h4><p>'+richText(e.expected)+'</p>'+(e.evaluation?'<h4>Evaluation criteria</h4><ul>'+e.evaluation.map(x=>'<li>'+richText(x)+'</li>').join('')+'</ul>':'')+(e.starterCode?renderCodeWindow({filename:e.starterFile||'starter.py',language:'python',caption:'Optional starter file',code:e.starterCode}):'')+'<button class="details-toggle" data-kind="hint" aria-expanded="false" aria-controls="exercise-hint-'+l.day+'-'+i+'">Show hint</button><div class="details-content" id="exercise-hint-'+l.day+'-'+i+'"><p>'+richText(e.hint)+'</p></div><button class="details-toggle" data-kind="solution" aria-expanded="false" aria-controls="exercise-solution-'+l.day+'-'+i+'">Reveal reference solution</button><div class="details-content" id="exercise-solution-'+l.day+'-'+i+'">'+renderCodeWindow({filename:'reference_solution.py',language:'python',caption:'One possible solution',code:e.solution})+'<p>'+richText(e.explanation)+'</p></div></article>').join('');
  }
  function renderQuiz(l) { if (!l.quiz) return '<h2>Knowledge check</h2><p>Quiz is being prepared.</p>'; return '<div class="eyebrow">CHECK YOUR UNDERSTANDING</div><h2>Knowledge check</h2><p>Choose an answer for each question, then check your responses. Read the explanation even when you answer correctly.</p><form id="quiz-form">'+l.quiz.map((q,i)=>'<article class="quiz-card" data-question="'+i+'"><h3>'+(i+1)+'. '+richText(q.q)+'</h3>'+q.options.map((o,j)=>'<label class="quiz-option"><input type="radio" name="q'+i+'" value="'+j+'">'+richText(o)+'</label>').join('')+'<div class="quiz-feedback" role="status" aria-live="polite"></div></article>').join('')+'<div class="quiz-actions"><button class="button button-primary" type="submit">Check answers →</button><span class="quiz-score" id="quiz-score"></span></div></form>'; }
  function renderLesson(day) {
    const l=getLesson(day);
    if (!l || lessonAvailability(l)!=='published') {
      $('#lesson-content').innerHTML='<div class="page-intro"><div class="eyebrow">LESSON NOT AVAILABLE</div><h1>This lesson is <em>not published yet.</em></h1><p>Only published lessons can be opened. This lesson is in development or planned. Visit the curriculum to see its current status.</p><a class="button button-primary" href="#curriculum">Back to curriculum →</a></div>';
      return;
    }
    state.lastDay=day;
    if (!state.visited.includes(day)) state.visited.push(day);
    save();
    const p=getPhase(day);
    const active=sectionOrder.includes(state.activeSection[day])?state.activeSection[day]:'concept';
    const done=sectionOrder.filter(id=>state.sectionDone[sectionKey(day,id)]).length;
    const quiz=state.quizResults[String(day)];
    const evidence=state.demonstrationEvidence[String(day)]||'';
    const nav=sectionOrder.map((id,i)=>'<a class="lesson-side-link '+(active===id?'active':'')+'" href="#'+id+'" data-tab-link="'+id+'" aria-current="'+(active===id?'step':'false')+'"><span class="rail-step">'+String(i+1).padStart(2,'0')+'</span><span>'+sectionLabels[id]+'</span><span class="rail-status">'+(state.sectionDone[sectionKey(day,id)]?'✓':'')+'</span></a>').join('');
    $('#lesson-content').innerHTML='<div class="lesson-layout"><div class="lesson-main"><div class="lesson-title-pin" aria-hidden="true"><span>'+esc(l.title)+'</span></div><header class="lesson-header"><div class="lesson-meta">PHASE 0'+p.id+' · DAY '+String(day).padStart(2,'0')+' / '+p.days+'</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.subtitle)+'</p><div class="lesson-badges"><span>'+esc(l.level)+'</span><span>◷ '+esc(l.duration)+'</span><span>4 learning sections</span></div></header><nav class="lesson-mobile-tabs" aria-label="Lesson sections">'+nav+'</nav><section class="lesson-section '+(active==='concept'?'active':'')+'" id="section-concept">'+renderConcept(l)+'<div class="section-actions"><button class="section-complete" data-complete-section="concept">Mark section complete</button><button class="section-next" data-next-section="application">Continue to application →</button></div></section><section class="lesson-section '+(active==='application'?'active':'')+'" id="section-application">'+renderApplication(l)+'<div class="section-actions"><button class="section-complete" data-complete-section="application">Mark section complete</button><button class="section-next" data-next-section="exercises">Continue to exercises →</button></div></section><section class="lesson-section '+(active==='exercises'?'active':'')+'" id="section-exercises">'+renderExercises(l)+'<div class="section-actions"><button class="section-complete" data-complete-section="exercises">Mark section complete</button><button class="section-next" data-next-section="quiz">Continue to knowledge check →</button></div></section><section class="lesson-section '+(active==='quiz'?'active':'')+'" id="section-quiz">'+renderQuiz(l)+'<div class="section-actions"><button class="section-complete" data-complete-section="quiz">Mark section complete</button><button class="section-next" data-next-section="concept">Back to concept ↑</button></div></section><div class="competency-proof"><div><div class="panel-kicker">COMPETENCY EVIDENCE</div><strong>Studying is not the same as demonstrating.</strong><p>'+esc(l.competency || "Independently apply the lesson skills in a working task.")+'</p><small>Describe what you built, what you tested and what you can now do independently. Save at least 20 characters of evidence.</small><label class="evidence-label" for="competency-evidence">Your evidence</label><textarea id="competency-evidence" rows="3" placeholder="Example: I created..., tested..., and resolved...">'+esc(evidence)+'</textarea></div><button class="button button-dark" id="mark-demonstrated" '+(state.demonstrated.includes(day)||!state.completed.includes(day)?'disabled':'')+'>'+(state.demonstrated.includes(day)?'✓ Competency demonstrated':state.completed.includes(day)?'Record demonstrated skill':'Complete the lesson first')+'</button></div><div class="lesson-nav"><a href="'+(day>1&&getLesson(day-1)&&lessonAvailability(getLesson(day-1))==='published'?'#lesson/day-'+(day-1):'#curriculum')+'"><span>PREVIOUS</span>← '+(day>1&&getLesson(day-1)&&lessonAvailability(getLesson(day-1))==='published'?'Previous lesson':'Curriculum')+'</a><button class="complete-button '+(state.completed.includes(day)?'completed':'')+'" id="mark-complete">'+(state.completed.includes(day)?'✓ Lesson completed':'Mark lesson complete →')+'</button><a href="'+(getLesson(day+1)&&lessonAvailability(getLesson(day+1))==='published'?'#lesson/day-'+(day+1):'#curriculum')+'" style="text-align:right"><span>NEXT</span>'+(getLesson(day+1)&&lessonAvailability(getLesson(day+1))==='published'?'Next lesson →':'Phase overview →')+'</a></div></div><aside class="lesson-sidebar"><details class="lesson-progress-details" open><summary class="lesson-progress-summary"><span class="lesson-rail-kicker">LEARNING STUDIO</span><span class="lesson-progress-summary-line"><strong>Day '+String(day).padStart(2,'0')+'</strong><small id="rail-progress-label">'+done+' of 4 sections complete</small></span><span class="lesson-rail-progress"><span id="rail-progress-fill" style="width:'+(done/4*100)+'%"></span></span><span class="lesson-progress-disclosure" aria-hidden="true">Lesson map <b>⌄</b></span></summary><div class="lesson-progress-details-body"><h4>LESSON MAP</h4>'+nav+'<div class="lesson-rail-note"><strong>Learning rhythm</strong><span>Understand → Apply → Practise → Validate</span></div></div></details></aside></div>';
    if(window.Prism) Prism.highlightAllUnder($('#lesson-content'));
    const progressDetails=$('.lesson-progress-details');
    if(progressDetails)progressDetails.open=!window.matchMedia('(max-width: 760px)').matches;
    wireLesson(day);
    updateSectionProgress(day);
    const lessonHeader=$('.lesson-header');
    const lessonContent=$('#lesson-content');
    if(lessonHeader && lessonContent && 'IntersectionObserver' in window){
      const navHeight=getComputedStyle(document.documentElement).getPropertyValue('--nav-height').trim() || '88px';
      const titleObserver=new IntersectionObserver(entries=>{
        lessonContent.classList.toggle('is-title-pinned',!entries[0].isIntersecting);
      },{rootMargin:'-'+navHeight+' 0px 0px 0px',threshold:0});
      titleObserver.observe(lessonHeader);
    }
  }
  function wireLesson(day) {
    const activate=id=>{
      if(!sectionOrder.includes(id)) return;
      state.activeSection[day]=id;
      save();
      $$('[data-tab-link]').forEach(link=>{const active=link.dataset.tabLink===id;link.classList.toggle('active',active);link.setAttribute('aria-current',active?'step':'false');});
      $$('.lesson-section').forEach(section=>section.classList.toggle('active',section.id==='section-'+id));
      const target=$('#section-'+id);
      if(target) target.scrollIntoView({behavior:prefs.reduceMotion?'auto':'smooth',block:'start'});
    };
    $$('[data-tab-link]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();activate(link.dataset.tabLink);}));
    $$('[data-next-section]').forEach(button=>button.addEventListener('click',()=>activate(button.dataset.nextSection)));
    $$('.details-toggle').forEach(b=>b.addEventListener('click',()=>{const content=b.nextElementSibling;const open=content.classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.textContent=open?(b.dataset.kind==='hint'?'Hide hint':'Hide solution'):(b.dataset.kind==='hint'?'Show hint':'Reveal solution');}));
    $$('.copy-code').forEach(b=>b.addEventListener('click',async()=>{const code=b.closest('.code-block').querySelector('code,pre')?.innerText||'';try{await navigator.clipboard.writeText(code);toast('Copied to clipboard');}catch(_){toast('Clipboard access unavailable');}}));
    $$('.section-complete').forEach(b=>b.addEventListener('click',()=>{state.sectionDone[sectionKey(day,b.dataset.completeSection)]=true;save();updateSectionProgress(day);toast('Section progress saved');}));
    const form=$('#quiz-form');
    if(form) form.addEventListener('submit',e=>{
      e.preventDefault();
      let score=0;
      getLesson(day).quiz.forEach((q,i)=>{
        const chosen=form.querySelector('input[name="q'+i+'"]:checked');
        const card=form.querySelector('[data-question="'+i+'"]');
        const box=$('.quiz-feedback',card);
        const correct=!!chosen&&Number(chosen.value)===q.answer;
        if(correct) score++;
        box.className='quiz-feedback show '+(correct?'correct':'incorrect');
        box.textContent=(correct?'Correct. ':'Not quite. ')+q.why;
      });
      const total=getLesson(day).quiz.length;
      const previous=state.quizResults[String(day)];
      const best=Math.max(previous?.best||0,score);
      state.quizResults[String(day)]={latest:score,best,total,attempts:(previous?.attempts||0)+1};
      save();
      $('#quiz-score').textContent=score+' / '+total+' correct · best '+best+'/'+total;
      toast('Quiz result saved');
    });
    const existing=state.quizResults[String(day)];
    if(existing){const score=$('#quiz-score');if(score)score.textContent='Last attempt '+existing.latest+'/'+existing.total+' · best '+existing.best+'/'+existing.total+' · '+existing.attempts+' attempts';}
    $('#mark-complete').addEventListener('click',()=>{
      if(sectionOrder.some(id=>!state.sectionDone[sectionKey(day,id)])){toast('Complete all four sections first');return;}
      if(!state.completed.includes(day))state.completed.push(day);
      state.completed.sort((x,y)=>x-y);
      const now=new Date();
      const today=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
      state.activityDates=state.activityDates||[];
      if(!state.activityDates.includes(today))state.activityDates.push(today);
      save();
      updateSectionProgress(day);
      $('#mark-complete').textContent='✓ Lesson completed';
      $('#mark-complete').classList.add('completed');
      const proof=$('#mark-demonstrated');
      if(proof){proof.disabled=false;proof.textContent='Record demonstrated skill';}
      toast('Lesson marked complete');
    });
    const demonstratedButton=$('#mark-demonstrated');
    if(demonstratedButton) demonstratedButton.addEventListener('click',()=>{
      if(!state.completed.includes(day)){toast('Complete the lesson before recording competency');return;}
      const evidence=$('#competency-evidence').value.trim();
      if(evidence.length<20){toast('Add at least 20 characters of competency evidence');$('#competency-evidence').focus();return;}
      state.demonstrationEvidence[String(day)]=evidence;
      if(!state.demonstrated.includes(day))state.demonstrated.push(day);
      save();
      demonstratedButton.disabled=true;
      demonstratedButton.textContent='✓ Competency demonstrated';
      toast('Competency evidence recorded');
    });
  }

  window.addEventListener('hashchange',navigate);
  $('#menu-toggle').addEventListener('click',()=>$('#sidebar').classList.contains('open')?closeSidebar(true):openSidebar());
  $('#sidebar-backdrop').addEventListener('click',()=>closeSidebar(true));
  $('#sidebar').addEventListener('keydown',e=>{if(e.key==='Tab' && $('#sidebar').classList.contains('open')){const items=Array.from($('#sidebar').querySelectorAll('a,button,summary,[tabindex]:not([tabindex=\"-1\"])')).filter(el=>!el.hasAttribute('disabled')&&el.offsetParent!==null);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
  $('#reset-progress').addEventListener('click',()=>{if(confirm('Reset all learning progress saved in this browser? This cannot be undone. Your display preferences will be kept.')){state.completed=[];state.visited=[];state.activityDates=[];state.sectionDone={};state.demonstrated=[];state.demonstrationEvidence={};state.quizResults={};state.activeSection={};state.portfolioProjects=[];state.lastDay=1;save();navigate();toast('Progress reset');}});

  const PREF_KEY='aaea-display-prefs-v1';
  function readPrefs(){try{return Object.assign({theme:'dark',largeText:true,reduceMotion:false,compact:false},JSON.parse(localStorage.getItem(PREF_KEY)||'{}'));}catch(_){return {theme:'dark',largeText:true,reduceMotion:false,compact:false};}}
  const prefs=readPrefs();
  function applyPrefs(){document.documentElement.dataset.theme=prefs.theme;document.body.classList.toggle('large-text',prefs.largeText);document.body.classList.toggle('reduce-motion',prefs.reduceMotion);document.body.classList.toggle('compact-mode',prefs.compact);const themeAction=prefs.theme==='dark'?'Switch to light theme':'Switch to dark theme';$('#theme-toggle').textContent=prefs.theme==='dark'?'☼':'☾';$('#theme-toggle').setAttribute('aria-label',themeAction);$('#theme-toggle').title=themeAction;$('#large-text-toggle').checked=prefs.largeText;$('#motion-toggle').checked=prefs.reduceMotion;$('#compact-toggle').checked=prefs.compact;}
  function savePrefs(){localStorage.setItem(PREF_KEY,JSON.stringify(prefs));applyPrefs();}
  $('#theme-toggle').addEventListener('click',()=>{prefs.theme=prefs.theme==='dark'?'light':'dark';savePrefs();});
  $('#settings-toggle').addEventListener('click',()=>{const menu=$('#settings-menu');menu.hidden=!menu.hidden;$('#settings-toggle').setAttribute('aria-expanded',String(!menu.hidden));});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=$('#settings-menu');if(!menu.hidden){menu.hidden=true;$('#settings-toggle').setAttribute('aria-expanded','false');$('#settings-toggle').focus();}if($('#sidebar').classList.contains('open'))closeSidebar(true);}});
  document.addEventListener('click',e=>{if(!e.target.closest('.settings-wrap')){$('#settings-menu').hidden=true;$('#settings-toggle').setAttribute('aria-expanded','false');}});
  $('#large-text-toggle').addEventListener('change',e=>{prefs.largeText=e.target.checked;savePrefs();});
  $('#motion-toggle').addEventListener('change',e=>{prefs.reduceMotion=e.target.checked;savePrefs();});
  $('#compact-toggle').addEventListener('change',e=>{prefs.compact=e.target.checked;savePrefs();});
  applyPrefs();
  renderSidebar(); renderProgress(); navigate();
})();