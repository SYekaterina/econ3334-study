(() => {
  const figures = window.courseFigures ||= {};
  const ns = 'http://www.w3.org/2000/svg';
  function element(tag, value) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    return node;
  }
  function svg(tag, attrs, value) {
    const node = document.createElementNS(ns, tag);
    for (const [name, attr] of Object.entries(attrs)) node.setAttribute(name, attr);
    if (value !== undefined) node.textContent = value;
    return node;
  }
  function plot() {
    return svg('svg', {viewBox:'0 0 430 163', role:'img'});
  }
  function label(root, x, y, caption, color='#334953', anchor='middle') {
    root.append(svg('text', {x,y,'text-anchor':anchor,fill:color,'font-size':13}, caption));
  }
  function line(root, x1, y1, x2, y2, stroke, width=1.5, dash='') {
    root.append(svg('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash}));
  }
  function addRange(root, caption, min, max, start, step) {
    const wrap=element('label'), control=element('input'), value=element('output');
    wrap.className='fig-range';control.type='range';
    Object.assign(control,{min,max,step,value:start});control.setAttribute('aria-label',caption);
    wrap.append(element('span',caption),value,control);root.append(wrap);
    return {control,value};
  }
  const fmt = v => Number(v.toFixed(2)).toString().replace('-','−');
  function normalTwoTail(z) {
    // Approximate twice the upper tail of a standard normal to better than 2e-7.
    const a=Math.abs(z),t=1/(1+.2316419*a);
    const poly=t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
    return Math.min(1,2*Math.exp(-a*a/2)*poly/Math.sqrt(2*Math.PI));
  }
  function testBenchmark() {
    const root=element('div'), chart=plot(), report=element('p');
    root.append(element('p','A faster route is estimated to save 6 minutes on average, with a standard error of 2 minutes. Move the claimed saving. The observed estimate stays at 6.'));
    const {control,value}=addRange(root,'Saving claimed by the null (minutes)',-2,14,8,.5);
    root.append(chart,report);report.setAttribute('aria-live','polite');
    function draw() {
      const benchmark=Number(control.value),z=(6-benchmark)/2,p=normalTwoTail(z),a=Math.abs(z);
      const x=t=>28+(t+4.25)*374/8.5,y=t=>112-80*Math.exp(-t*t/2);
      chart.replaceChildren();
      const coords=(start,end)=>{
        const n=64,points=[];for(let k=0;k<=n;k++){const t=start+(end-start)*k/n;points.push(x(t).toFixed(2)+','+y(t).toFixed(2));}return points.join(' ');
      };
      for(const [start,end] of [[-4.25,-a],[a,4.25]]){
        chart.append(svg('polygon',{points:x(start)+',112 '+coords(start,end)+' '+x(end)+',112',fill:'#a5d7d2'}));
      }
      line(chart,28,112,402,112,'#647379');
      chart.append(svg('polyline',{points:coords(-4.25,4.25),fill:'none',stroke:'#253b53','stroke-width':2}));
      line(chart,x(z),37,x(z),112,'#a6542e',2,'5 3');
      for(const v of [-4,-2,0,2,4])label(chart,x(v),131,fmt(v));
      label(chart,215,155,'Standard errors from the null');
      label(chart,x(z),22,'Observed '+fmt(z),'#884127',z<-2?'start':z>2?'end':'middle');
      value.textContent=fmt(benchmark)+' min';
      const pText=p<.001?'p < 0.001':'p ≈ '+p.toFixed(3);
      report.textContent='Signed statistic = (6 − ('+fmt(benchmark)+')) / 2 = '+fmt(z)+'. '+pText+'. '+(p<.05?'Reject this benchmark':'Fail to reject this benchmark')+' in a two-sided 5% test. The shaded tails count outcomes at least this far from the null in either direction.';
      chart.setAttribute('aria-label',report.textContent);
    }
    control.addEventListener('input',draw);draw();return root;
  }
  testBenchmark.title='Move the null and watch both p-value tails';
  figures['b1-4']=testBenchmark;

  function worthwhile() {
    const root=element('div'),pick=element('select'),wrap=element('label','Trial result '), chart=plot(), report=element('p');
    const trials=[['Estimate 3 pp',[1,5]],['Estimate 5 pp',[2,8]],['Estimate 8.5 pp',[6.5,10.5]],['Estimate 2 pp',[-2,6]]];
    for(const [text] of trials)pick.append(element('option',text));
    wrap.append(pick);
    root.append(element('p','A programme is meant to increase attendance. Read the same 95% interval twice: first against zero, then against the minimum gain needed to justify the cost.'),wrap);
    const {control,value}=addRange(root,'Minimum worthwhile gain (percentage points)',1,9,6,.5);
    root.append(chart,report);report.setAttribute('aria-live','polite');
    function draw(){
      const [low,high]=trials[pick.selectedIndex][1],mid=(low+high)/2,hurdle=Number(control.value);
      const x=v=>34+(v+3)*365/15;chart.replaceChildren();
      line(chart,34,104,399,104,'#99a7aa');
      for(const v of [-2,0,2,4,6,8,10,12]){line(chart,x(v),104,x(v),109,'#879398');label(chart,x(v),127,fmt(v));}
      label(chart,215,152,'Change in attendance (percentage points)');
      line(chart,x(0),38,x(0),104,'#3f5968',1.7,'5 3');line(chart,x(hurdle),38,x(hurdle),104,'#a45428',1.7,'5 3');
      label(chart,x(0)-4,30,'Zero','#35535e','end');label(chart,x(hurdle)+3,30,'Minimum '+fmt(hurdle),'#894723','start');
      line(chart,x(low),78,x(high),78,'#17776d',6);
      for(const v of [low,high])line(chart,x(v),71,x(v),85,'#17776d',2);
      chart.append(svg('circle',{cx:x(mid),cy:78,r:5.5,fill:'#183a46'}));
      value.textContent=fmt(hurdle)+' pp';
      const zero=low>0?'The whole interval is above zero, supporting an increase.':'The interval includes zero, so a zero effect is compatible with the data.';
      const cost=low>=hurdle?'Every value in the interval meets the cost threshold.':high<hurdle?'Even the upper endpoint falls short of the cost threshold.':'The interval includes gains below the cost threshold and gains that meet it.';
      report.textContent='95% interval ['+fmt(low)+', '+fmt(high)+'] percentage points. '+zero+' '+cost;
      chart.setAttribute('aria-label',report.textContent);
    }
    pick.addEventListener('change',draw);control.addEventListener('input',draw);draw();return root;
  }
  worthwhile.title='Compare the interval with zero and the cost threshold';
  figures['b1-5']=worthwhile;
})();
