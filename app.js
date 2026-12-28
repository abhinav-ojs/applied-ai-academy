(() => {
  'use strict';
  const KEY = 'aaea-progress-v1';
  const state = loadState();
  state.sectionDone = state.sectionDone || {};
  state.demonstrated = state.demonstrated || [];
  state.activityDates = state.activityDates || [];
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
  const esc = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');
  function loadState() { try { return JSON.parse(localStorage.getItem(KEY)) || {completed:[], lastDay:1, visited:[], activityDates:[], sectionDone:{}}; } catch (_) { return {completed:[],lastDay:1,visited:[],activityDates:[],sectionDone:{}}; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); renderProgress(); }
  function allLessons() { return ACADEMY.phases.flatMap(p => p.lessons || []); }
  function getLesson(day) { return allLessons().find(l => l.day === Number(day)); }
  function getPhase(day) { return ACADEMY.phases.find(p => day >= p.start && day <= p.end) || ACADEMY.phases[0]; }
  function sectionKey(day, id) { return String(day) + '-' + id; }
  function updateSectionProgress(day) { const ids=tabs.map(t=>t[0]); const done=ids.filter(id=>state.sectionDone[sectionKey(day,id)]).length; Array.from(document.querySelectorAll('.lesson-tab')).forEach(t=>{const label=t.dataset.tab.toUpperCase();t.textContent=label+(state.sectionDone[sectionKey(day,t.dataset.tab)]?' ✓':'');}); Array.from(document.querySelectorAll('.section-complete')).forEach(b=>{const complete=!!state.sectionDone[sectionKey(day,b.dataset.completeSection)];b.textContent=complete?'✓ Section completed':'Mark section complete';b.classList.toggle('completed',complete);}); const button=$('#mark-complete'); if(button){button.disabled=done!==ids.length&&!state.completed.includes(day);button.textContent=state.completed.includes(day)?'✓ Lesson completed':done===ids.length?'Mark lesson complete →':'Complete all 4 sections first';button.classList.toggle('completed',state.completed.includes(day));} const indicator=$('#section-progress'); if(indicator) indicator.innerHTML=ids.map(id=>'<span class="'+(state.sectionDone[sectionKey(day,id)]?'done':'')+'">'+id+'</span>').join('')+'<small>'+done+' / 4 sections complete</small>'; }
  function toast(message) { const el=$('#toast'); el.textContent=message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1900); }
  function currentStreak() { const dates=Array.from(new Set(state.activityDates || [])).sort().reverse(); if (!dates.length) return 0; const today=new Date(); const fmt=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); const yesterday=new Date(today); yesterday.setDate(today.getDate()-1); let cursor=dates.includes(fmt(today))?today:yesterday; if (!dates.includes(fmt(cursor))) return 0; let count=0; while (dates.includes(fmt(cursor))) { count++; cursor.setDate(cursor.getDate()-1); } return count; }
  function navigate() { const hash=location.hash || '#home'; const match=hash.match(/^#lesson\/day-(\d+)/); let route='home'; if (match) { route='lesson'; renderLesson(Number(match[1])); } else if (hash==='#overview') { route='overview'; } else if (hash==='#curriculum') { route='curriculum'; renderCurriculum(); } else if (hash==='#glossary') { route='glossary'; renderGlossary(); } $$('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+route)); document.body.classList.toggle('course-started',route==='lesson'); $$('.top-nav-link').forEach(a=>{const active=a.dataset.route===route;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}); const crumb=$('#crumb-current');if(crumb)crumb.textContent=route==='lesson'?'LESSON':route.toUpperCase(); $$('.side-phase-group').forEach(group=>{const active=route==='lesson' && Number(group.dataset.phase)===getPhase(state.lastDay).id;group.classList.toggle('active',active);if(active)group.open=true;}); $('#sidebar').classList.remove('open'); window.scrollTo({top:0,behavior:'smooth'}); }
  function renderSidebar() {
    $('#side-phases').innerHTML=ACADEMY.phases.map(p=>{
      const lessons=p.lessons||[];
      const lessonItems=lessons.length
        ? lessons.map(l=>'<a class="side-lesson" href="#lesson/day-'+l.day+'"><span>Day '+String(l.day).padStart(2,'0')+'</span><strong>'+esc(l.title)+'</strong><span class="side-lesson-state">'+(state.completed.includes(l.day)?'✓':'→')+'</span></a>').join('')
        : '<p class="side-phase-note">Day-wise lessons for this phase have not been published yet.</p>';
      return '<details class="side-phase-group" data-phase="'+p.id+'" '+(p.id===getPhase(state.lastDay).id?'open':'')+'><summary><span class="side-phase-copy"><strong>'+p.id+'. '+esc(p.name)+'</strong><small>DAYS '+p.start+'–'+p.end+'</small></span><span class="side-phase-chevron" aria-hidden="true">+</span></summary><div class="side-phase-lessons">'+lessonItems+'</div></details>';
    }).join('');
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
      return '<a class="phase-card" href="'+(availableInPhase?'#lesson/day-'+x.lessons.find(l=>lessonAvailability(l)==='published').day:'#curriculum')+'"><div class="phase-card-top"><span class="phase-number">PHASE 0'+x.id+' / DAYS '+x.days+'</span><span class="phase-symbol">'+x.icon+'</span></div><h3>'+esc(x.name)+'</h3><p>'+esc(x.focus)+'</p><div class="phase-card-bottom"><small>'+label+(x.lessons.length?' · '+done+'/'+x.lessons.length+' MAPPED':'')+'</small><span>'+(availableInPhase?'Start phase':status==='in-development'?'View progress':'View plan')+' ↗</span></div></a>';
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
        const row='<span class="lesson-day">DAY '+String(l.day).padStart(2,'0')+'</span><span class="lesson-row-copy"><strong>'+esc(l.title)+'</strong><small>'+esc(l.subtitle)+'</small></span><span class="availability-badge '+availability+'">'+label+'</span><span class="lesson-state '+(done?'done':'')+'">'+(done?'✓':availability==='published'?'↗':'—')+'</span>';
        return availability==='published'?'<a class="lesson-row" href="#lesson/day-'+l.day+'">'+row+'</a>':'<div class="lesson-row coming-soon">'+row+'</div>';
      }).join(''):'<div class="lesson-row coming-soon"><span class="lesson-day">DAYS '+p.days+'</span><span class="lesson-row-copy"><strong>Phase curriculum planned</strong><small>Lesson titles, teaching material and assessments have not yet been published.</small></span><span class="availability-badge planned">PLANNED</span></div>';
      const counts=lessons.length?published+' published · '+inDev+' in development':'Detailed lesson sequence not yet published';
      return '<details class="curriculum-phase" '+(index===0?'open':'')+'><summary class="curriculum-phase-head"><span class="phase-big-number">0'+p.id+'</span><span class="phase-summary-copy"><strong>'+esc(p.name)+'</strong><span>'+esc(p.focus)+'</span></span><span class="phase-days">DAYS '+p.days+'<small>'+phaseLabel+'</small></span><span class="phase-expand-icon" aria-hidden="true">+</span></summary><div class="phase-availability"><span class="availability-badge '+status+'">'+phaseLabel+'</span><span>'+counts+'</span></div><div class="lesson-list">'+lessonRows+'</div></details>';
    }).join('');
  }
  function renderGlossary() { $('#glossary-list').innerHTML=ACADEMY.glossary.map(pair=>'<article class="glossary-item"><strong>'+esc(pair[0])+'</strong><p>'+esc(pair[1])+'</p></article>').join(''); }
  const tabs=[['concept','CONCEPT'],['application','APPLICATION'],['exercises','EXERCISES'],['quiz','QUIZ']];
  function renderConcept(l) { if (!l.concept) return '<h2>Concept</h2><p>Lesson material is being developed to the academy teaching standard.</p>'; return '<div class="eyebrow">BUILD A MENTAL MODEL</div><h2>Understand the foundations</h2><p>'+esc(l.concept.intro)+'</p><div class="callout"><strong>LEARNING OBJECTIVES</strong><ul>'+l.objectives.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div><h3>Before you begin</h3><ul>'+l.prerequisites.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+l.concept.sections.map((item,i)=>'<h3>'+(i+1)+'. '+esc(item[0])+'</h3><p>'+esc(item[1])+'</p>').join('')+'<h3>Key takeaways</h3><ul>'+l.concept.takeaways.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'; }
  function renderApplication(l) { if (!l.application) return '<h2>Guided implementation</h2><p>Practical implementation will be released with this lesson.</p>'; const a=l.application; return '<div class="eyebrow">FROM CONCEPT TO WORKING SOFTWARE</div><h2>Build it step by step</h2><div class="callout"><strong>PRACTICAL OBJECTIVE</strong><p>'+esc(a.scenario)+'</p></div><h3>Tools and setup</h3><ol>'+a.setup.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'+a.steps.map((item,i)=>'<h3>Stage '+(i+1)+': '+esc(item[0])+'</h3><p>'+esc(item[1])+'</p>').join('')+'<div class="code-block"><div class="code-head"><span>hello.py · PYTHON</span><button class="copy-code">Copy code</button></div><pre><code>'+esc(a.code)+'</code></pre></div><h3>Expected output</h3><div class="code-block"><div class="code-head"><span>TERMINAL OUTPUT</span></div><pre>'+esc(a.output)+'</pre></div><h3>Why this works</h3><p>'+esc(a.explanation)+'</p><h3>Save your work with Git</h3><div class="code-block"><div class="code-head"><span>TERMINAL · COMMANDS</span><button class="copy-code">Copy commands</button></div><pre><code>'+esc(a.commands)+'</code></pre></div><h3>Experiment and observe</h3><ul>'+a.experiments.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="callout"><strong>THREE-STAGE PRACTICE</strong><p>1. Follow the steps. 2. Explain what each line does. 3. Modify the program without looking at the original.</p></div>'; }
  function renderExercises(l) { if (!l.exercises) return '<h2>Exercises</h2><p>Exercises are being prepared.</p>'; return '<div class="eyebrow">PRACTISE INDEPENDENTLY</div><h2>Progressive exercises</h2><p>Attempt each challenge before opening its hints or reference solution. The goal is to develop reasoning, not to copy code.</p>'+l.exercises.map(e=>'<article class="exercise-card"><div class="level">'+esc(e.level)+'</div><h3>'+esc(e.title)+'</h3><p>'+esc(e.problem)+'</p><h4>Learning objective</h4><p>'+esc(e.objective)+'</p><h4>Requirements</h4><ul>'+e.requirements.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><h4>Expected behaviour</h4><p>'+esc(e.expected)+'</p><button class="details-toggle" data-kind="hint">Show hint</button><div class="details-content"><p>'+esc(e.hint)+'</p></div><button class="details-toggle" data-kind="solution">Reveal reference solution</button><div class="details-content"><div class="code-block"><div class="code-head"><span>REFERENCE SOLUTION</span><button class="copy-code">Copy code</button></div><pre><code>'+esc(e.solution)+'</code></pre></div><p>'+esc(e.explanation)+'</p></div></article>').join(''); }
  function renderQuiz(l) { if (!l.quiz) return '<h2>Knowledge check</h2><p>Quiz is being prepared.</p>'; return '<div class="eyebrow">CHECK YOUR UNDERSTANDING</div><h2>Knowledge check</h2><p>Choose an answer for each question, then check your responses. Read the explanation even when you answer correctly.</p><form id="quiz-form">'+l.quiz.map((q,i)=>'<article class="quiz-card" data-question="'+i+'"><h3>'+(i+1)+'. '+esc(q.q)+'</h3>'+q.options.map((o,j)=>'<label class="quiz-option"><input type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<div class="quiz-feedback" role="status" aria-live="polite"></div></article>').join('')+'<div class="quiz-actions"><button class="button button-primary" type="submit">Check answers →</button><span class="quiz-score" id="quiz-score"></span></div></form>'; }
  function renderLesson(day) { const l=getLesson(day); if (!l || lessonAvailability(l)!=='published') { $('#lesson-content').innerHTML='<div class="page-intro"><div class="eyebrow">LESSON NOT AVAILABLE</div><h1>This lesson is <em>not published yet.</em></h1><p>Only published lessons can be opened. This lesson is in development or planned. Visit the curriculum to see its current status.</p><a class="button button-primary" href="#curriculum">Back to curriculum →</a></div>'; return; } state.lastDay=day; if (!state.visited.includes(day)) state.visited.push(day); save(); const p=getPhase(day); $('#lesson-content').innerHTML='<div class="lesson-layout"><aside class="lesson-sidebar"><h4>IN THIS LESSON</h4>'+tabs.map(pair=>'<a class="lesson-side-link" href="#'+pair[0]+'" data-tab-link="'+pair[0]+'">'+pair[1]+'</a>').join('')+'</aside><div class="lesson-main"><header class="lesson-header"><div class="lesson-meta">PHASE 0'+p.id+' · DAY '+String(day).padStart(2,'0')+' / '+p.days+'</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.subtitle)+'</p><div class="lesson-badges"><span>'+esc(l.level)+'</span><span>◷ '+esc(l.duration)+'</span><span>4 learning sections</span></div><div class="section-progress" id="section-progress"></div></header><nav class="lesson-tabs" aria-label="Lesson sections">'+tabs.map((pair,i)=>'<button class="lesson-tab '+(i===0?'active':'')+'" data-tab="'+pair[0]+'">'+pair[1]+'</button>').join('')+'</nav><section class="lesson-section active" id="section-concept">'+renderConcept(l)+'<button class="section-complete" data-complete-section="concept">Mark section complete</button></section><section class="lesson-section" id="section-application">'+renderApplication(l)+'<button class="section-complete" data-complete-section="application">Mark section complete</button></section><section class="lesson-section" id="section-exercises">'+renderExercises(l)+'<button class="section-complete" data-complete-section="exercises">Mark section complete</button></section><section class="lesson-section" id="section-quiz">'+renderQuiz(l)+'<button class="section-complete" data-complete-section="quiz">Mark section complete</button></section><div class="competency-proof"><div><div class="panel-kicker">COMPETENCY EVIDENCE</div><strong>Studying is not the same as demonstrating.</strong><p>'+esc(l.competency || "Independently apply the lesson skills in a working task.")+'</p><small>Mark this only after you can complete the task independently and explain your decisions.</small></div><button class="button button-dark" id="mark-demonstrated" '+(state.demonstrated.includes(day)||!state.completed.includes(day)?'disabled':'')+'>'+(state.demonstrated.includes(day)?'✓ Competency demonstrated':state.completed.includes(day)?'Record demonstrated skill':'Complete the lesson first')+'</button></div><div class="lesson-nav"><a href="'+(day>1&&getLesson(day-1)?'#lesson/day-'+(day-1):'#curriculum')+'"><span>PREVIOUS</span>← '+(day>1&&getLesson(day-1)?'Previous lesson':'Curriculum')+'</a><button class="complete-button '+(state.completed.includes(day)?'completed':'')+'" id="mark-complete">'+(state.completed.includes(day)?'✓ Lesson completed':'Mark lesson complete →')+'</button><a href="'+(getLesson(day+1)?'#lesson/day-'+(day+1):'#curriculum')+'" style="text-align:right"><span>NEXT</span>'+(getLesson(day+1)?'Next lesson →':'Phase overview →')+'</a></div></div></div>'; wireLesson(day); updateSectionProgress(day); }
  function wireLesson(day) {
    const activate=id=>{$('.lesson-tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===id));$('[data-tab-link]').forEach(a=>a.classList.toggle('active',a.dataset.tabLink===id));$('.lesson-section').forEach(s=>s.classList.toggle('active',s.id==='section-'+id));};
    $('.lesson-tab').forEach(t=>t.addEventListener('click',()=>activate(t.dataset.tab)));
    $('[data-tab-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();activate(a.dataset.tabLink);}));
    $('.details-toggle').forEach(b=>b.addEventListener('click',()=>{const c=b.nextElementSibling;c.classList.toggle('open');b.textContent=c.classList.contains('open')?(b.dataset.kind==='hint'?'Hide hint':'Hide solution'):(b.dataset.kind==='hint'?'Show hint':'Reveal reference solution');}));
    $('.copy-code').forEach(b=>b.addEventListener('click',async()=>{const text=b.closest('.code-block').querySelector('code,pre')?.innerText||'';try{await navigator.clipboard.writeText(text);toast('Copied to clipboard');}catch(_){toast('Clipboard access unavailable');}}));
    $$('.section-complete').forEach(b=>b.addEventListener('click',()=>{state.sectionDone[sectionKey(day,b.dataset.completeSection)]=true;save();updateSectionProgress(day);toast('Section progress saved');}));
    const form=$('#quiz-form'); if(form) form.addEventListener('submit',e=>{e.preventDefault();let score=0;getLesson(day).quiz.forEach((q,i)=>{const chosen=form.querySelector('input[name="q'+i+'"]:checked');const card=form.querySelector('[data-question="'+i+'"]');const box=$('.quiz-feedback',card);const correct=!!chosen&&Number(chosen.value)===q.answer;if(correct)score++;box.className='quiz-feedback show '+(correct?'correct':'incorrect');box.textContent=(correct?'Correct. ':'Not quite. ')+q.why;});$('#quiz-score').textContent=score+' / '+getLesson(day).quiz.length+' correct';});
    $('#mark-complete').addEventListener('click',()=>{if(tabs.some(t=>!state.sectionDone[sectionKey(day,t[0])] )){toast('Complete all four sections first');return;} if(!state.completed.includes(day))state.completed.push(day);state.completed.sort((a,b)=>a-b);const now=new Date();const today=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');state.activityDates=state.activityDates||[];if(!state.activityDates.includes(today))state.activityDates.push(today);save();updateSectionProgress(day);$('#mark-complete').textContent='✓ Lesson completed';$('#mark-complete').classList.add('completed');const proof=$('#mark-demonstrated');if(proof){proof.disabled=false;proof.textContent='Record demonstrated skill';}toast('Lesson marked complete');});
    const demonstratedButton=$('#mark-demonstrated');
    if(demonstratedButton) demonstratedButton.addEventListener('click',()=>{
      if(!state.completed.includes(day)){toast('Complete the lesson before recording competency');return;}
      if(!state.demonstrated.includes(day)) state.demonstrated.push(day);
      save();
      demonstratedButton.disabled=true;
      demonstratedButton.textContent='✓ Competency demonstrated';
      toast('Competency evidence recorded');
    });
  }
  window.addEventListener('hashchange',navigate);
  $('#menu-toggle').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  $('#reset-progress').addEventListener('click',()=>{if(confirm('Reset all learning progress saved in this browser? This cannot be undone. Your display preferences will be kept.')){state.completed=[];state.visited=[];state.activityDates=[];state.sectionDone={};state.demonstrated=[];state.lastDay=1;save();navigate();toast('Progress reset');}});

  const PREF_KEY='aaea-display-prefs-v1';
  function readPrefs(){try{return Object.assign({theme:'dark',largeText:true,reduceMotion:false,compact:false},JSON.parse(localStorage.getItem(PREF_KEY)||'{}'));}catch(_){return {theme:'dark',largeText:true,reduceMotion:false,compact:false};}}
  const prefs=readPrefs();
  function applyPrefs(){document.documentElement.dataset.theme=prefs.theme;document.body.classList.toggle('large-text',prefs.largeText);document.body.classList.toggle('reduce-motion',prefs.reduceMotion);document.body.classList.toggle('compact-mode',prefs.compact);$('#theme-toggle').textContent=prefs.theme==='dark'?'☼':'☾';$('#large-text-toggle').checked=prefs.largeText;$('#motion-toggle').checked=prefs.reduceMotion;$('#compact-toggle').checked=prefs.compact;}
  function savePrefs(){localStorage.setItem(PREF_KEY,JSON.stringify(prefs));applyPrefs();}
  $('#theme-toggle').addEventListener('click',()=>{prefs.theme=prefs.theme==='dark'?'light':'dark';savePrefs();});
  $('#settings-toggle').addEventListener('click',()=>{const menu=$('#settings-menu');menu.hidden=!menu.hidden;$('#settings-toggle').setAttribute('aria-expanded',String(!menu.hidden));});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=$('#settings-menu');menu.hidden=true;$('#settings-toggle').setAttribute('aria-expanded','false');$('#settings-toggle').focus();$('#sidebar').classList.remove('open');}});
  document.addEventListener('click',e=>{if(!e.target.closest('.settings-wrap')){$('#settings-menu').hidden=true;$('#settings-toggle').setAttribute('aria-expanded','false');}});
  $('#large-text-toggle').addEventListener('change',e=>{prefs.largeText=e.target.checked;savePrefs();});
  $('#motion-toggle').addEventListener('change',e=>{prefs.reduceMotion=e.target.checked;savePrefs();});
  $('#compact-toggle').addEventListener('change',e=>{prefs.compact=e.target.checked;savePrefs();});
  applyPrefs();
  renderSidebar(); renderProgress(); navigate();
})();