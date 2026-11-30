(() => {
  'use strict';
  const figures = window.courseFigures ||= {};
  const ink = '#233e50', teal = '#176965', amber = '#98501f', plum = '#7b497c';
  function el(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function register(id, title, render) {
    render.title = title;
    figures[id] = render;
  }
  function controls(parent) {
    const row = el('div');
    Object.assign(row.style, {display:'flex', flexWrap:'wrap', gap:'9px 16px', margin:'10px 0'});
    parent.append(row);
    return row;
  }
  function select(parent, title, options) {
    const label = el('label'), caption = el('span', title), input = el('select');
    caption.style.display = 'block';
    input.setAttribute('aria-label', title);
    input.style.maxWidth = '100%';
    for (const [value, name] of options) {
      const option = el('option', name);
      option.value = value;
      input.append(option);
    }
    label.append(caption, input); parent.append(label);
    return input;
  }
  function chart(parent, height) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('viewBox', '0 0 390 '+height);
    Object.assign(svg.style, {display:'block', width:'100%', maxWidth:'510px', height:'auto', margin:'8px 0'});
    parent.append(svg);
    return svg;
  }
  function draw(parent, tag, attributes, text) {
    const child = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attributes)) child.setAttribute(name, value);
    if (text !== undefined) child.textContent = text;
    parent.append(child);
    return child;
  }
  function word(svg, x, y, text, options={}) {
    return draw(svg, 'text', {x, y, fill:ink, 'font-size':14, 'font-family':'Arial, sans-serif', ...options}, text);
  }
  function updateOn(inputs, update) {
    for (const input of inputs) input.addEventListener('change', update);
    update();
  }
  function signed(value) {
    if (value === 0) return '0';
    return (value < 0 ? '−' : '+')+Math.abs(value);
  }
  function output(parent) {
    const readout = el('p');
    readout.setAttribute('aria-live', 'polite');
    parent.append(readout);
    return readout;
  }

  register('b1-7','Separate the campaign effect from the demand mix',() => {
    const host = el('div');
    host.append(el('p','Without advertising, an ordinary-demand shop sells 20 units a day. A campaign adds 4 units at either demand level. What happens if you compare all advertising shops with all non-advertising shops?'));
    const row = controls(host);
    const assignment = select(row,'Who gets a campaign?',[
      ['low','Mostly ordinary-demand shops'], ['balanced','Balanced lottery'], ['high','Mostly high-demand shops']
    ]);
    const demand = select(row,'Extra daily sales from high demand',[
      ['12','12 units'], ['6','6 units'], ['0','0 units']
    ]);
    const graphic = chart(host,115);
    const readout = output(host);
    const note = el('p');
    host.append(note);
    const shares = {low:[.75,.25], balanced:[.5,.5], high:[.25,.75]};
    function update() {
      const [noShare, yesShare] = shares[assignment.value];
      const premium = Number(demand.value);
      const noMean = 20 + noShare*premium, yesMean = 24 + yesShare*premium;
      const bias = (yesShare-noShare)*premium;
      graphic.replaceChildren();
      word(graphic,4,16,'Share of shops with high demand',{'font-weight':'bold'});
      for (const [caption,share,y] of [['No campaign',noShare,36],['Campaign',yesShare,74]]) {
        word(graphic,4,y+15,caption);
        for (let i=0;i<4;i++) {
          draw(graphic,'rect',{x:111+43*i,y,width:40,height:22,rx:2,
            fill:i<4*share ? teal : '#f5f6f6', stroke:i<4*share ? teal : '#9cadae'});
        }
        word(graphic,292,y+16,String(100*share)+'% high');
      }
      graphic.setAttribute('aria-label','High-demand shops are '+100*noShare+'% of the no-campaign group and '+100*yesShare+'% of the campaign group.');
      readout.textContent='Without a campaign: 20 + '+noShare+' × '+premium+' = '+noMean+' units. With a campaign: 24 + '+yesShare+' × '+premium+' = '+yesMean+' units. The observed gap is '+yesMean+' − '+noMean+' = '+signed(yesMean-noMean)+' units.';
      if (premium===0) {
        note.textContent='High demand adds nothing to sales here. Even if the groups have different demand mixes, the observed gap recovers the +4 campaign effect.';
      } else if (assignment.value==='balanced') {
        note.textContent='Both groups have the same demand mix. Demand still raises sales, but its contribution cancels when you compare group averages. The observed gap is +4.';
      } else {
        note.textContent='Within either demand group the gain is +4 units. The '+(bias<0?'smaller':'larger')+' share of high-demand shops in the campaign group contributes '+signed(bias)+' units to the observed gap. That is the omitted-variable bias in this comparison.';
      }
    }
    updateOn([assignment,demand],update);
    return host;
  });

  register('b1-8','Switch the reference group and recover the same contrast',() => {
    const host = el('div');
    host.append(el('p','A bakery averages 20 orders on cool days, 30 on warm days and 26 on hot days. An intercept plus two indicators reproduces all three means. Choose the group that the intercept represents.'));
    const row = controls(host), means = {Cool:20,Warm:30,Hot:26};
    const baseline = select(row,'Reference group',Object.keys(means).map(name=>[name,name+' days']));
    const graphic = chart(host,139);
    const readout = output(host), hypothesis=el('p');
    host.append(hypothesis);
    function update() {
      const base = baseline.value, intercept=means[base];
      graphic.replaceChildren();
      word(graphic,5,15,'Average orders by day',{'font-weight':'bold'});
      word(graphic,261,15,'Coefficient',{'font-weight':'bold'});
      Object.entries(means).forEach(([name,mean],i)=>{
        const y=34+36*i;
        word(graphic,5,y+16,name);
        draw(graphic,'rect',{x:52,y:y+3,width:mean*5.7,height:16,rx:3,fill:name===base?ink:teal});
        word(graphic,56+mean*5.7,y+16,String(mean));
        const label = name===base?'Intercept '+intercept:signed(mean-intercept)+' vs '+base.toLowerCase();
        word(graphic,261,y+16,label);
      });
      graphic.setAttribute('aria-label',Object.entries(means).map(([name,mean])=>name+' mean '+mean+(name===base?', the intercept':', coefficient '+signed(mean-intercept))).join('. '));
      const coef = base==='Cool' ? '(+6) − (+10) = −4' : base==='Warm' ? 'the hot coefficient, −4' : 'minus the warm coefficient, −4';
      readout.textContent='Hot minus warm is 26 − 30 = −4 orders. With '+base.toLowerCase()+' days as the reference, this contrast is '+coef+'.';
      hypothesis.textContent=base==='Cool'?'Equal hot and warm means would require the hot and warm coefficients to equal each other. Testing whether the hot coefficient is zero compares hot with cool.':base==='Warm'?'Equal hot and warm means would require the hot coefficient to be zero, since warm days now supply the baseline.':'Equal hot and warm means would require the warm coefficient to be zero, since hot days now supply the baseline.';
    }
    updateOn([baseline],update);
    return host;
  });

  register('b1-9','Change how invitations are assigned and what they contain',() => {
    const host=el('div');
    host.append(el('p','An invitation raises library use from 20% to 60%. Using the library adds 5 reading points for each student. Nobody is discouraged from attending, and one student’s invitation cannot affect anyone else.'));
    const row=controls(host);
    const assignment=select(row,'How invitations are assigned',[
      ['lottery','Random lottery'], ['selected','More motivated students selected']
    ]);
    const sheet=select(row,'What the invitation contains',[
      ['plain','Library invitation only'], ['sheet','Invitation plus a reading sheet']
    ]);
    const graphic=chart(host,88);
    const components=el('ul'), readout=output(host);
    host.insertBefore(components,readout);
    function update() {
      const selection=assignment.value==='selected', direct=sheet.value==='sheet';
      const baselineGap=Number(selection), directGain=Number(direct);
      const gap=2+baselineGap+directGain, ratio=gap/.4;
      graphic.replaceChildren();
      word(graphic,4,17,'Invited minus uninvited reading score (points)',{'font-weight':'bold'});
      let pos=5;
      for (const [value,color,label] of [[2,teal,'Library +2'],[baselineGap,plum,'Selection +1'],[directGain,amber,'Sheet +1']]) {
        if (!value) continue;
        const width=value*95;
        draw(graphic,'rect',{x:pos,y:33,width:width-2,height:28,rx:3,fill:color});
        word(graphic,pos+width/2,52,label,{'text-anchor':'middle',fill:'white','font-size':13});
        pos+=width;
      }
      word(graphic,5,83,'Total score gap: +'+gap+' points');
      graphic.setAttribute('aria-label','Score gap is '+gap+' points: 2 from library use, '+baselineGap+' from baseline differences, '+directGain+' directly from the sheet.');
      components.replaceChildren();
      components.append(el('li','Relevance holds in every setting. The invitation shifts use by 0.60 − 0.20 = 0.40.'));
      components.append(el('li',selection?'Independence fails. The selected group would score 1 point more before any invitation effect because it includes more motivated readers.':'Independence holds. The lottery balances baseline reading ability and motivation in expectation.'));
      components.append(el('li',direct?'Exclusion fails. The sheet adds 1 reading point for every invited student, including students who never use the library.':'Exclusion holds here. An invitation can change a score only by changing library use.'));
      let conclusion;
      if(selection) conclusion='Selection mixes a pre-existing score gap into the numerator, so the group comparison cannot isolate the causal invitation effect.';
      else if(direct) conclusion='Random assignment identifies the effect of the whole invitation package. The ratio also includes the sheet’s direct gain.';
      else conclusion='Under the stated assumptions, the ratio identifies the average effect of library use for the students induced to attend.';
      readout.textContent='Wald ratio = '+gap+' / 0.40 = '+ratio+' reading points. '+conclusion;
    }
    updateOn([assignment,sheet],update);
    return host;
  });
})();
