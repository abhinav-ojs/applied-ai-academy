(() => {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const STORAGE_KEY = 'applied-ai-academy-progress-v1';
  const state = { openPhases: new Set([1]), activeDay: null, activeTab: 'theory', lessonHtml: '' };
  const published = window.CURRICULUM.flatMap(p => p.days.filter(d => d.status === 'published'));
  let progress = loadProgress();

  function loadProgress(){
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {completed:[],tasks:[]}; }
    catch { return {completed:[],tasks:[]}; }
  }
  function saveProgress(){ try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (error) { console.warn('Progress could not be saved in this browser:', error); } updateProgress(); }
  function updateProgress(){
    const count = published.filter(d => progress.completed.includes(d.day)).length;
    $('#progress-count').textContent = `${count} / ${published.length}`;
    $('#progress-bar').style.width = `${published.length ? count/published.length*100 : 0}%`;
    $('#progress-caption').textContent = count === published.length ? 'All currently published lessons completed. New days will appear here.' : `${published.length-count} published ${published.length-count===1?'lesson':'lessons'} left to complete.`;
  }
  function iconForPhase(id){return ['ph-compass-tool','ph-server','ph-brain','ph-shield-check','ph-cloud-arrow-up','ph-briefcase'][id-1] || 'ph-book-open';}
  function renderNav(){
    const nav=$('#phase-nav'); nav.innerHTML='';
    window.CURRICULUM.forEach(phase=>{
      const group=document.createElement('section'); group.className='phase-group';
      const trigger=document.createElement('button'); trigger.type='button'; trigger.className='phase-trigger'; trigger.setAttribute('aria-expanded',state.openPhases.has(phase.id));
      trigger.innerHTML=`<i class="ph ph-caret-right phase-chevron"></i><span class="phase-mini-icon"><i class="ph ${iconForPhase(phase.id)}"></i></span><span class="phase-trigger-text"><b>Phase ${String(phase.id).padStart(2,'0')} · ${phase.name}</b><small>${phase.weeks} · Days ${phase.start}–${phase.end}</small></span>`;
      trigger.addEventListener('click',()=>{state.openPhases.has(phase.id)?state.openPhases.delete(phase.id):state.openPhases.add(phase.id);renderNav();});
      group.appendChild(trigger);
      if(state.openPhases.has(phase.id)){
        const list=document.createElement('div'); list.className='phase-day-list';
        phase.days.forEach(day=>{
          const publishedDay=day.status==='published'; const active=state.activeDay===day.day; const complete=progress.completed.includes(day.day);
          const btn=document.createElement('button'); btn.type='button'; btn.className=`day-link${active?' active':''}`; btn.disabled=!publishedDay; btn.setAttribute('aria-current',active?'page':'false');
          btn.innerHTML=`<span class="day-index">${String(day.day).padStart(2,'0')}</span><span class="day-title">${day.title}</span>${complete?'<i class="ph ph-check-circle day-tick"></i>':publishedDay?'':'<i class="ph ph-lock-simple day-locked"></i>'}`;
          if(publishedDay) btn.addEventListener('click',()=>openDay(day.day));
          list.appendChild(btn);
        }); group.appendChild(list);
      }
      nav.appendChild(group);
    });
  }
  function getDay(dayNo){return published.find(d=>d.day===dayNo);}
  function getPhase(dayNo){return window.CURRICULUM.find(p=>p.days.some(d=>d.day===dayNo));}
  async function openDay(dayNo){
    const day=getDay(dayNo); if(!day) return;
    state.activeDay=dayNo; state.activeTab='theory';
    const phase=getPhase(dayNo); state.openPhases.add(phase.id); renderNav();
    $('#welcome-panel').hidden=true; $('#lesson-shell').hidden=false;
    $('#lesson-title').textContent=day.title;
    $('#lesson-subtitle').textContent=dayNo===1?'Set up the tools and understand the basic execution model behind your first Python programs.':dayNo===2?'Learn to navigate folders, create files and make a clean, repeatable project workspace.':dayNo===3?'Learn how Python represents, combines and organizes the data your programs work with.':'Make programs choose, repeat work and package behaviour into reusable functions.';
    $('#lesson-day-tag').textContent=`DAY ${String(dayNo).padStart(2,'0')} · PHASE ${phase.id}`;
    $('#lesson-breadcrumb').innerHTML=`<a href="index.html">Academy</a><i class="ph ph-caret-right"></i><span>Phase ${phase.id}: ${phase.name}</span><i class="ph ph-caret-right"></i><span>Day ${String(dayNo).padStart(2,'0')}</span>`;
    $('#lesson-meta').innerHTML=`<span><i class="ph ph-clock"></i>${day.time}</span><span><i class="ph ph-book-open"></i>4 learning sections</span><span><i class="ph ph-check-circle"></i>${progress.completed.includes(dayNo)?'Completed':'In progress'}</span>`;
    const objectives={1:'Set up and verify the complete Python development workflow: editor → interpreter → terminal → Git.',2:'Create and inspect a structured project using PowerShell, paths and repeatable commands.',3:'Represent real information with suitable Python types and collections, then inspect and transform it.',4:'Use conditions, loops and functions to build a small program with clear inputs and outputs.'};
    $('#lesson-objective').textContent=objectives[dayNo];
    $('#lesson-content').innerHTML='<div class="loading-state">Opening your lesson…</div>';
    try{
      const response=await fetch(day.file); if(!response.ok) throw new Error(`Lesson file returned ${response.status}`);
      state.lessonHtml=await response.text(); $('#lesson-content').innerHTML=state.lessonHtml;
      setTab('theory'); hydrateTasks(); wireQuizzes(); updateCompletionButton();
    }catch(error){
      $('#lesson-content').innerHTML=`<div class="note-block note-warning"><b>Lesson could not be loaded.</b><p>Check that the site is being served from its project folder and that <code>${day.file}</code> exists. ${error.message}</p></div>`;
    }
    $('#prev-day').disabled=!getDay(dayNo-1); $('#next-day').disabled=!getDay(dayNo+1);
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function setTab(tab){
    state.activeTab=tab;
    $$('.lesson-tab').forEach(btn=>{const active=btn.dataset.tab===tab;btn.classList.toggle('active',active);btn.setAttribute('aria-selected',active?'true':'false');});
    $$('.lesson-section',$('#lesson-content')).forEach(section=>section.hidden=section.dataset.section!==tab);
  }
  function hydrateTasks(){
    $$('input[data-task]',$('#lesson-content')).forEach(input=>{
      input.checked=progress.tasks.includes(input.dataset.task);
      input.closest('.exercise')?.classList.toggle('completed',input.checked);
      input.addEventListener('change',()=>{
        const id=input.dataset.task;
        progress.tasks=input.checked?[...new Set([...progress.tasks,id])]:progress.tasks.filter(x=>x!==id);
        input.closest('.exercise')?.classList.toggle('completed',input.checked); saveProgress();
      });
    });
  }
  function wireQuizzes(){
    const questions=$$('.quiz-question',$('#lesson-content'));
    questions.forEach(question=>{
      $('.quiz-check',question).addEventListener('click',()=>{
        const selected=$('input[type=radio]:checked',question); const feedback=$('.quiz-feedback',question);
        if(!selected){feedback.textContent='Choose an answer first, then check it.';feedback.className='quiz-feedback incorrect';return;}
        const correct=selected.value===question.dataset.answer;
        question.classList.add('checked'); feedback.textContent=correct?'Correct — well reasoned.':'Not quite. Read the explanation, then try to explain the correct choice in your own words.';
        feedback.className=`quiz-feedback ${correct?'correct':'incorrect'}`;
        question.dataset.checked='true'; question.dataset.correct=String(correct); updateQuizSummary(questions);
      });
    });
  }
  function updateQuizSummary(questions){
    const checked=questions.filter(q=>q.dataset.checked==='true'); const correct=checked.filter(q=>q.dataset.correct==='true').length;
    const summary=$('#quiz-summary'); if(!summary)return;
    summary.innerHTML=`<i class="ph ph-chart-bar"></i><span>${checked.length===questions.length?`Result: ${correct} / ${questions.length} correct. Review the explanations for every question.`:`${checked.length} of ${questions.length} checked · ${correct} correct so far.`}</span>`;
  }
  function updateCompletionButton(){
    const done=progress.completed.includes(state.activeDay); $('#complete-day').innerHTML=done?'Completed <i class="ph ph-check-circle"></i>':'Mark day complete <i class="ph ph-check"></i>'; $('#complete-day').classList.toggle('button-primary',!done); $('#complete-day').classList.toggle('button-outline',done);
  }
  $('#expand-all').addEventListener('click',()=>{state.openPhases=new Set(window.CURRICULUM.map(p=>p.id));renderNav();});
  $('#collapse-all').addEventListener('click',()=>{state.openPhases.clear();renderNav();});
  $('#resume-button').addEventListener('click',()=>{const next=published.find(d=>!progress.completed.includes(d.day));openDay(next?next.day:published[0].day);});
  $$('.lesson-tab').forEach(btn=>btn.addEventListener('click',()=>setTab(btn.dataset.tab)));
  $('#complete-day').addEventListener('click',()=>{
    if(!state.activeDay)return;
    progress.completed=progress.completed.includes(state.activeDay)?progress.completed.filter(x=>x!==state.activeDay):[...progress.completed,state.activeDay];
    saveProgress();renderNav();updateCompletionButton();
    const day=getDay(state.activeDay);const idx=published.indexOf(day);const next=published[idx+1];
    $('#lesson-meta').innerHTML=`<span><i class="ph ph-clock"></i>${day.time}</span><span><i class="ph ph-book-open"></i>4 learning sections</span><span><i class="ph ph-check-circle"></i>${progress.completed.includes(day.day)?'Completed':'In progress'}</span>`;
    if(progress.completed.includes(day.day)&&next){$('#complete-day').innerHTML='Day completed <i class="ph ph-check-circle"></i>';}
  });
  $('#prev-day').addEventListener('click',()=>{if(getDay(state.activeDay-1))openDay(state.activeDay-1);});
  $('#next-day').addEventListener('click',()=>{if(getDay(state.activeDay+1))openDay(state.activeDay+1);});
  renderNav();updateProgress();
  const params=new URLSearchParams(location.search);const dayParam=Number(params.get('day'));
  if(getDay(dayParam))openDay(dayParam);
})();
