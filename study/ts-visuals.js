(() => {
  'use strict';
  const figures = window.courseFigures ||= {};
  const ns = 'http://www.w3.org/2000/svg';
  const colors = {ink: '#26324a', muted: '#4b5a6e', grid: '#d8dedc', teal: '#116b67', plum: '#9f4d73'};
  const format = (value, digits = 2) => (Number(value.toFixed(digits)) || 0).toLocaleString('en-US', {maximumFractionDigits: digits});

  function html(tag, text) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function svg(tag, attrs, text) {
    const el = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function register(title, action, create) {
    create.title = action;
    figures[title] = create;
  }
  function widget(instruction) {
    const container = html('div');
    container.className = 'time-series-visual';
    const controls = html('div');
    controls.style.cssText = 'display:flex;align-items:flex-end;flex-wrap:wrap;gap:12px;margin:8px 0;';
    const plot = svg('svg', {role: 'img', preserveAspectRatio: 'xMidYMid meet'});
    plot.style.cssText = 'display:block;width:100%;height:204px;max-width:100%;font:12px Arial,Helvetica,sans-serif;';
    const reading = html('p');
    reading.setAttribute('aria-live', 'polite');
    reading.style.cssText = 'margin:4px 0;font-size:.92rem;';
    container.append(html('p', instruction), controls, plot, reading);
    return {container, controls, plot, reading};
  }
  function slider(box, name, min, max, step, initial, display) {
    const label = html('label');
    label.style.cssText = 'display:grid;gap:4px;min-width:min(210px,100%);';
    const caption = html('span');
    caption.style.cssText = 'display:flex;gap:8px;align-items:baseline;font-size:.86rem;';
    const value = html('strong');
    value.setAttribute('aria-hidden', 'true');
    caption.append(name, value);
    const input = html('input');
    input.type = 'range'; input.min = min; input.max = max; input.step = step; input.value = initial;
    input.setAttribute('aria-label', name);
    input.style.cssText = 'width:100%;margin:0;accent-color:#116b67;';
    const update = () => {
      value.textContent = display(Number(input.value));
      input.setAttribute('aria-valuetext', value.textContent);
    };
    update();
    input.addEventListener('input', update);
    label.append(caption, input);
    box.controls.append(label);
    return input;
  }
  function select(box, name, options) {
    const label = html('label', name + ' ');
    label.style.cssText = 'display:grid;gap:4px;font-size:.86rem;';
    const input = html('select');
    input.style.cssText = 'font:inherit;padding:5px;color:#26324a;background:white;';
    for (const [val, title] of options) {
      const item = html('option', title); item.value = val; input.append(item);
    }
    label.append(input); box.controls.append(label);
    return input;
  }
  // The coordinate width follows the available space so the labels stay readable on narrow screens.
  const resizeDraw = new WeakMap();
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    for (const entry of entries) {
      if (entry.contentRect.width > 0) resizeDraw.get(entry.target)?.();
      else if (!entry.target.isConnected) observer.unobserve(entry.target);
    }
  }) : null;
  function run(box, draw) {
    box.controls.addEventListener('input', draw);
    box.controls.addEventListener('change', draw);
    resizeDraw.set(box.plot, draw);
    observer?.observe(box.plot);
    draw();
    return box.container;
  }
  function chart(plot, {xMax, yMin, yMax, yTicks, xTicks, xLabel, yLabel, description}) {
    const width = Math.max(256, Math.round(plot.getBoundingClientRect().width) || 500);
    const height = 204, x0 = 42, x1 = width - 20, y0 = 157, y1 = 29;
    const X = x => x0 + (x1 - x0) * x / xMax;
    const Y = y => y0 - (y0 - y1) * (y - yMin) / (yMax - yMin);
    const append = (tag, attrs, text) => plot.append(svg(tag, attrs, text));
    const line = (ax, ay, bx, by, stroke, sw = 1, dash) => {
      const style = {x1:ax, y1:ay, x2:bx, y2:by, stroke, 'stroke-width':sw};
      if (dash) style['stroke-dasharray'] = dash;
      append('line', style);
    };
    function text(x,y,str,anchor='start',color=colors.muted) {
      append('text', {x,y,'text-anchor':anchor,fill:color,'font-size':12}, str);
    }
    plot.replaceChildren(); plot.setAttribute('viewBox', '0 0 '+width+' '+height);
    plot.setAttribute('aria-label', description);
    text(x0,15,yLabel,'start',colors.ink);
    for (const tick of yTicks) {
      const y = Y(tick);
      line(x0,y,x1,y,tick===0?colors.muted:colors.grid);
      text(x0-6,y+4,format(tick),'end');
    }
    line(x0,y1,x0,y0,colors.muted);
    for (const [tick, str] of xTicks) {
      const x=X(tick); line(x,y0,x,y0+3,colors.muted); text(x,y0+18,str,'middle');
    }
    text((x0+x1)/2,height-6,xLabel,'middle',colors.ink);
    function series(points,color=colors.teal,dash) {
      const style={points:points.map(([x,y])=>X(x)+','+Y(y)).join(' '),fill:'none',stroke:color,'stroke-width':2.5,'stroke-linejoin':'round','stroke-linecap':'round'};
      if(dash) style['stroke-dasharray']=dash;
      append('polyline',style);
      for(const [x,y] of points)append('circle',{cx:X(x),cy:Y(y),r:3.3,fill:dash?'white':color,stroke:color,'stroke-width':1.6});
    }
    return {X,Y,line,series};
  }

  register('Forecast two months of orders', 'Explore how forecasts return to the long-run level', () => {
    const box = widget('Change persistence and today’s orders. The long-run level stays at 10 hundred boxes. The forecast intercept adjusts to 10 × (1 − persistence), which equals 4 in the exercise.');
    const phi = slider(box, 'Persistence', 0, 0.95, 0.05, 0.6, x => format(x));
    const current = slider(box, 'Orders today', 5, 20, 1, 15, x => x + ' hundred boxes');
    return run(box, () => {
      const p = Number(phi.value), first = Number(current.value);
      const values = Array.from({length:7}, (_,h) => [h, 10 + (first-10)*p**h]);
      const summary = 'Month 1: ' + format(values[1][1]) + ' hundred boxes. Month 2: ' + format(values[2][1]) + '. Long-run level: 10.';
      const g = chart(box.plot, {xMax:6, yMin:4, yMax:21, yTicks:[5,10,15,20],
        xTicks:values.map(([h])=>[h,String(h)]), xLabel:'Months ahead (0 = today)', yLabel:'Orders, hundreds of boxes',
        description:'The forecast path starts at today’s orders. The dashed line marks the long-run level of 10. '+summary});
      g.line(g.X(0),g.Y(10),g.X(6),g.Y(10),colors.plum,2,'5 4');
      g.series(values);
      const unchanged=first===10?'Orders start at the long-run level.':p===0?'The forecast reaches 10 in one month.':format(100*p)+'% of the previous gap from 10 survives each month.';
      box.reading.textContent=summary+' '+unchanged+' The dashed line is the long-run level.';
    });
  });

  register('How long does a shipping shock last?', 'Explore how two weeks can share a shipping shock', () => {
    const box = widget('Give shipping a one-off shock of +2 days in week 0. Adjust the weight on last week’s shock. All other shocks are set to zero in this illustration.');
    const weight = slider(box,'Weight on last week’s shock',-1,1,0.1,0.5,x=>format(x));
    return run(box, () => {
      const theta=Number(weight.value);
      const values=[[0,2],[1,2*theta],[2,0],[3,0]];
      const variance=4*(1+theta**2), covariance=4*theta;
      const summary='Effect on delay: +2 days in week 0, '+format(2*theta)+' days in week 1 and 0 after that.';
      const g=chart(box.plot, {xMax:3,yMin:-2.4,yMax:2.4,yTicks:[-2,-1,0,1,2],xTicks:values.map(([h])=>[h,String(h)]),
        xLabel:'Weeks since the shock',yLabel:'Change in delay, days',description:summary});
      // A stem marks each discrete weekly response; adjacent points need not be interpolated.
      for(const [week,value] of values){
        g.line(g.X(week),g.Y(0),g.X(week),g.Y(value),colors.teal,4);
        box.plot.append(svg('circle',{cx:g.X(week),cy:g.Y(value),r:4.5,fill:colors.teal}));
      }
      box.reading.textContent=summary+' With shock variance 4, delay variance = '+format(variance)+' days², lag-one covariance = '+format(covariance)+' days² and lag-one correlation = '+format(covariance/variance)+'. Lag-two correlation is zero.';
    });
  });

  register('Detrend a route and difference a price', 'Explore which transformation recovers a one-off shock', () => {
    const box=widget('Compare two paths when a single shock of +5 hits at date 3. The dashed line shows the path without that shock. The solid line shows the path with it.');
    const process=select(box,'Series',[['ferry','Ferry passengers'],['price','Commodity price']]);
    const mode=select(box,'Plot',[['level','Observed levels'],['recovered','Recovered disturbance']]);
    return run(box,()=>{
      const ferry=process.value==='ferry', levels=mode.value==='level';
      const times=Array.from({length:7},(_,j)=>j);
      const t=levels||ferry?times:times.slice(1);
      const baseline=x=>levels?(ferry?80+2*x:80):0;
      const impact=x=>levels&&!ferry?(x>=3?5:0):(x===3?5:0);
      const points=t.map(x=>[x,baseline(x)+impact(x)]);
      const difference=ferry?'The ferry returns to its trend at date 4.':'The one-off price shock raises every subsequent price level by 5.';
      const transform=ferry?'Removing 80 + 2t leaves uₜ.':'Taking Pₜ − Pₜ₋₁ leaves vₜ.';
      const summary=levels?difference:transform+' The disturbance is +5 at date 3 and zero at every other plotted date.';
      const g=chart(box.plot,{xMax:6,yMin:levels?78:-1,yMax:levels?96:6,yTicks:levels?[80,84,88,92,96]:[0,2,4,6],
        xTicks:times.map(h=>[h,String(h)]),xLabel:'Date',yLabel:(ferry?'Passengers':'Price units')+(levels?'':' relative to baseline'),description:summary});
      g.series(points);
      // Drawing the baseline second keeps both series visible wherever their paths coincide.
      g.series(t.map(x=>[x,baseline(x)]),colors.plum,'5 5');
      box.reading.textContent=summary+(levels?' Switch to “Recovered disturbance” to apply the exercise’s transformation.':'');
    });
  });

  register('Find the long-run spread between two ports', 'Explore which weight cancels the common trend', () => {
    const box=widget('Both ports share an illustrative freight-index path. Change the weight b on port B and watch A − bB. The dashed line shows 5 − 2b, its value when the common index and local deviations are zero.');
    const weight=slider(box,'Weight b on port B',0.75,2.25,0.05,1,x=>format(x));
    const local=select(box,'Local pricing deviations',[['off','Set both to zero'],['on','Include example deviations']]);
    const index=[0,2,1,4,6,5,8,7,10],u=[0,1,-1,0,1,0,-1,1,0],v=[0,-1,0,1,0,-1,0,0,1];
    return run(box,()=>{
      const b=Number(weight.value), include=local.value==='on', coefficient=1.2-0.8*b, centre=5-2*b;
      const points=index.map((w,t)=>[t,centre+coefficient*w+(include?u[t]-b*v[t]:0)]);
      const summary='Common-index coefficient: 1.2 − 0.8b = '+format(coefficient)+'. Reference level: $'+format(centre)+' per tonne. ';
      const g=chart(box.plot,{xMax:8,yMin:-10,yMax:12,yTicks:[-10,-5,0,5,10],xTicks:[0,2,4,6,8].map(h=>[h,String(h)]),xLabel:'Date',yLabel:'Price spread, dollars per tonne',description:summary});
      g.line(g.X(0),g.Y(centre),g.X(8),g.Y(centre),colors.plum,2.2,'5 4');
      g.series(points);
      box.reading.textContent=summary+(Math.abs(coefficient)<1e-10?
        (include?'Only the local pricing deviations move the spread around $2.':'The common index cancels at every date. Switch on local deviations to see what remains.'):
        'Each one-unit rise in the freight index changes the spread by '+format(coefficient)+' dollars per tonne, holding local deviations fixed.');
    });
  });
})();
