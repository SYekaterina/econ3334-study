(() => {
  'use strict';
  const figures = window.courseFigures ||= {};
  const ink = '#243349', teal = '#146f6b', gold = '#93551c', muted = '#566579', grid = '#c7d2d1';
  const element = (name, text) => {
    const item = document.createElement(name);
    if (text !== undefined) item.textContent = text;
    return item;
  };
  const svgItem = (parent, tag, attrs, text) => {
    const item = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) item.setAttribute(k, String(v));
    if (text !== undefined) item.textContent = text;
    parent.append(item);
    return item;
  };
  function line(parent, x1, y1, x2, y2, stroke = grid, thickness = 1, dash) {
    const attrs = {x1, y1, x2, y2, stroke, 'stroke-width': thickness};
    if (dash) attrs['stroke-dasharray'] = dash;
    return svgItem(parent, 'line', attrs);
  }
  function label(parent, x, y, text, anchor = 'start', fill = muted, size = 14) {
    return svgItem(parent, 'text', {x, y, fill, 'text-anchor': anchor, 'font-family': 'Arial, sans-serif', 'font-size': size}, text);
  }
  function chart(box, height, title) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 432 ' + height);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', title);
    Object.assign(svg.style, {display:'block', width:'100%', maxWidth:'540px', height:'auto', margin:'10px auto'});
    box.append(svg);
    return svg;
  }
  function slider(box, caption, max, value, step = 1) {
    const lab = element('label'), line = element('span'), input = element('input'), output = element('b');
    line.style.display = 'block';
    line.append(document.createTextNode(caption + ' '), output);
    input.type = 'range';
    input.min = '0'; input.max = String(max); input.step = String(step); input.value = String(value);
    input.setAttribute('aria-label', caption);
    Object.assign(input.style, {display:'block', width:'100%', height:'24px', margin:'2px 0 7px', accentColor:teal});
    lab.append(line, input); box.append(lab);
    return {input, output};
  }
  function actions(box, choices) {
    const row = element('div');
    Object.assign(row.style, {display:'flex', flexWrap:'wrap', gap:'6px', margin:'4px 0 10px'});
    for (const [text, fn] of choices) {
      const btn = element('button', text);
      btn.type = 'button'; btn.className = 'btn'; btn.addEventListener('click', fn); row.append(btn);
    }
    box.append(row);
  }
  function number(value) { return String(Number(value.toFixed(2))); }
  function signed(value) {return value < 0 ? '−' + number(-value) : value > 0 ? '+' + number(value) : '0';}
  function register(name, title, create) { create.title = title; figures[name] = create; }

  register('Bound the effect when outcomes go missing', 'Change the missing outcomes', () => {
    const box = element('div');
    box.append(element('p','Choose how many missing jobseekers in each group found work. The known results stay fixed, and each full group contains 100 people.'));
    const offer = slider(box,'Jobs among the 20 missing in the offer group',20,10);
    const ctrl = slider(box,'Jobs among the 10 missing in the control group',10,5);
    function setBoth(a,b) {offer.input.value = String(a); ctrl.input.value = String(b); update();}
    actions(box,[['Smallest possible gap',()=>setBoth(0,10)],['Largest possible gap',()=>setBoth(20,0)]]);
    const svg = chart(box,95,'Full-group employment gap, in percentage points. The feasible range is −4 to +26.');
    const px = value => 26 + (value + 8) * 10;
    line(svg,px(-4),37,px(26),37,'#a7d7d2',11);
    line(svg,px(0),16,px(0),52,ink,1.3,'3 3');
    for (const v of [-4,0,10,20,26]){
      line(svg,px(v),43,px(v),48,muted);
      label(svg,px(v),65,signed(v),'middle');
    }
    label(svg,216,87,'Employment gap (percentage points)','middle',ink,15);
    const marker=svgItem(svg,'circle',{cy:37,r:7,fill:teal,stroke:'white','stroke-width':2});
    const current = element('p');
    box.append(current);
    function update() {
      const a = Number(offer.input.value), b = Number(ctrl.input.value);
      const gap = 60+a-(54+b);
      offer.output.textContent = a+' of 20'; ctrl.output.textContent = b+' of 10';
      marker.setAttribute('cx',px(gap));
      svg.setAttribute('aria-label','Possible gap −4 to +26 percentage points. Current gap '+signed(gap)+' percentage points.');
      current.textContent = 'Offer '+(60+a)+'% employed. Control '+(54+b)+'% employed. The full-group gap is '+signed(gap)+' percentage points.';
    }
    offer.input.addEventListener('input',update);ctrl.input.addEventListener('input',update);update();
    return box;
  });

  register('Reweight the effect for a new population','Change the rider mix',() => {
    const box=element('div');
    box.append(element('p','An occasional rider gains 8 trips per month and a frequent rider gains 2. See how much each group contributes to the average gain as its population share changes.'));
    const mix=slider(box,'Occasional riders in your population',100,70,5);
    function setShare(share) {mix.input.value=String(share);update();}
    actions(box,[['Use trial mix (70%)',()=>setShare(70)],['Use new district (25%)',()=>setShare(25)]]);
    const svg=chart(box,165,'Comparison of weighted contributions to the average number of additional bus trips per person per month.');
    const start=20, scale=48;
    for (const n of [0,2,4,6,8]) {
      line(svg,start+n*scale,20,start+n*scale,120,grid);
      label(svg,start+n*scale,137,String(n),'middle');
    }
    label(svg,216,160,'Extra trips per person per month','middle',ink);
    const rect=(x,y,w,fill)=>svgItem(svg,'rect',{x,y,width:w,height:16,fill});
    label(svg,start,20,'Trial population','start',ink);
    rect(start,30,5.6*scale,teal);rect(start+5.6*scale,30,.6*scale,gold);
    label(svg,start,80,'Your population','start',ink);
    const bar1=rect(start,89,0,teal),bar2=rect(start,89,0,gold);
    const readout=element('p');box.append(readout);
    function update(){
      const pct=Number(mix.input.value), share=pct/100;
      const occasional=8*share, frequent=2*(1-share), average=occasional+frequent;
      mix.output.textContent=pct+'%';
      bar1.setAttribute('width',scale*occasional);bar2.setAttribute('x',start+scale*occasional);bar2.setAttribute('width',scale*frequent);
      readout.textContent='Occasional riders (teal) contribute '+number(occasional)+' and frequent riders (brown) contribute '+number(frequent)+'. Together they add '+number(average)+' trips per person per month. The trial average is 6.2.';
      svg.setAttribute('aria-label','The trial average is 6.2 extra trips per person per month. At '+pct+'% occasional riders, the average gain is '+number(average)+'.');
    }
    mix.input.addEventListener('input',update);update();return box;
  });

  register('Use a supply shift to read demand','Move the supply curve',() => {
    const box=element('div');
    box.append(element('p','Lower suppliers’ costs while holding demand fixed. The solid supply curve shifts down from its original dashed position. The supply curves are illustrative. At the two slider endpoints, their intersections with demand reproduce the two market outcomes in the question.'));
    const cost=slider(box,'Reduction in cost per kilo (HK$)',3,0,0.25);
    const svg=chart(box,240,'Supply, demand and market equilibrium for produce.');
    const X=q=>48+(q-60)*8.8, Y=p=>186-(p-6)*12;
    for(const p of [6,9,12,15,18]){
      line(svg,X(60),Y(p),X(100),Y(p));label(svg,X(60)-8,Y(p)+4,String(p),'end');
    }
    for(const q of [60,70,80,90,100]){
      line(svg,X(q),Y(6),X(q),Y(6)+4,muted);label(svg,X(q),Y(6)+21,String(q),'middle');
    }
    label(svg,47,20,'Price (HK$ per kilo)','start',ink);
    label(svg,224,232,'Quantity (kilos per day)','middle',ink);
    line(svg,X(60),Y(16),X(100),Y(8),teal,3);
    line(svg,X(60),Y(10),X(100),Y(14),muted,2,'5 4');
    const supply=line(svg,X(60),Y(10),X(100),Y(14),gold,2.5);
    label(svg,X(60)+6,Y(16)-6,'Demand','start',teal);
    const supplyLabel=label(svg,X(100),Y(14)-6,'Supply','end',gold);
    svgItem(svg,'circle',{cx:X(80),cy:Y(12),r:6,fill:'white',stroke:ink,'stroke-width':1.5});
    const dot=svgItem(svg,'circle',{r:4.5,fill:ink,stroke:'white','stroke-width':1});
    const live=element('p');box.append(live);
    function update(){
      const shift=Number(cost.input.value), quantity=80+shift/.3, price=28-.2*quantity;
      cost.output.textContent=number(shift);
      supply.setAttribute('y1',Y(10-shift));supply.setAttribute('y2',Y(14-shift));
      supplyLabel.setAttribute('y',Y(14-shift)-6);
      dot.setAttribute('cx',X(quantity));dot.setAttribute('cy',Y(price));
      live.textContent='The market clears at '+number(quantity)+' kilos per day at HK$'+number(price)+' per kilo. The movement along the downward-sloping demand curve is '+signed(quantity-80)+' kilos and '+signed(price-12)+' HK$ per kilo relative to the original market.';
      svg.setAttribute('aria-label','Downward-sloping demand stays fixed. The upward-sloping supply curve now crosses it at '+number(quantity)+' kilos per day and HK$'+number(price)+' per kilo.');
    }
    cost.input.addEventListener('input',update);update();return box;
  });
})();
