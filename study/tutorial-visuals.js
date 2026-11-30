// Small, client-side figures for the probability and OLS exercises.
(() => {
  'use strict';
  const registry = window.courseFigures ||= {};
  const ns = 'http://www.w3.org/2000/svg';
  const ink = '#26334b', teal = '#116b65', plum = '#774871', ochre = '#a45219', grid = '#cad5d8';

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function shape(parent, name, props, text) {
    const node = document.createElementNS(ns, name);
    Object.entries(props).forEach(([key, value]) => node.setAttribute(key, value));
    if (text !== undefined) node.textContent = text;
    parent.append(node);
    return node;
  }
  function word(svg, x, y, text, anchor = 'middle', fill = ink, size = 13) {
    return shape(svg, 'text', {x, y, fill, 'font-size':size, 'text-anchor':anchor}, text);
  }
  function line(svg, x1, y1, x2, y2, color = grid, width = 1, dashed = false) {
    const props = {x1, y1, x2, y2, stroke:color, 'stroke-width':width};
    if (dashed) props['stroke-dasharray'] = '5 4';
    return shape(svg, 'line', props);
  }
  function dot(svg, x, y, r = 5, color = ink) {
    return shape(svg, 'circle', {cx:x, cy:y, r, fill:color, stroke:'white', 'stroke-width':1.3});
  }
  const short = x => String(Number(x.toFixed(3))).replace('-', '−');
  function register(id, title, render) {
    render.title = title;
    registry[id] = render;
  }
  function figure(instruction, height = 218) {
    const box = element('div'), intro = element('p', instruction), controls = element('div');
    controls.style.cssText = 'display:flex;gap:.55rem 1rem;align-items:center;flex-wrap:wrap;margin:.6rem 0';
    const chart = document.createElementNS(ns, 'svg');
    chart.setAttribute('viewBox', '0 0 425 '+height);
    chart.setAttribute('role','img');
    chart.style.cssText = 'display:block;width:100%;max-width:580px;height:auto;margin:.4rem 0;font:14px Arial,sans-serif;overflow:visible';
    const readout = element('p');
    readout.style.cssText = 'margin:.55rem 0 0;font-variant-numeric:tabular-nums';
    box.append(intro, controls, chart, readout);
    function select(label, options, initial) {
      const wrap = element('label', label+' '), control = element('select');
      control.style.cssText = 'font:inherit;color:inherit;max-width:100%;margin:.1rem;padding:.25rem .35rem';
      for (const [value,text] of options) {
        const choice = element('option',text);
        choice.value = value;
        control.append(choice);
      }
      control.value = initial;
      wrap.append(control);
      controls.append(wrap);
      return control;
    }
    function slider(label, min, max, step, initial, unit) {
      const wrap = element('label'), control = element('input'), val = element('span');
      wrap.style.cssText = 'display:grid;grid-template-columns:auto auto;align-items:center;column-gap:.4rem;max-width:100%;min-width:min(210px,100%);';
      control.type = 'range';
      Object.assign(control,{min,max,step,value:initial});
      control.setAttribute('aria-label',label);
      control.style.cssText='grid-column:1 / -1;width:100%;margin:.2rem 0;accent-color:'+teal;
      val.style.cssText='text-align:right;font-variant-numeric:tabular-nums';
      const update = () => {val.textContent=short(Number(control.value))+(unit?' '+unit:'');control.setAttribute('aria-valuetext',val.textContent);};
      control.addEventListener('input',update);update();
      wrap.append(element('span',label),val,control);
      controls.append(wrap);
      return {control,refresh:update};
    }
    function button(name, action) {
      const b = element('button',name);
      b.type = 'button';b.className='btn';b.addEventListener('click',action);controls.append(b);
      return b;
    }
    function describe(summary) {
      readout.textContent=summary;
      chart.setAttribute('aria-label',summary);
    }
    return {box,chart,select,slider,button,describe};
  }
  // Room above and below the axes is reserved for unit labels.
  function axes(svg, {xmin,xmax,ymin,ymax,xticks,yticks,xlabel,ylabel}) {
    const x = v => 40 + (v-xmin)/(xmax-xmin)*365;
    const y = v => 169 - (v-ymin)/(ymax-ymin)*138;
    word(svg,7,16,ylabel,'start',ink,13);
    for(const tick of yticks){line(svg,40,y(tick),405,y(tick));word(svg,33,y(tick)+4,short(tick),'end',ink,12);}
    for(const tick of xticks){line(svg,x(tick),169,x(tick),173,ink);word(svg,x(tick),188,short(tick),'middle',ink,12);}
    line(svg,40,169,405,169,ink);word(svg,222,209,xlabel);
    return {x,y};
  }

  register('t1-2','Explore the probability table', () => {
    const f=figure('Choose which employees count in the denominator. Compare the same two-contract cell before and after conditioning.',215);
    const control=f.select('Show shares among',[['all','All employees'],['0','Untrained employees'],['1','Trained employees']],'all');
    const counts=[[20,25,5],[10,20,20]], names=['Untrained','Trained'];
    function draw(){
      const all=control.value==='all', selected=Number(control.value);
      f.chart.replaceChildren();
      word(f.chart,292,20,'Contracts closed last month');
      [0,1,2].forEach((n,i)=>word(f.chart,151+96*i,43,n+''));
      for(let r=0;r<2;r++){
        word(f.chart,5,81+r*55,names[r],'start');
        for(let c=0;c<3;c++){
          const active=all||r===selected, pct=counts[r][c]*(all?1:2);
          const base=active?Math.round(252-pct*2.4):236;
          shape(f.chart,'rect',{x:106+c*96,y:55+r*55,width:90,height:47,rx:4,
            fill:active?'rgb('+base+','+(base+Math.round((255-base)*.53))+','+(base+Math.round((255-base)*.49))+')':'#f3f3f3',
            stroke:active?'#7ca8a2':'#dddddd'});
          word(f.chart,151+96*c,84+r*55,active?pct+'%':'—','middle',active?ink:'#718180',16);
        }
      }
      const totals=counts[0].map((a,i)=>all?a+counts[1][i]:counts[selected][i]*2);
      line(f.chart,5,168,392,168);word(f.chart,5,190,'Column total','start');
      totals.forEach((n,i)=>word(f.chart,151+96*i,190,n+'%','middle',teal,15));
      const mean=(totals[1]+2*totals[2])/100;
      const description=all
        ? 'Of all 100 employees, 25 closed two contracts. The mean across all employees was '+short(mean)+' contracts per employee.'
        : 'Among 50 '+names[selected].toLowerCase()+' employees, '+counts[selected][2]+' closed two contracts ('+totals[2]+'%). The group mean was '+short(mean)+' contracts per employee.';
      f.describe(description);
    }
    control.addEventListener('change',draw);draw();return f.box;
  });

  register('t1-5','Explore a nonlinear dependence',()=>{
    const f=figure('Select a value of X. Watch the distribution of Y collapse to a single value, even though the overall correlation is zero.',180);
    const selected=f.select('Condition on',[['all','All X values'],['-1','X = −1'],['0','X = 0'],['1','X = 1']],'all');
    function draw(){
      f.chart.replaceChildren();const all=selected.value==='all',x=Number(selected.value),probs=all?[.5,.5]:x===0?[1,0]:[0,1];
      word(f.chart,9,19,'Share of observations','start');
      probs.forEach((p,i)=>{
        const start=65,row=48+i*52;
        word(f.chart,52,row+12,'Y = '+i,'end');shape(f.chart,'rect',{x:start,y:row-4,width:278,height:24,rx:4,fill:'#e3edeb'});
        if(p)shape(f.chart,'rect',{x:start,y:row-4,width:p*278,height:24,rx:4,fill:teal});
        word(f.chart,355,row+13,(p*100)+'%','start');
      });
      f.describe(all?'Across all X values, Y equals 0 half the time and 1 half the time. The contributions to E(XY) at −1 and 1 cancel.':'When X equals '+short(x)+', Y = X² equals '+x*x+' with probability one. Knowing X changes what you know about Y.');
    }
    selected.addEventListener('change',draw);draw();return f.box;
  });

  register('t1-7','Explore sample size and interval width',()=>{
    const f=figure('Hold the sample mean at HK$24,500 and the individual salary SD at HK$4,200. Change the number of graduates and compare the interval with HK$25,000.',174);
    const control=f.select('Graduates sampled',[50,100,200,400,800].map(n=>[String(n),String(n)]),'200');
    const money=n=>Math.round(n).toLocaleString('en-HK');
    function draw(){
      f.chart.replaceChildren();const n=Number(control.value),se=4200/Math.sqrt(n),lo=24500-1.96*se,hi=24500+1.96*se,x=v=>36+(v-23200)/2600*354;
      word(f.chart,9,18,'Starting salary · HK$ per month','start');
      line(f.chart,x(25000),39,x(25000),121,ochre,2,true);word(f.chart,x(25000),34,'HK$25,000','middle',ochre);
      line(f.chart,x(lo),78,x(hi),78,teal,4);line(f.chart,x(lo),70,x(lo),86,teal,2);line(f.chart,x(hi),70,x(hi),86,teal,2);dot(f.chart,x(24500),78,6,teal);
      word(f.chart,x(lo),103,money(lo),'middle',teal,12);word(f.chart,x(hi),103,money(hi),'middle',teal,12);
      line(f.chart,x(23200),125,x(25800),125,ink);
      [23500,24000,24500,25000,25500].forEach(v=>{line(f.chart,x(v),125,x(v),129,ink);word(f.chart,x(v),148,(v/1000)+'k');});
      f.describe('With '+n+' graduates, SE ≈ HK$'+money(se)+'. The approximate 95% interval is [HK$'+money(lo)+', HK$'+money(hi)+']. HK$25,000 falls '+(hi>=25000?'inside':'outside')+' this interval.');
    }
    control.addEventListener('change',draw);draw();return f.box;
  });

  register('t2-2','Explore fitted lines and residuals',()=>{
    const f=figure('Move the slope and intercept, or load one of the two proposed lines. Each dashed segment is an observed pounce count minus its fitted value.');
    const slope=f.slider('Slope',0,3.5,.25,2,'pounces/min');
    const intercept=f.slider('Intercept',0,2,.25,1,'pounces');
    function preset(m,b){slope.control.value=m;intercept.control.value=b;slope.refresh();intercept.refresh();draw();}
    f.button('Line A',()=>preset(2,1));f.button('Line B',()=>preset(2,0));f.button('OLS line',()=>preset(2.5,0));
    function draw(){
      f.chart.replaceChildren();const m=Number(slope.control.value),b=Number(intercept.control.value),scores=[3,4,8],fit=x=>b+m*x;
      const {x,y}=axes(f.chart,{xmin:.85,xmax:3.15,ymin:0,ymax:14,xticks:[1,2,3],yticks:[0,3,6,9,12],xlabel:'Minutes of play',ylabel:'Number of pounces'});
      line(f.chart,x(.9),y(fit(.9)),x(3.1),y(fit(3.1)),teal,3);
      const residuals=scores.map((val,i)=>val-fit(i+1));
      scores.forEach((v,i)=>{line(f.chart,x(i+1),y(v),x(i+1),y(fit(i+1)),ochre,3,true);dot(f.chart,x(i+1),y(v));});
      const rss=residuals.reduce((sum,v)=>sum+v*v,0);
      f.describe('Fitted pounces = '+short(b)+' + '+short(m)+' × minutes. Residuals at 1, 2 and 3 minutes are '+residuals.map(short).join(', ')+'. RSS = '+short(rss)+' squared pounces.');
    }
    slope.control.addEventListener('input',draw);intercept.control.addEventListener('input',draw);draw();return f.box;
  });

  register('t2-4','Explore pooled and within-group slopes',()=>{
    const f=figure('Keep all six students on the graph. Compare one fitted line with separate lines for the two preparation groups.');
    const control=f.select('Fit',[['pooled','One pooled line'],['within','A line for each group']],'pooled');
    const values=[[1,51],[2,53],[3,55],[3,75],[4,77],[5,79]];
    function draw(){
      f.chart.replaceChildren();const together=control.value==='pooled';
      const {x,y}=axes(f.chart,{xmin:.75,xmax:5.25,ymin:42,ymax:88,xticks:[1,2,3,4,5],yticks:[45,55,65,75,85],xlabel:'Coffee (cups)',ylabel:'Exam score (points)'});
      if(together)line(f.chart,x(1),y(49),x(5),y(81),ink,2.8);
      else {line(f.chart,x(1),y(51),x(3),y(55),teal,3);line(f.chart,x(3),y(75),x(5),y(79),plum,3);}
      values.forEach(([xx,yy],i)=>{if(i<3)dot(f.chart,x(xx),y(yy),5.5,teal);else shape(f.chart,'rect',{x:x(xx)-5,y:y(yy)-5,width:10,height:10,fill:plum,stroke:'white','stroke-width':1.3});});
      f.describe((together?'Pooled slope = 8 points per cup.':'Within either preparation group the slope is 2 points per cup.')+' Circles show lower preparation and squares higher preparation. At three cups the two groups are 20 points apart.');
    }
    control.addEventListener('change',draw);draw();return f.box;
  });

  register('t2-6','Explore the reference cat',()=>{
    const f=figure('Choose a reference cat. The bars show fitted daily playtime. The labels on the right show each difference from the selected cat.',200);
    const cats=['Mochi','Nori','Miso'],mins=[40,55,70];
    const control=f.select('Reference',cats.map((c,i)=>[String(i),c]),'0');
    function draw(){
      f.chart.replaceChildren();const base=Number(control.value),X=v=>68+v*3.65;
      word(f.chart,6,19,'Fitted minutes per day','start');word(f.chart,410,19,'Difference','end');
      cats.forEach((cat,i)=>{const yy=43+49*i,gap=mins[i]-mins[base];
        word(f.chart,3,yy+16,cat,'start');shape(f.chart,'rect',{x:68,y:yy,width:mins[i]*3.65,height:23,rx:3,fill:i===base?ink:teal});
        word(f.chart,X(mins[i])-7,yy+16,String(mins[i]),'end','white',13);word(f.chart,410,yy+16,i===base?'reference':(gap>0?'+':'')+short(gap)+' min','end',i===base?ink:teal);
      });
      f.describe('With '+cats[base]+' as reference, the intercept is '+mins[base]+' minutes. '+cats.flatMap((n,i)=>i===base?[]:[n+'’s coefficient is '+short(mins[i]-mins[base])]).join(' and ')+'. The three fitted playtimes stay at 40, 55 and 70 minutes.');
    }
    control.addEventListener('change',draw);draw();return f.box;
  });

  register('t2-8','Explore an interaction between toy and playtime',()=>{
    const f=figure('Compare both toys at the same playtime. Move the marker to see when their predicted scores are closest.');
    const time=f.slider('Playtime',0,10,1,5,'min');
    function draw(){
      f.chart.replaceChildren();const t=Number(time.control.value),ball=18+.8*t,wand=24+1.2*t;
      const {x,y}=axes(f.chart,{xmin:-.25,xmax:10.25,ymin:16,ymax:38,xticks:[0,2,4,6,8,10],yticks:[18,24,30,36],xlabel:'Minutes of play',ylabel:'Fitted activity score'});
      line(f.chart,x(0),y(18),x(10),y(26),teal,3);line(f.chart,x(0),y(24),x(10),y(36),plum,3,true);
      line(f.chart,x(t),y(ball),x(t),y(wand),ochre,2.5);
      dot(f.chart,x(t),y(ball),5.5,teal);dot(f.chart,x(t),y(wand),5.5,plum);
      f.describe('At '+t+' min the ball (solid) predicts '+short(ball)+' points and the wand (dashed) predicts '+short(wand)+'. The vertical gap is '+short(wand-ball)+' points. Each additional minute widens it by 0.4 points.');
    }
    time.control.addEventListener('input',draw);draw();return f.box;
  });
  register('Which cat moved the feeder?', 'Explore 200 feeder visits', () => {
    const f=figure('Each dot represents one visit in a group of 200 with the stated proportions. Filter the visits and watch the denominator change.',230);
    const control=f.select('Count',[['all','Every visit'],['moved','Visits when the bowl moves']],'all');
    const cats=[{name:'Mochi',total:100,moved:10,color:teal},{name:'Nori',total:60,moved:30,color:plum},{name:'Miso',total:40,moved:40,color:ochre}];
    function draw(){
      f.chart.replaceChildren();const filtered=control.value==='moved',denominator=filtered?80:200;
      word(f.chart,98,18,filtered?'Filled dots: bowl moved':'Filled dots: all visits','start');
      let rowStart=36;
      cats.forEach(cat=>{
        const count=filtered?cat.moved:cat.total;
        word(f.chart,4,rowStart+5,cat.name,'start',ink,14);
        word(f.chart,4,rowStart+20,count+' / '+denominator,'start',cat.color,12);
        for(let i=0;i<cat.total;i++){
          const active=i<count;
          shape(f.chart,'circle',{cx:100+(i%20)*15.7,cy:rowStart+Math.floor(i/20)*14,r:5.3,
            fill:active?cat.color:'white',stroke:active?cat.color:'#c4cecf','stroke-width':1});
        }
        rowStart+=cat.total/20*14+10;
      });
      f.describe(filtered?'The bowl moves on 80 of 200 visits. Nori accounts for 30 of those 80 (37.5%). The remaining filled dots are 10 visits by Mochi and 40 by Miso.':'Of 200 visits, 100 are by Mochi, 60 by Nori and 40 by Miso. Before you hear the bowl, Nori’s share is 60/200 = 30%.');
    }
    control.addEventListener('change',draw);draw();return f.box;
  });

  register('Does a large residual always mean high leverage?', 'Explore leverage and residuals', () => {
    const f=figure('Compare two sessions in an illustrative sample matching the question. Larger circles mark repeated observations at the same coordinates.');
    const control=f.select('Inspect',[['miso','Miso at 10 minutes'],['nori','Nori at 25 minutes']],'miso');
    // Residuals sum to zero at each distinct x, so 3 + x is the exact OLS line.
    const points=[];
    for(let t=8;t<=12;t++){
      const residuals=t===10?[-1,-1,-1,-1,-1,-1,6]:[-2,-1,-1,0,0,1,1,2];
      for(const e of residuals)points.push([t,3+t+e]);
    }
    points.push([25,28]);
    const xMean=points.reduce((acc,p)=>acc+p[0],0)/points.length;
    const sxx=points.reduce((acc,p)=>acc+(p[0]-xMean)**2,0);
    function draw(){
      f.chart.replaceChildren();
      const {x,y}=axes(f.chart,{xmin:7,xmax:26.5,ymin:6,ymax:31,xticks:[8,12,16,20,25],yticks:[8,12,16,20,24,28],xlabel:'Playtime (minutes)',ylabel:'Pounces'});
      const [t,observed]=control.value==='miso'?[10,19]:[25,28];
      const chosen=control.value==='miso'?'Miso':'Nori', fitted=3+t;
      line(f.chart,x(7),y(10),x(26),y(29),teal,2.3);
      line(f.chart,x(xMean),30,x(xMean),169,'#687578',1.5,true);
      word(f.chart,x(xMean)-3,30,'Mean x','end',ink,12);
      const groups=new Map();
      for(const [tx,ty] of points){const key=tx+','+ty;groups.set(key,(groups.get(key)||0)+1);}
      for(const [coords,count] of groups){const [tx,ty]=coords.split(',').map(Number);dot(f.chart,x(tx),y(ty),3.3*Math.sqrt(count),ink);}
      line(f.chart,x(t),y(observed),x(t),y(fitted),ochre,3,true);
      shape(f.chart,'circle',{cx:x(t),cy:y(observed),r:7,stroke:ochre,'stroke-width':2.5,fill:'none'});
      word(f.chart,x(t)+(t===25?-9:8),y(observed)-9,chosen,t===25?'end':'start',ochre,13);
      const leverage=1/points.length+(t-xMean)**2/sxx;
      const residual=observed-fitted;
      f.describe(chosen+' played for '+t+' minutes, '+short(Math.abs(t-xMean))+' min from the sample mean of '+short(xMean)+'. Leverage = '+short(leverage)+'. The fitted line predicts '+fitted+' pounces and the observed count is '+observed+', giving a residual of '+short(residual)+'.');
    }
    control.addEventListener('change',draw);draw();return f.box;
  });
})();
