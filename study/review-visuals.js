(() => {
  const artworkRoot = new URL('../art/',document.currentScript.src);
  const figures = window.courseFigures ||= {};
  const html = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const graphic = (tag, attrs, text) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    if (text !== undefined) node.textContent = text;
    return node;
  };
  function register(name, title, make) {
    make.title = title;
    figures[name] = make;
  }
  function scaleInput(label, min, max, initial, step) {
    const wrap = html('label', null, 'fig-range');
    const text = html('span', label);
    const slider = html('input');
    slider.type = 'range';
    Object.assign(slider, {min, max, step, value: initial});
    const current = html('output');
    wrap.append(text, current, slider);
    return {wrap, slider, current};
  }

  register('t3-7','Change the reference cat', () => {
    const root = html('div');
    const cats = [
      {name:'Mochi', key:'mochi', mean:40},
      {name:'Nori', key:'nori', mean:55},
      {name:'Miso', key:'miso', mean:70}
    ];
    const label=html('label','Reference cat ');
    const select=html('select');
    for(const c of cats)select.append(html('option',c.name));
    label.append(select);
    const rows=html('div',null,'cat-rows'), readout=html('p');
    readout.setAttribute('aria-live','polite');
    root.append(html('p','Choose the cat represented by the intercept. Compare the regression coefficients with the fitted playtimes.'),label,rows,readout);
    function update(){
      const ref=cats[select.selectedIndex];
      rows.replaceChildren();
      for(const c of cats){
        const line=html('div',null,'cat-coeff'), icon=html('img'), name=html('strong',c.name);
        icon.src=new URL(c.key+'-sit.svg',artworkRoot).href;icon.alt='';icon.width=30;icon.height=35;
        const rail=html('div',null,'cat-rail'),bar=html('span');
        bar.style.width=(100*c.mean/75)+'%';
        rail.append(bar); const diff=c.mean-ref.mean;
        const detail=c===ref?'reference':(diff>=0?'+':'−')+Math.abs(diff)+' vs '+ref.name;
        line.append(icon,name,rail,html('span',c.mean+' min'),html('span',detail,'cat-gap'));rows.append(line);
      }
      readout.textContent='The intercept is '+ref.mean+' min/day. The bars show fitted means. Switching the reference changes the coefficients used to describe those means.';
    }
    select.addEventListener('change',update);update();return root;
  });

  register('t3-8','See who changes their attendance', () => {
    const root=html('div'), label=html('label','Invitation assignment ');
    const select=html('select');select.append(html('option','No invitation'),html('option','Invited'));label.append(select);
    const grid=html('div',null,'student-grid');grid.setAttribute('aria-hidden','true');
    const readout=html('p');readout.setAttribute('aria-live','polite');
    const key=html('div',null,'people-key');
    for(const [colour,name] of [['always','Always attend'],['switch','Induced to attend'],['off','Stay home']]){
      const item=html('span'),swatch=html('i',null,colour);item.append(swatch,document.createTextNode(name));key.append(item);
    }
    root.append(html('p','Each square represents one student in an illustrative group of 100. Switch the invitation on to see which students change their decision.'),label,grid,key,readout);
    function update(){
      const invited=select.selectedIndex===1;grid.replaceChildren();
      for(let i=0;i<100;i++)grid.append(html('i',null,i<25?'always':i<50&&invited?'switch':'off'));
      readout.textContent=invited?'50 attend. The 25 who always attend are joined by 25 compliers. The other 50 stay home.':'25 attend and 75 stay home. The group at home includes 25 students who would attend if invited.';
    }
    select.addEventListener('change',update);update();return root;
  });

  register('t3-11','Move the Dickey–Fuller statistic', () => {
    const root=html('div');
    const {wrap,slider,current}=scaleInput('Test statistic',-4,-1,-2.2,.1);
    const chart=graphic('svg',{viewBox:'0 0 480 118',role:'img'});
    const x=v=>40+(v+4)*400/3;
    chart.append(graphic('rect',{x:40,y:43,width:x(-2.9)-40,height:24,fill:'#c7e4df'}));
    chart.append(graphic('line',{x1:40,x2:440,y1:67,y2:67,stroke:'#536977','stroke-width':2}));
    for(const [value,name] of [[-2.9,'DF cutoff −2.9'],[-1.6,'Ordinary cutoff −1.6']]){
      const xx=x(value);
      chart.append(graphic('line',{x1:xx,x2:xx,y1:39,y2:75,stroke:'#47596c','stroke-width':1.5,'stroke-dasharray':value===-1.6?'3 3':'none'}));
      chart.append(graphic('text',{x:xx,y:95,'text-anchor':'middle',fill:'#364958','font-size':13},name));
    }
    chart.append(graphic('text',{x:49,y:59,fill:'#195e56','font-size':14},'Reject unit root'));
    const marker=graphic('circle',{cy:67,r:6,fill:'#a54c27'});chart.append(marker);
    const readout=html('p');readout.setAttribute('aria-live','polite');
    function update(){
      const v=Number(slider.value), str=v.toFixed(1).replace('-','−');
      current.textContent=str;marker.setAttribute('cx',x(v));
      const decision=v< -2.9?'It lies to the left of the DF cutoff. Reject the unit-root null at 5%.':v===-2.9?'It is exactly at the supplied, rounded critical value.':'It lies to the right of the DF cutoff. Fail to reject the unit-root null at 5%.';
      readout.textContent='Statistic '+str+'. '+decision;
      chart.setAttribute('aria-label',readout.textContent+' The shaded rejection region is left of −2.9.');
    }
    root.append(html('p','The shaded left tail is the 5% rejection region for the stated Dickey–Fuller regression. Move the dot across the two marked cutoffs.'),wrap,chart,readout);
    slider.addEventListener('input',update);update();return root;
  });

  function intervalFigure({low,high,centre,min,max,initial,step,format,label,explain}){
    const root=html('div'), {wrap,slider,current}=scaleInput(label,min,max,initial,step);
    const svg=graphic('svg',{viewBox:'0 0 470 108',role:'img'});const left=36,right=434;
    const x=value=>left+(value-min)/(max-min)*(right-left);
    const line=(x1,y1,x2,y2,colour,weight)=>graphic('line',{x1,y1,x2,y2,stroke:colour,'stroke-width':weight});
    const text=(value,py,str,colour)=>graphic('text',{x:x(value),y:py,'text-anchor':'middle',fill:colour,'font-size':14},str);
    svg.append(line(left,57,right,57,'#acb9c2',1.5),line(x(low),57,x(high),57,'#237275',6));
    for(const a of [low,high])svg.append(line(x(a),48,x(a),66,'#237275',2),text(a,89,format(a),'#205c63'));
    svg.append(graphic('circle',{cx:x(centre),cy:57,r:5.5,fill:'#173949'}));
    const marker=line(x(initial),30,x(initial),67,'#99452b',2.5);marker.setAttribute('stroke-dasharray','4 3');svg.append(marker);
    const readout=html('p');readout.setAttribute('aria-live','polite');
    function update(){const value=Number(slider.value);current.textContent=format(value);marker.setAttribute('x1',x(value));marker.setAttribute('x2',x(value));readout.textContent=explain(value);svg.setAttribute('aria-label','95 percent confidence interval from '+format(low)+' to '+format(high)+', with estimate '+format(centre)+' and benchmark '+format(value)+'.');}
    slider.addEventListener('input',update);root.append(html('p','The solid segment shows the 95% interval. Move the dashed benchmark and compare its position with both endpoints.'),wrap,svg,readout);update();return root;
  }
  register('q1-5','Move the minimum worthwhile effect',()=>intervalFigure({
    low:0.10,high:0.46,centre:0.28,min:0,max:0.60,initial:0.50,step:0.01,
    format:v=>v.toFixed(2),label:'Minimum worthwhile effect',
    explain:v=> v<=.10?'Every value in the interval meets this minimum. The data support a gain large enough to meet this threshold.':v>.46?'Even the upper endpoint falls below this minimum. The interval supports a positive gain, but the whole interval falls short of the required effect.':'The interval includes gains below this minimum and gains that meet it. Whether the programme clears the threshold is uncertain.'
  }));
  register('q2-4','Move the hypothesised coefficient',()=>intervalFigure({
    low:-10,high:-2,centre:-6,min:-12,max:2,initial:-4,step:.5,
    format:v=>String(v).replace('-','−'),label:'Hypothesised coefficient',
    explain:v=>{const t=(-6-v)/2;return 't = (−6 − ('+String(v).replace('-','−')+')) / 2 = '+t.toFixed(2).replace('-','−')+'. '+(Math.abs(t)>2?'The benchmark lies outside the approximate 95% interval. Reject with the supplied |t| > 2 rule.':Math.abs(t)===2?'The benchmark is an endpoint. The statistic is exactly at the approximate cutoff.':'The benchmark lies inside the interval. Fail to reject at 5%.');}
  }));
})();
