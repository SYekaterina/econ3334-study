(() => {
  'use strict';

  const figures = window.courseFigures ||= {};
  const blue = '#215b72', teal = '#12665e', rust = '#994621', muted = '#465d6a', line = '#adbfbd';
  const meanMinutes = 48, sdMinutes = 12, z95 = 1.959963984540054;
  const format = (n, places = 2) => Number(n.toFixed(places)).toString();
  const percent = p => format(100 * p, 1) + '%';

  function register(key, title, factory) {
    factory.title = title;
    figures[key] = factory;
  }
  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function choice(panel, name, options, initial) {
    const label = element('label', name + ' ');
    const control = element('select');
    for (const [value, text] of options) {
      const option = element('option', text);
      option.value = value;
      control.append(option);
    }
    control.value = String(initial);
    label.append(control);
    panel.append(label);
    return control;
  }
  function sampleSize(panel) {
    return choice(panel, 'Commuters per sample', [[16, '16'], [64, '64']], 16);
  }
  function button(panel, title) {
    const control = element('button', title);
    control.type = 'button';
    control.className = 'btn';
    panel.append(control);
    return control;
  }

  function svgNode(tag, attrs, text) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function frame(instruction, height) {
    const root = element('div'), controls = element('div');
    controls.style.cssText = 'display:flex;align-items:center;gap:.5rem .8rem;flex-wrap:wrap;margin:.7rem 0;';
    const chart = svgNode('svg', {role: 'img', viewBox: '0 0 404 ' + height});
    chart.style.cssText = 'display:block;width:100%;height:auto;max-width:560px;margin:.5rem auto;font:14px Arial,sans-serif';
    const readout = element('p');
    readout.setAttribute('aria-live', 'polite');
    readout.setAttribute('aria-atomic', 'true');
    root.append(element('p', instruction), controls, chart, readout);
    return {root, controls, chart, readout};
  }
  function drawLine(chart, x1, y1, x2, y2, color = line, weight = 1, dash = '') {
    chart.append(svgNode('line', {x1,y1,x2,y2, stroke:color, 'stroke-width':weight, 'stroke-dasharray':dash}));
  }
  function label(chart, x, y, text, anchor = 'start', color = muted) {
    chart.append(svgNode('text', {x,y, 'text-anchor':anchor, fill:color}, text));
  }
  function scale(lo, hi) {
    return value => 30 + 344 * (value - lo) / (hi - lo);
  }
  function axis(chart, X, ticks, baseline, title) {
    drawLine(chart, 30, baseline, 374, baseline);
    for (const tick of ticks) {
      drawLine(chart, X(tick), baseline, X(tick), baseline + 4);
      label(chart, X(tick), baseline + 19, String(tick), 'middle');
    }
    label(chart, 202, baseline + 40, title, 'middle');
  }
  function normalDraw() {
    const radius = Math.sqrt(-2 * Math.log(1 - Math.random()));
    return radius * Math.cos(2 * Math.PI * Math.random());
  }
  // Normal CDF via the 5-term approximation (absolute error below 8e-8).
  function normalCDF(z) {
    const x = Math.abs(z), t = 1 / (1 + 0.2316419*x);
    const polynomial = t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
    const tail = Math.exp(-x*x/2) * polynomial / Math.sqrt(2*Math.PI);
    return z < 0 ? tail : 1-tail;
  }
  function pdf(x, mu, sigma) {
    return Math.exp(-0.5*((x-mu)/sigma)**2) / (sigma*Math.sqrt(2*Math.PI));
  }
  function curve(chart, X, baseline, multiplier, mu, sigma, lo, hi, color, {fill, dash} = {}) {
    const pts = [];
    for (let i=0; i<=160; i++) {
      const v=lo+(hi-lo)*i/160;
      pts.push([X(v),baseline-multiplier*pdf(v,mu,sigma)].join(','));
    }
    const d='M '+pts.join(' L ');
    if (fill) chart.append(svgNode('path',{d:d+' L '+X(hi)+','+baseline+' L '+X(lo)+','+baseline+' Z',fill}));
    else chart.append(svgNode('path',{d,fill:'none',stroke:color,'stroke-width':2.8,'stroke-dasharray':dash||''}));
  }

  register('b1-2', 'Draw fresh samples and count the intervals that cover 48', () => {
    const box = frame('Imagine independent commute times from a normal population with a known mean of 48 minutes and SD of 12. Draw new samples. Each row shows a sample mean and its two-sided 95% interval using the known SD.', 260);
    const size = sampleSize(box.controls);
    const again = button(box.controls, 'Draw 20 more'), many = button(box.controls, 'Draw 200 more');
    let hits = 0, total = 0, latest = [];
    function simulate(count) {
      const n = Number(size.value), se = sdMinutes / Math.sqrt(n), margin = z95*se;
      for (let i=0; i<count; i++) {
        let sum = 0;
        for (let j=0; j<n; j++) sum += meanMinutes + sdMinutes*normalDraw();
        const centre=sum/n, covers = Math.abs(centre-meanMinutes) <= margin;
        if(covers) hits++;
        total++;
        latest.push({centre, low:centre-margin, high:centre+margin, covers});
        if(latest.length>20)latest.shift();
      }
      const extent=Math.max(18, ...latest.map(row=>Math.max(meanMinutes-row.low,row.high-meanMinutes)));
      const half=6*Math.ceil(extent/6), X=scale(meanMinutes-half,meanMinutes+half);
      const chart=box.chart;chart.replaceChildren();
      label(chart,30,17,'Latest 20 intervals');
      label(chart,X(meanMinutes),37,'True mean = 48','middle',blue);
      drawLine(chart,X(meanMinutes),42,X(meanMinutes),212,blue,1.8);
      latest.forEach((row,i)=>{
        const y=47+i*8.25, color=row.covers?teal:rust;
        drawLine(chart,X(row.low),y,X(row.high),y,color,2,row.covers?'':'4 2');
        chart.append(svgNode('circle',{cx:X(row.centre),cy:y,r:2.4,fill:color}));
      });
      axis(chart,X,[meanMinutes-half,meanMinutes-half/2,meanMinutes,meanMinutes+half/2,meanMinutes+half],215,'Mean commute time (minutes)');
      const result=hits+' of '+total+' intervals cover 48 ('+percent(hits/total)+'). '+(total-hits)+' miss ('+percent((total-hits)/total)+').';
      chart.setAttribute('aria-label','A vertical line marks 48. Solid intervals cross it; dashed intervals miss it. '+result);
      box.readout.textContent=result+' Every interval in this run is '+format(2*margin)+' minutes wide. The long-run coverage is 95%; each finite run can differ.';
    }
    size.addEventListener('change',()=>{hits=0;total=0;latest=[];simulate(20);});
    again.addEventListener('click',()=>simulate(20));
    many.addEventListener('click',()=>simulate(200));
    box.root.append(element('p','Changing the sample size starts a new run. Compare the interval widths at 16 and 64 commuters.'));
    simulate(20);
    return box.root;
  });

  register('b1-3', 'Compare the spread of one commute and a sample mean', () => {
    const box=frame('A single commute and a sample mean both have a population mean of 48 minutes. Change how many independent commuters go into each sample mean. Follow both curves on the same minutes and density scales.',230);
    const size=sampleSize(box.controls);
    function draw() {
      const n=Number(size.value), se=sdMinutes/Math.sqrt(n), X=scale(12,84), base=180, k=460;
      const chart=box.chart;chart.replaceChildren();
      label(chart,30,19,'Density (per minute)');
      drawLine(chart,X(meanMinutes),35,X(meanMinutes),base,line,1,'3 3');
      curve(chart,X,base,k,meanMinutes,sdMinutes,12,84,rust,{dash:'5 3'});
      curve(chart,X,base,k,meanMinutes,se,12,84,teal);
      drawLine(chart,32,45,55,45,rust,2.6,'5 3');label(chart,62,50,'Individual commute');
      drawLine(chart,32,68,55,68,teal,2.6);label(chart,62,73,'Sample mean');
      axis(chart,X,[12,24,36,48,60,72,84],base,'Commute time (minutes)');
      const result='Individual commute SD = 12 minutes. Sample mean SE = 12/√'+n+' = '+format(se)+' minutes.';
      chart.setAttribute('aria-label','Two bell curves centred at 48 minutes. '+result);
      box.readout.textContent=result+' The dashed curve describes differences across people. The solid curve describes differences across sample means.';
    }
    size.addEventListener('change',draw);draw();
    return box.root;
  });

  register('b1-6','Tighten the cutoff and see which error becomes more likely', () => {
    const box=frame('A transit trial tests zero minutes saved against a positive saving. Both graphs show possible estimates with known SE 2 minutes. The upper graph assumes the null is true. The lower graph assumes a particular saving is real.',306);
    const level=choice(box.controls,'Significance level',[[.10,'10%'],[.05,'5%'],[.01,'1%']],.05);
    const effect=choice(box.controls,'True saving under the alternative',[[2,'2 minutes'],[4,'4 minutes'],[6,'6 minutes']],4);
    const criticalZ=new Map([[.10,1.2815515655446004],[.05,1.6448536269514722],[.01,2.3263478740408408]]);
    function draw(){
      const alpha=Number(level.value), mu=Number(effect.value), se=2, cutoff=criticalZ.get(alpha)*se;
      const beta=normalCDF((cutoff-mu)/se), power=1-beta;
      const lo=-7,hi=13,X=scale(lo,hi),chart=box.chart,upper=113,lower=229;
      chart.replaceChildren();
      label(chart,30,17,'Null true: saving = 0 minutes', 'start', blue);
      label(chart,30,137,'Alternative true: saving = '+mu+' minutes','start',blue);
      curve(chart,X,upper,370,0,se,cutoff,hi,rust,{fill:'#efc5b2'});
      curve(chart,X,upper,370,0,se,lo,hi,blue);
      drawLine(chart,30,upper,374,upper);
      curve(chart,X,lower,370,mu,se,lo,cutoff,rust,{fill:'#efc5b2'});
      curve(chart,X,lower,370,mu,se,cutoff,hi,teal,{fill:'#aed7d0'});
      curve(chart,X,lower,370,mu,se,lo,hi,blue);
      for (const [top,bottom] of [[32,upper],[150,lower]]){
        drawLine(chart,X(cutoff),top,X(cutoff),bottom,'#3d4857',1.5,'4 3');
      }
      label(chart,374,38,'False alarm: '+percent(alpha),'end',rust);
      axis(chart,X,[-4,0,4,8,12],lower,'Estimated minutes saved');
      label(chart,30,298,'Miss: '+percent(beta),'start',rust);label(chart,374,298,'Detection: '+percent(power),'end',teal);
      const result='Reject when the estimate exceeds '+format(cutoff)+' minutes. With zero true saving, a false rejection occurs '+percent(alpha)+' of the time (Type I error). With a real saving of '+mu+' minutes, '+percent(beta)+' of trials miss it (Type II error) and '+percent(power)+' detect it (power).';
      chart.setAttribute('aria-label',result);box.readout.textContent=result;
    }
    level.addEventListener('change',draw);effect.addEventListener('change',draw);draw();
    return box.root;
  });
})();
