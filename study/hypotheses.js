(() => {
  'use strict';
  const scenarios = [
    {label:'Bus route · Does it save more than 5 minutes?', parameter:'μ', variable:'population mean saving (minutes)', benchmark:5, nullSign:'≤', altSign:'>', tail:'right-tailed'},
    {label:'Clinic · Is the mean wait under 20 minutes?', parameter:'μ', variable:'population mean wait (minutes)', benchmark:20, nullSign:'≥', altSign:'<', tail:'left-tailed'},
    {label:'Wages · Does the mean wage effect differ from zero?', parameter:'τ', variable:'population mean wage effect (HKD per hour)', benchmark:0, nullSign:'=', altSign:'≠', tail:'two-sided'},
    {label:'Free exploration · Pair any two signs', parameter:'θ', variable:'population parameter', benchmark:5}
  ];
  const signs = {
    '=':[false,true,false], '≠':[true,false,true], '<':[true,false,false],
    '≤':[true,true,false], '>':[false,false,true], '≥':[false,true,true]
  };
  const complements = {'=':'≠','≠':'=','<':'≥','≤':'>','>':'≤','≥':'<'};
  function node(tag, text) {
    const n=document.createElement(tag);
    if(text!==undefined)n.textContent=text;
    return n;
  }
  function select(parent, caption, values, initial) {
    const label=node('label',caption), field=node('select');
    for(const [value,text] of values){const opt=node('option',text);opt.value=value;field.append(opt);}
    field.value=initial;
    label.append(field);parent.append(label);
    return field;
  }
  function svgNode(tag, attrs, text) {
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
    if(text!==undefined)el.textContent=text;
    return el;
  }
  function line(svg,x1,y1,x2,y2,stroke,width) {
    svg.append(svgNode('line',{x1,y1,x2,y2,stroke,'stroke-width':width}));
  }
  function text(svg,x,y,words,color='#344656',anchor='middle') {
    svg.append(svgNode('text',{x,y,'text-anchor':anchor,fill:color,'font-size':16},words));
  }
  const panel=document.getElementById('sign-explorer'), controls=node('div');
  controls.className='sign-controls';
  const scenario=select(controls,'Research question',scenarios.map((s,i)=>[String(i),s.label]),'0');
  const choices=Object.keys(signs).map(s=>[s,s]);
  const h0=select(controls,'H₀ sign',choices,'≤'),h1=select(controls,'H₁ sign',choices,'>');
  const caption=node('p'),chart=svgNode('svg',{class:'sign-chart',viewBox:'0 0 400 143',role:'img'});
  const key=node('p','A filled dot includes the benchmark. An open dot leaves it out. Coloured arrows continue in the direction shown.');
  const message=node('p');message.className='sign-message';message.setAttribute('role','status');
  panel.append(controls,caption,chart,key,message);
  function row(y,side,sign,color){
    const [left,centre,right]=signs[sign];
    text(chart,8,y+5,side,color,'start');
    line(chart,57,y,379,y,'#c3ccce',2);
    for(const [active,edge,offset] of [[left,59,7],[right,377,-7]]) {
      if(!active)continue;
      line(chart,edge,y,218,y,color,5);
      chart.append(svgNode('path',{d:'M'+(edge+offset)+' '+(y-5)+' L'+edge+' '+y+' L'+(edge+offset)+' '+(y+5),fill:'none',stroke:color,'stroke-width':3}));
    }
    chart.append(svgNode('circle',{cx:218,cy:y,r:6,fill:centre?color:'#f0f5f3',stroke:color,'stroke-width':2}));
  }
  function draw(){
    const s=scenarios[Number(scenario.value)], a=h0.value,b=h1.value,c=s.benchmark;
    const nullClaim='H₀: '+s.parameter+' '+a+' '+c, altClaim='H₁: '+s.parameter+' '+b+' '+c;
    caption.textContent=s.parameter+' = '+s.variable+'. '+nullClaim+'. '+altClaim+'.';
    chart.replaceChildren();text(chart,85,23,'Below '+c);text(chart,218,23,'Exactly '+c);text(chart,346,23,'Above '+c);
    row(60,'H₀',a,'#14686b');row(107,'H₁',b,'#924c2c');
    chart.setAttribute('aria-label',nullClaim+'. '+altClaim+'. '+(signs[a][1]?'The null includes ':'The null excludes ')+c+'. '+(signs[b][1]?'The alternative includes ':'The alternative excludes ')+c+'.');
    const regions=['values below '+c,'the benchmark '+c,'values above '+c];
    const gaps=[], overlaps=[];
    for(let i=0;i<regions.length;i++){
      if(!signs[a][i]&&!signs[b][i])gaps.push(regions[i]);
      if(signs[a][i]&&signs[b][i])overlaps.push(regions[i]);
    }
    if(gaps.length||overlaps.length){
      const diagnosis=[];
      if(gaps.length)diagnosis.push('Neither hypothesis covers '+gaps.join(' and ')+'.');
      if(overlaps.length)diagnosis.push('Both hypotheses include '+overlaps.join(' and ')+'.');
      message.textContent=diagnosis.join(' ')+' With this H₀, the complementary H₁ sign is '+complements[a]+'.';
    }else if(!s.altSign){
      message.textContent='These signs are complements. Every possible value belongs to exactly one row. '+(signs[a][1]?'H₀':'H₁')+' includes '+c+'.';
    }else if(a===s.nullSign&&b===s.altSign){
      message.textContent='This pair matches the research question. It gives a '+s.tail+' test, and '+c+' belongs to H₀.';
    }else{
      message.textContent='These signs are complements. For this research question, write the alternative as '+s.parameter+' '+s.altSign+' '+c+'. Its null is '+s.parameter+' '+s.nullSign+' '+c+'.';
    }
  }
  controls.addEventListener('change',draw);draw();
  const practice=document.getElementById('sign-practice'), verdict=document.getElementById('sign-verdict');
  const feedback=[
    'This alternative looks for an increase. A fall in electricity use means a negative change.',
    'Correct. A fall gives β < 0. The null includes zero and positive values.',
    'Where does exactly zero go? This pair leaves it out of both hypotheses. Include it in H₀.',
    'This two-sided alternative also allows an increase. The economist asked specifically about a fall.'
  ];
  practice.addEventListener('change',()=>{verdict.textContent='';});
  practice.addEventListener('submit',event=>{
    event.preventDefault();
    const chosen=practice.querySelector('input:checked');
    verdict.textContent=chosen?feedback[Number(chosen.value)]:'Choose a pair first.';
    verdict.classList.toggle('bad',chosen?.value!=='1');
    if(chosen?.value==='1')document.getElementById('sign-solution').open=true;
    if(!chosen)practice.querySelector('input').focus();
  });
})();
