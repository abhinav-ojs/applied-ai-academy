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
    $('#lesson-subtitle').textContent=day.subtitle || `Learn and apply ${day.title.toLowerCase()} through a guided practical exercise.`;
    $('#lesson-day-tag').textContent=`DAY ${String(dayNo).padStart(2,'0')} · PHASE ${phase.id}`;
    $('#lesson-breadcrumb').innerHTML=`<a href="index.html">Academy</a><i class="ph ph-caret-right"></i><span>Phase ${phase.id}: ${phase.name}</span><i class="ph ph-caret-right"></i><span>Day ${String(dayNo).padStart(2,'0')}</span>`;
    $('#lesson-meta').innerHTML=`<span><i class="ph ph-clock"></i>${day.time}</span><span><i class="ph ph-book-open"></i>4 learning sections</span><span><i class="ph ph-check-circle"></i>${progress.completed.includes(dayNo)?'Completed':'In progress'}</span>`;
    const objectives={1:'Set up and verify the complete Python development workflow: editor → interpreter → terminal → Git.',2:'Create and inspect a structured project using PowerShell, paths and repeatable commands.',3:'Represent real information with suitable Python types and collections, then inspect and transform it.',4:'Use conditions, loops and functions to build a small program with clear inputs and outputs.'};
    $('#lesson-objective').textContent=day.objective || objectives[dayNo] || `Understand, implement, test and explain ${day.title.toLowerCase()}.`;
    $('#lesson-content').innerHTML='<div class="loading-state">Opening your lesson…</div>';
    try{
      const response=await fetch(day.file); if(!response.ok) throw new Error(`Lesson file returned ${response.status}`);
      state.lessonHtml=decorateLesson(await response.text(), day); $('#lesson-content').innerHTML=state.lessonHtml;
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
  function decorateLesson(html, day){
    if(!day.qualityNote) return html;
    const start = html.indexOf('<div class="chapter-intro">');
    if(start < 0) return html;
    const end = html.indexOf('</div>', start);
    if(end < 0) return html;
    const safe = String(day.qualityNote).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    html = html.replace("A decision that improves one dimension may make another worse: more context can increase cost, more retries can amplify an outage, more abstraction can hide a simple flow, and more retrieval candidates can introduce noise. Select based on measurable requirements rather than habit.", "For this topic, compare the guarantee you need, the failure modes you can accept and the evidence you will use to verify the result. Record the trade-off instead of choosing by habit.");
    const callout = '<div class="note-block lesson-quality-note"><b>Real-world checkpoint</b><p>' + safe + '</p></div>';
    return html.slice(0, end + 6) + callout + html.slice(end + 6);
  }
  function prepareQuizOptions(question, questionIndex, isTemplate, dayMeta){
    const labels = $$('label', question).filter(label => $('input[type="radio"]', label));
    if(labels.length !== 4) return;
    const originalAnswer = question.dataset.answer;
    const correctLabel = labels.find(label => $('input[type="radio"]', label).value === originalAnswer);
    if(!correctLabel) return;
    if(isTemplate){
      const distractors = [
        [
          'Choose the most familiar library first, then reshape the requirement around its defaults without checking the guarantees it provides.',
          'Optimize for the fewest lines of code even when inputs, outputs and failure paths become difficult to inspect.',
          'Assume the ordinary case represents every input and postpone validation until a defect appears.'
        ],
        [
          'Trust the caller to provide valid information and pass the payload directly into the main operation.',
          'Combine parsing, validation and side effects in one large unit so its steps cannot be tested independently.',
          'Return a default success response for invalid input without preserving or reporting the failure.'
        ],
        [
          'Overfit the solution to one successful example and never exercise an empty or boundary input.',
          'Change several independent variables at once, then attribute the result to only one of them.',
          'Depend on an undocumented default instead of checking the component contract.'
        ],
        [
          'Keep every responsibility together to avoid introducing another function, module or service boundary.',
          'Use manual happy-path checks as a substitute for repeatable tests and explicit error handling.',
          'Treat inputs as trustworthy after basic parsing, without validating application-level rules.'
        ],
        [
          'Let the model decide whether a user is authorized, then execute any tool arguments it produces.',
          'Treat one fluent demo answer as proof that the complete application is ready for different users and inputs.',
          'Store provider output directly and skip schema, source-evidence and policy checks before acting.'
        ]
      ];
      const heading = $('h3', question);
      if(questionIndex === 2 && heading) heading.textContent = "Which risk is specifically highlighted for today's topic?";
      if(questionIndex === 3){
        if(heading) heading.textContent = "Which approach improves maintainability for this task?";
        const checkDistractors = [
          "Hide dependencies in globals, avoid clear interfaces, and test only the ordinary success path.",
          "Combine parsing, rules, storage and external calls in one endpoint to reduce file count.",
          "Accept all input after parsing and rely on manual checks before every production release."
        ];
        labels.filter(label => label !== correctLabel).forEach((label, i) => {
          const span = $('span', label);
          if(span) span.textContent = checkDistractors[i];
        });
        const explanation = $('.quiz-explanation', question);
        if(explanation && dayMeta?.qualityNote) explanation.textContent = "A practical verification task for this lesson is: " + dayMeta.qualityNote;
      } else if(questionIndex === 4){
        if(heading) heading.textContent = "How does this capability support a dependable AI application?";
        const correctSpan = $('span', correctLabel);
        if(correctSpan) correctSpan.textContent = "It gives the surrounding application a clear, testable boundary.";
        const aiDistractors = [
          "It removes the need for ordinary software engineering controls.",
          "Model outputs can bypass validation when they sound fluent.",
          "One successful prompt proves the complete application is reliable."
        ];
        labels.filter(label => label !== correctLabel).forEach((label, i) => {
          const span = $('span', label);
          if(span) span.textContent = aiDistractors[i];
        });
        const explanation = $('.quiz-explanation', question);
        if(explanation && dayMeta?.qualityNote) explanation.textContent = "Apply this principle to today's work: " + dayMeta.qualityNote;
      } else {
        if(questionIndex === 2 && heading) heading.textContent = "Which risk is specifically highlighted for today's topic?";
        labels.filter(label => label !== correctLabel).forEach((label, i) => {
          const span = $('span', label);
          if(span) span.textContent = distractors[questionIndex]?.[i] || span.textContent;
        });
      }
    }
    const wrongLabels = labels.filter(label => label !== correctLabel);
    const correctIndex = (state.activeDay * 7 + questionIndex * 3) % 4;
    const ordered = [];
    let wrongIndex = 0;
    for(let i=0;i<4;i++) ordered.push(i === correctIndex ? correctLabel : wrongLabels[wrongIndex++]);
    const checkButton = $('.quiz-check', question);
    labels.forEach(label => label.remove());
    const letters = ['a','b','c','d'];
    ordered.forEach((label, i) => {
      $('input[type="radio"]', label).value = letters[i];
      checkButton.before(label);
    });
    question.dataset.answer = letters[correctIndex];
    $('.quiz-feedback', question)?.setAttribute('aria-live', 'polite');
  }
  function wireQuizzes(){
    const questions=$$('.quiz-question',$('#lesson-content'));
    const isTemplate=state.activeDay >= 5 && ![5,50,51,52,53,58,59,60,64,65,66,67,68,69,70].includes(state.activeDay);
    questions.forEach((question,index)=>{
      prepareQuizOptions(question,index,isTemplate,getDay(state.activeDay));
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
