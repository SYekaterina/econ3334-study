(() => {
  'use strict';

  const estimate = 6;
  const se = 2;
  const quantiles = {
    90: {one: 1.2815515655446004, two: 1.6448536269514722},
    95: {one: 1.6448536269514722, two: 1.959963984540054},
    99: {one: 2.3263478740408408, two: 2.5758293035489004}
  };
  const ink = '#263445', green = '#176a67', orange = '#9a4124', grey = '#92a5ad';
  const styleControl = 'display:grid;gap:4px;font-size:.91rem;min-width:0;';
  function number(value, digits = 2) {
    return String(Number(value.toFixed(digits))).replace('-', '−');
  }
  function node(tag, text) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function selector(caption, choices, value) {
    const label = node('label', caption);
    label.style.cssText = styleControl;
    const input = node('select');
    input.style.cssText = 'width:100%;font:inherit;';
    for (const [key, text] of choices) {
      const option = node('option', text);
      option.value = key;
      input.append(option);
    }
    input.value = value;
    label.append(input);
    return {label, input};
  }
  function shape(parent, tag, attrs, words) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    if (words !== undefined) el.textContent = words;
    parent.append(el);
    return el;
  }
  function line(svg, x1, y1, x2, y2, stroke, width = 1, dash = '') {
    return shape(svg, 'line', {x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash});
  }
  function text(svg, x, y, words, fill=ink) {
    return shape(svg,'text',{x,y,fill,'text-anchor':'middle','font-size':14},words);
  }
  function figure(height) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('role','img');
    svg.setAttribute('viewBox','0 0 374 '+height);
    svg.style.cssText = 'width:100%;height:auto;max-width:500px;display:block;margin:.2rem auto;font-family:Arial,sans-serif;';
    return svg;
  }
  function heading(words) {
    const el = node('h3', words);
    el.style.cssText = 'font:700 1rem/1.4 Arial,sans-serif;margin:1rem 0 .2rem;';
    return el;
  }

  function drawInterval(svg, lower, upper, benchmark, description) {
    svg.replaceChildren();
    svg.setAttribute('aria-label',description);
    const x = minutes => 31 + minutes*26;
    const y = 39;
    line(svg,x(0)-6,y,x(12)+6,y,grey,1.3);
    for (let minutes=0; minutes<=12; minutes+=2) {
      line(svg,x(minutes),54,x(minutes),61,grey);
      text(svg,x(minutes),79,String(minutes));
    }
    const left = Number.isFinite(lower) ? x(lower) : x(0)-7;
    const right = Number.isFinite(upper) ? x(upper) : x(12)+7;
    line(svg,left,y,right,y,green,6);
    if (Number.isFinite(lower)) {
      line(svg,left,29,left,49,green,2);
      text(svg,left,18,number(lower),green);
    } else {
      shape(svg,'path',{d:'M'+(left+6)+' 31 L'+(left-2)+' 39 L'+(left+6)+' 47',fill:'none',stroke:green,'stroke-width':3});
    }
    if (Number.isFinite(upper)) {
      line(svg,right,29,right,49,green,2);
      text(svg,right,18,number(upper),green);
    } else {
      shape(svg,'path',{d:'M'+(right-6)+' 31 L'+(right+2)+' 39 L'+(right-6)+' 47',fill:'none',stroke:green,'stroke-width':3});
    }
    const b = x(benchmark);
    line(svg,b,25,b,52,orange,2,'3 3');
    shape(svg,'path',{d:'M'+b+' 46 l5 5 -5 5 -5 -5 Z',fill:orange});
    shape(svg,'circle',{cx:x(estimate),cy:y,r:5,fill:ink,stroke:'white','stroke-width':1});
  }

  function drawTails(svg, mode, critical, z, description) {
    svg.replaceChildren();
    svg.setAttribute('aria-label', description);
    const min = -3.7, max = 3.7, left = 18, right = 356, baseline = 72;
    const x = v => left + (v-min)/(max-min)*(right-left);
    const y = v => baseline - 53*Math.exp(-v*v/2);
    function curve(start,end) {
      const samples = 96;
      const points = [];
      for (let j=0;j<=samples;j++) {
        const value = start + (end-start)*j/samples;
        points.push(x(value).toFixed(2)+' '+y(value).toFixed(2));
      }
      return 'M'+points.join(' L');
    }
    function shade(start,end) {
      const path = curve(start,end)+' L'+x(end)+' '+baseline+' L'+x(start)+' '+baseline+' Z';
      shape(svg,'path',{d:path,fill:'#eab79a'});
    }
    if (mode !== 'lower') shade(min,-critical);
    if (mode !== 'upper') shade(critical,max);
    shape(svg,'path',{d:curve(min,max),fill:'none',stroke:green,'stroke-width':2});
    line(svg,left,baseline,right,baseline,grey);
    for(let t=-3;t<=3;t++){
      line(svg,x(t),baseline,x(t),baseline+4,grey);
      text(svg,x(t),baseline+20,number(t));
    }
    for (const cut of mode==='two'?[-critical,critical]:[mode==='lower'?critical:-critical]){
      line(svg,x(cut),y(cut)-3,x(cut),baseline,orange,1.6);
    }
    line(svg,x(z),14,x(z),baseline,ink,1.7,'4 3');
    shape(svg,'circle',{cx:x(z),cy:14,r:4,fill:ink});
  }

  function intervalLab() {
    const box = node('div');
    box.append(node('p','A route trial estimates a mean saving of 6 minutes. Its standard error is 2 minutes. Use a normal model with known standard error. What can you conclude about the true mean saving?'));
    const controls = node('div');
    controls.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:9px 16px;align-items:end;';
    const type = selector('Question chosen before the trial',[
      ['two','Different? · Two-sided interval'],
      ['lower','Greater? · Lower bound'],
      ['upper','Less? · Upper bound']
    ],'two');
    const level = selector('Confidence level',[['90','90%'],['95','95%'],['99','99%']],'95');
    const benchmarkLabel = node('label');
    benchmarkLabel.style.cssText = styleControl+'width:100%;margin:.6rem 0;';
    const benchmarkText = node('span');
    const slider = node('input');
    slider.type='range';slider.min='0';slider.max='12';slider.step='0.5';slider.value='2.5';
    slider.setAttribute('aria-label','Benchmark mean saving in minutes');
    slider.style.cssText='width:100%;margin:0;';
    benchmarkLabel.append(benchmarkText,slider);
    controls.append(type.label,level.label);
    const chart = figure(85), tails = figure(97);
    const formula=node('p'), finding=node('p'), allocation=node('p'), test=node('p');
    formula.style.fontVariantNumeric='tabular-nums';
    finding.setAttribute('aria-live','polite');
    const tailPanel = node('details');
    const tailSummary = node('summary','See where the tail probability goes');
    tailPanel.append(tailSummary,allocation,tails,test);
    const legend=node('p','Dot = estimate (6 min). Diamond = benchmark. The green segment marks the confidence set.');
    legend.style.cssText='font-size:.88rem;color:#44565e;';
    box.append(controls,benchmarkLabel,heading('Mean saving, in minutes'),chart,legend,formula,finding,tailPanel,
      node('p','In a real study, choose the direction before looking at the estimate. Switching directions after seeing the sign changes how often the procedure gives a false positive.'));
    function render(){
      const mode=type.input.value, confidence=Number(level.input.value);
      const alpha=100-confidence, benchmark=Number(slider.value), b=number(benchmark);
      const critical=quantiles[confidence][mode==='two'?'two':'one'];
      const low=mode==='upper'?-Infinity:estimate-critical*se;
      const high=mode==='lower'?Infinity:estimate+critical*se;
      const z=(estimate-benchmark)/se;
      const outside=benchmark<low||benchmark>high;
      const label=mode==='two'?'two-sided interval':mode==='lower'?'lower confidence bound':'upper confidence bound';
      const interval=mode==='two'?'['+number(low)+', '+number(high)+']':mode==='lower'?'['+number(low)+', +∞)':'(−∞, '+number(high)+']';
      const calc=mode==='two'?'6 ± ':mode==='lower'?'6 − ':'6 + ';
      const endpoint=mode==='two'?interval:mode==='lower'?number(low):number(high);
      const direction=mode==='lower'?' The confidence set '+interval+' extends to the right.':mode==='upper'?' The confidence set '+interval+' extends to the left.':'';
      const question=mode==='two'?'different from':mode==='lower'?'greater than':'less than';
      benchmarkText.textContent='Benchmark mean saving: '+b+' minutes';
      slider.setAttribute('aria-valuetext',b+' minutes');
      formula.textContent=confidence+'% '+label+': '+calc+number(critical,3)+' × 2 ≈ '+endpoint+' minutes.'+direction;
      const explanation=outside?'The benchmark is outside. At the '+alpha+'% level, the data support a true mean saving '+question+' '+b+' minutes.':'The benchmark is inside. At the '+alpha+'% level, the data give insufficient evidence that the true mean saving is '+question+' '+b+' minutes.';
      finding.textContent=explanation;
      drawInterval(chart,low,high,benchmark,'The dark dot marks the estimate, 6 minutes. The diamond marks the benchmark, '+b+' minutes. Confidence set '+interval+' minutes.');
      const sides=mode==='two'?number(alpha/2)+'% in each tail':alpha+'% in the '+(mode==='lower'?'right':'left')+' tail';
      allocation.textContent='At the benchmark, the test statistic follows the standard normal curve below. The shaded rejection region has '+sides+'. The dashed line marks the observed z.';
      const reject=mode==='two'?'|z| > '+number(critical,3):mode==='lower'?'z > '+number(critical,3):'z < −'+number(critical,3);
      const nullSign=mode==='two'?'=':mode==='lower'?'≤':'≥';
      test.textContent='H₀: mean saving '+nullSign+' '+b+' minutes. Observed z = (6 − '+b+') / 2 = '+number(z)+'. Reject when '+reject+'. '+(outside?'Reject':'Fail to reject')+' the null at '+alpha+'%.';
      drawTails(tails,mode,critical,z,'Standardised test statistic z. Rejection region: '+sides+'. Observed z equals '+number(z)+'.');
    }
    type.input.addEventListener('change',render);
    level.input.addEventListener('change',render);
    slider.addEventListener('input',render);
    render();
    return box;
  }

  intervalLab.title = 'Compare a two-sided interval with a one-sided bound';
  (window.courseFigures ||= {})['b1-1'] = intervalLab;
})();
