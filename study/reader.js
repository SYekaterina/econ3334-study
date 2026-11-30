(() => {
  'use strict';
  const id = document.body.dataset.module;
  const basics = id === 'b1';
  const mod = basics ? window.FOUNDATIONS : id === 't3' ? window.FINAL_TUTORIAL : id.startsWith('q') ? window.QUIZZES[id] : window.TUTORIALS[id];
  const quiz = id.startsWith('q'), steps = mod.steps;
  const root = document.getElementById('exercise'), list=document.getElementById('step-list'), contents=document.getElementById('contents');
  const key = 'econ3334.study.v1.' + id;
  let memory = {};
  try { const raw=JSON.parse(localStorage.getItem(key)||'{}'); if(raw && typeof raw==='object'&&!Array.isArray(raw)) memory=raw; } catch {}
  function save(){try {localStorage.setItem(key,JSON.stringify(memory));} catch {}}
  function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;}
  function add(p,...kids){p.append(...kids);return p;}
  function paragraphs(parent,values){for(const str of Array.isArray(values)? values:[values])if(str)parent.append(el('p',str));}
  function details(title,values){const d=add(el('details'),el('summary',title));paragraphs(d,values);return d;}
  function table(data){
    const t=el('table'), thead=el('thead'), head=el('tr'), body=el('tbody');
    for(const str of data.headers){const th=el('th',str);th.scope='col';head.append(th);}
    add(t,add(thead,head),body);
    for(const row of data.rows){const tr=el('tr');for(const v of row)tr.append(el('td',String(v)));body.append(tr);}
    return add(el('div',undefined,'tblwrap'),t);
  }
  function button(text,cls){const b=el('button',text,cls||'btn');b.type='button';return b;}
  const courseRoot = new URL('../', document.currentScript.src);
  function link(text,href,cls){
    if(href.startsWith('/')){
      const [path, fragment] = href.split('#');
      const file = path==='/'?'index.html':path.slice(1)+'/index.html';
      href = new URL(file+(fragment?'#'+fragment:''), courseRoot).href;
    }const a=el('a',text,cls);a.href=href;return a;}
  const sectionOf = step => step.section || (id === 't3' ? 'Core review' : 'Tutorial');
  const sectionHash = label => '#'+label.toLowerCase().replaceAll(' ', '-');
  const foundationsLinks = {
    't1-6':[3,'Standard deviation and standard error'], 't1-7':[1,'One-sided and two-sided confidence intervals'],
    't2-4':[7,'Omitted-variable bias'], 't2-5':[4,'Testing a benchmark'], 't2-6':[8,'Comparing two groups'],
    't3-4':[1,'One-sided and two-sided confidence intervals'], 't3-9':[9,'Instrument validity'],
    'q1-3':[4,'Reading a two-sided p-value'], 'q1-5':[5,'Statistical and practical importance'], 'q1-6':[6,'Type I error, Type II error and power'],
    'q2-4':[4,'Testing a benchmark'], 'q2-5':[7,'Omitted-variable bias'], 'q2-6':[8,'Comparing two groups'],
    'q3-5':[7,'Confounding and random assignment'], 'q3-6':[9,'Instrument validity']
  };
  function getIndex(){
    const match=/^#step-(\d+)$/.exec(location.hash);
    const section=location.hash ? steps.findIndex(step => sectionHash(sectionOf(step))===location.hash) : -1;
    const n=match ? Number(match[1])-1 : section>=0 ? section : memory.last;
    return Number.isInteger(n)&&n>=0&&n<steps.length?n:0;
  }
  function explore(factory){
    const pane=el('details',undefined,'study-figure');
    const title=el('summary',factory.title);
    pane.append(title);
    let rendered=false;
    function draw(){
      if(!pane.open || rendered)return;
      const box=el('div',undefined,'figure-content');box.append(factory());pane.append(box);rendered=true;
    }
    pane.addEventListener('toggle',draw);
    pane.open=true;draw();return pane;
  }
  // Fractions are useful for exact p-values and proportions.
  function number(raw){
    const s=String(raw).trim().replace(/−/g,'-');const pattern=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    const parts=s.split('/');if(parts.length>2||parts.some(x=>!pattern.test(x.trim())))return NaN;
    const value=Number(parts[0])/(parts.length===2?Number(parts[1]):1);return Number.isFinite(value)?value:NaN;
  }
  function sampling(){
    const box=el('section',undefined,'sampling'),head=el('h3','Try repeated sampling'),lab=el('label','Students per sample '),select=el('select');
    for(const n of [10,40,100]){const option=el('option',String(n));option.value=n;select.append(option);}
    add(lab,select);const run=button('Draw 200 samples'),result=el('output');result.setAttribute('aria-live','polite');
    run.addEventListener('click',()=>{const n=Number(select.value), means=[];for(let rep=0;rep<200;rep++){let sum=0;for(let j=0;j<n;j++)sum+=Math.random()<.5?1:0;means.push(sum/n);}
      const mean=means.reduce((a,b)=>a+b,0)/means.length;const spread=Math.sqrt(means.reduce((a,x)=>a+(x-mean)**2,0)/(means.length-1));
      result.textContent='Across 200 samples, the average share is '+mean.toFixed(3)+' and its standard deviation is '+spread.toFixed(3)+'. The theoretical standard error is '+Math.sqrt(.25/n).toFixed(3)+'.';});
    return add(box,head,el('p','Suppose each student has a 50% chance of enrolling, independently. Increase the sample size and compare how much the sample share varies.'),lab,run,result);
  }
  function render(focus){
    const i=getIndex(),s=steps[i], state=memory[i]&&typeof memory[i]==='object'?memory[i]:{};
    memory[i]=state;memory.last=i;save();
    const unit=basics?'Lesson':quiz?'Question':'Activity';
    root.replaceChildren();list.replaceChildren();
    document.getElementById('rail-counter').textContent=(i+1)+' / '+steps.length;
    steps.forEach((step,j)=>{
      if(!quiz && (j===0 || sectionOf(steps[j-1])!==sectionOf(step))){
        list.append(el('div',sectionOf(step),'section-label'));
      }
      const a=link('','#step-'+(j+1)); add(a,el('span',String(j+1).padStart(2,'0'),'no'),el('span',step.title));
      if(i===j)a.setAttribute('aria-current','step');
      if(a.hash===location.hash)a.addEventListener('click',()=>{if(!wide.matches)contents.open=false;});
      list.append(a);});
    if(wide.matches){
      const active=list.querySelector('[aria-current="step"]');
      if(active){
        const offset=active.getBoundingClientRect().top-list.getBoundingClientRect().top;
        if(offset<0 || offset+active.offsetHeight>list.clientHeight)list.scrollTop+=offset-list.clientHeight/3;
      }
    }
    const meta=unit+' '+(i+1)+' of '+steps.length;
    root.append(el('div',quiz ? meta : sectionOf(s)+' · '+meta,'step-tag'));
    const heading=el('h2',s.title);heading.tabIndex=-1;root.append(heading);paragraphs(root,s.body);
    const activityId=id+'-'+(i+1);
    const figure=window.courseFigures?.[activityId] || window.courseFigures?.[s.title];
    if(basics && figure)root.append(explore(figure));
    if(basics)root.append(el('h3','Check your understanding','check-heading'));
    if(s.table)root.append(table(s.table));
    const form=el('form');form.noValidate=true;root.append(form);
    const question=el('p',s.question,'question');question.id='current-question';form.append(question);
    const fields=el('fieldset',undefined,'response'), inputs=[];
    fields.setAttribute('aria-labelledby',question.id);form.append(fields);
    if(s.choices){
      fields.classList.add('options');
      s.choices.forEach((choice,j)=>{const opt=el('label',undefined,'opt'),inp=el('input');inp.type='radio';inp.name='choice';inp.value=String(j);inp.checked=state.choice===j;inputs.push(inp);add(opt,inp,el('span',choice));fields.append(opt);});
    } else {
      fields.classList.add('fields');
      s.fields.forEach((f,j)=>{const label=el('label',f.label),input=el('input');input.type='text';input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-describedby','number-tip');input.value=Array.isArray(state.values)?state.values[j]??'':'';inputs.push(input);add(label,input);fields.append(label);});
      const tip=el('p','Enter a number or a fraction such as 1/4.','sr');tip.id='number-tip';form.append(tip);
    }
    if(s.written){
      const wrap=el('div',undefined,'written'), lbl=el('label','Explain your reasoning'), note=el('p',s.written), box=el('textarea');
      lbl.htmlFor='written-answer';box.id='written-answer';box.rows=3;box.value=state.written||'';
      note.id='writing-prompt';box.setAttribute('aria-describedby',note.id);
      box.addEventListener('input',()=>{state.written=box.value;save();});
      add(wrap,lbl,note,box,el('small','Your explanation is saved in this browser. Compare it with the worked solution after checking your answer.'));form.append(wrap);
    }
    const verdict=el('div',undefined,'feedback');verdict.setAttribute('role','status');
    const showStatus=(str,bad=false)=>{verdict.textContent=str;verdict.classList.toggle('bad',bad);};
    const submit=button('Check answer','btn main');submit.type='submit';add(form,add(el('div',undefined,'actions'),submit),verdict);
    const hint=details('Hint',s.hint), explanation=details('Worked solution',s.solution);root.append(hint,explanation);
    explanation.open=!!state.revealed;explanation.addEventListener('toggle',()=>{state.revealed=explanation.open;save();});
    if(!basics && figure)root.append(explore(figure));
    if(s.extra){const extra=el('div',undefined,'extra');add(extra,el('h3','Try another example'));paragraphs(extra,s.extra.question);extra.append(details('Explain this example',s.extra.solution));root.append(extra);}
    if(id==='t1'&&i===5)root.append(sampling());
    if(['b1-1','b1-4','b1-6','t3-4','t1-7','t2-5','q1-6'].includes(activityId)){
      root.append(add(el('div'),link('Write the null and alternative hypotheses →','/foundations/hypotheses','related-lesson')));
    }
    if(s.related)root.append(link(s.related[1]+' →',s.related[0],'related-lesson'));
    const related=foundationsLinks[activityId];
    if(related)root.append(link('Foundations · '+related[1]+' →','/foundations/lessons#step-'+related[0],'related-lesson'));
    function draft(){if(s.choices)state.choice=inputs.findIndex(v=>v.checked);else state.values=inputs.map(v=>v.value);save();}
    form.addEventListener('input',()=>{draft();inputs.forEach(f=>f.removeAttribute('aria-invalid'));showStatus('');});
    form.addEventListener('submit',event=>{
      event.preventDefault();draft();
      if(s.choices){if(state.choice<0){showStatus('Choose an answer first.',true);inputs[0].focus();return;}
        if(state.choice!==s.answer){showStatus(s.feedback?.[state.choice] || 'Try again. The hint can help you check your reasoning.',true);return;}
      }else{
        let missing=false, good=0;
        inputs.forEach((input,j)=>{const want=s.fields[j],v=number(input.value);if(!Number.isFinite(v))missing=true;
          const ok=Number.isFinite(v)&&Math.abs(v-want.value)<=(want.tolerance??1e-6)+1e-12;
          input.setAttribute('aria-invalid',String(!ok));if(ok)good++;});
        if(good<inputs.length){showStatus(missing?'Enter a number in each field.':good+' of '+inputs.length+' correct. Recheck the highlighted '+(inputs.length-good===1?'field.':'fields.'),true);return;}
      }
      showStatus(s.written?'Answer check correct. Compare your reasoning with the worked solution.':'Correct. The worked solution explains why.');explanation.open=true;state.revealed=true;save();
    });
    const nav=el('nav',undefined,'step-nav');nav.setAttribute('aria-label','Move between exercises');
    if(i>0)nav.append(link('← Previous','#step-'+i,'btn'));
    nav.append(i<steps.length-1?link('Next '+unit.toLowerCase()+' →','#step-'+(i+2),'btn end'):link('Return to course home →','/','btn end'));root.append(nav);
    if(focus){if(!wide.matches)contents.open=false;heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'});}
  }
  const wide=matchMedia('(min-width:781px)');contents.open=wide.matches;
  wide.addEventListener('change',()=>{contents.open=wide.matches;});
  window.addEventListener('hashchange',()=>render(true));render(false);
})();
