(() => {
  const jointTitle='When individual tests and joint tests disagree';
  const errorTitle='How noisy measurements change a regression slope';
  const weakTitle='Why a weak first stage makes IV unstable';
  const steps=window.FOUNDATIONS.steps;
  steps.push(
    {
      id:30, section:'Regression and IV', title:jointTitle,
      body:[
        'A bakery uses online and print advertising. The coefficient on each channel measures the change in predicted sales when spending on that channel rises and the other stays fixed. When the two budgets move together, the data may say more about their combined contribution than about their separate effects.',
        'An individual t-test asks whether a particular coefficient equals zero. A joint test asks whether two or more restrictions hold simultaneously. For H₀: βonline = βprint = 0, a rejection means at least one slope differs from zero. The test uses the covariance between the two estimates. See Linear Regression I, slides 66–71.'
      ],
      question:'A museum studies two advertising channels. Its large-sample output gives t = 1.4 for posters, t = 1.6 for radio and a joint Wald statistic W = 8.1 for both slopes equal to zero. Use |t| > 2 for each two-sided test and W > 5.99 for the joint test. Which conclusion follows?',
      choices:['Both individual tests reject because the joint test rejects.','Each individual test fails to reject. The joint test gives evidence that at least one slope differs from zero.','The joint statistic is invalid whenever the t-statistics are below 2.'],
      answer:1,
      feedback:['The individual and joint tests have different null hypotheses. Compare each reported statistic to its own cutoff.',null,'Correlated coefficient estimates can make the joint test especially informative.'],
      written:'The manager now asks whether one extra dollar on radio and one extra dollar on posters together increase sales. Write the directional alternative for this change. Explain why the reported joint statistic alone cannot answer the manager’s question.',
      hint:'Write the predicted change as a sum of slopes. A joint null sets two individual slopes to zero.',
      solution:['Both |1.4| and |1.6| are below 2, while 8.1 exceeds 5.99. The origin is rejected as a pair of coefficient values. This result does not identify which channel has an effect on its own.','The new alternative is βradio + βposters > 0. A suitable one-sided test uses the estimated sum and its SE, including the covariance term. A joint rejection can also occur when the two slopes have opposite signs and sum to zero.']
    },
    {
      id:31, section:'Regression and IV', title:errorTitle,
      body:[
        'Suppose true insulation thickness X* predicts heating use, but the survey records X = X* + u. With classical measurement error, the reading error u has mean zero and is unrelated to both true thickness and the outcome disturbance. Assume true thickness also has zero covariance with that disturbance.',
        'In a simple regression with an intercept, the population slope using recorded thickness equals the true slope times Var(X*) / [Var(X*) + Var(u)]. The added noise increases the variance of X while leaving its covariance with the outcome unchanged. See Instrumental Variables, slides 6–7.'
      ],
      question:'Another study has a true heating-use slope of −8 kWh per centimetre. True thickness has variance 9 cm² and independent reading error has variance 3 cm². Enter the reliability ratio and the large-sample slope using the recorded thickness.',
      fields:[{label:'Reliability ratio',value:.75},{label:'Recorded-thickness slope (kWh per cm)',value:-6}],
      written:'A second team measures thickness accurately but adds independent, mean-zero reading noise to the heating bill, the outcome. What slope does its regression approach? Explain the difference using Cov(X,Y) and Var(X).',
      hint:'For the first team, divide the variance of true thickness by the total variance of the measured regressor.',
      solution:['The reliability ratio is 9 / (9 + 3) = 0.75. Multiplying −8 by 0.75 gives −6 kWh per cm. This negative slope moves toward zero as the reliability falls.','For the second team, X is measured accurately. Independent noise in Y has zero covariance with X, so Cov(X,Y) and Var(X) both stay the same in the population. The large-sample slope remains −8. The extra outcome variation can reduce precision.']
    },
    {
      id:32, section:'Regression and IV', title:weakTitle,
      body:[
        'Suppose training vouchers are assigned by lottery. The first stage measures the effect of receiving a voucher on participation. The reduced form measures the effect of receiving a voucher on the outcome. The Wald estimate divides the reduced form by the first stage.',
        'When the first stage is close to zero relative to its SE, a small sampling change in that denominator can produce a large change in the ratio. With one excluded instrument, the first-stage F equals the square of its t-statistic. The course uses F > 10 as a screening rule. Independence and exclusion still need their own arguments. See Instrumental Variables, slides 63–67.'
      ],
      question:'In a training trial, voucher assignment raises participation by 0.15 (SE 0.05) and mean skills scores by 1.8 points. Enter the Wald estimate and the single-instrument first-stage F.',
      fields:[{label:'Wald estimate (score points)',value:12},{label:'First-stage F',value:9}],
      written:'Suppose the first-stage SE were 0.025 with both coefficient estimates unchanged. Recalculate F. Explain what changes for the weak-instrument diagnosis and whether that establishes exclusion if the voucher also gives access to free study notes.',
      hint:'Use participation shares consistently. Compare (0.15 / SE)² across the two cases.',
      solution:['The Wald estimate is 1.8 / 0.15 = 12 score points. In the original trial t = 0.15 / 0.05 = 3 and F = 9, below the course’s rule of thumb. The estimated ratio can be sensitive to noise in take-up, and conventional normal intervals may have poor coverage.','At SE 0.025, t = 6 and F = 36. The stronger first-stage evidence reduces the weak-instrument concern. The Wald point estimate stays at 12. If the study notes improve scores directly, exclusion fails under either first-stage SE.']
    }
  );

  const figures=window.courseFigures ||= {};
  const ink='#27414f',teal='#146b68',rust='#a64c30',light='#b8c8cc';
  function el(tag,text){
    const item=document.createElement(tag);
    if(text!==undefined)item.textContent=text;
    return item;
  }
  function vector(tag,attrs,content){
    const item=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [name,value] of Object.entries(attrs))item.setAttribute(name,value);
    if(content!==undefined)item.textContent=content;
    return item;
  }
  function segment(chart,x1,y1,x2,y2,stroke,width=1.3,dash=''){
    chart.append(vector('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash}));
  }
  function tag(chart,x,y,words,anchor='middle',size=13){
    chart.append(vector('text',{x,y,fill:ink,'text-anchor':anchor,'font-size':size},words));
  }
  function controlLab(intro,name,min,max,value,step,draw){
    const section=el('div'),control=el('input'),label=el('label'),out=el('output');
    label.className='fig-range';control.type='range';control.setAttribute('aria-label',name);
    Object.assign(control,{min:String(min),max:String(max),value:String(value),step:String(step)});
    label.append(el('span',name),out,control);
    const chart=vector('svg',{role:'img',viewBox:'0 0 440 255'});
    const report=el('p');report.setAttribute('aria-live','polite');
    section.append(el('p',intro),label,chart,report);
    function update(){
      chart.replaceChildren();
      const {display,description}=draw(chart,Number(control.value));
      out.textContent=display;report.textContent=description;chart.setAttribute('aria-label',description);
    }
    control.addEventListener('input',update);update();return section;
  }
  const fmt=(value,places=2)=>Number(value.toFixed(places)).toString().replace('-','−');
  function jointFigure(){
    return controlLab('Both estimated slopes equal 1.2, each with SE 1. The shaded ellipse is their large-sample 95% joint confidence region. Move the correlation between the estimates. Does the region still cover the point where both slopes are zero?', 'Correlation between estimated slopes',-.8,.8,-.75,.05,(chart,rho)=>{
      const x=v=>64+(v+2)*54,y=v=>184-(v+2)*26;
      const points=[];
      for(let i=0;i<=120;i++){
        const angle=2*Math.PI*i/120, a=Math.sqrt(5.99)*Math.cos(angle), b=Math.sqrt(5.99)*Math.sin(angle);
        points.push(x(1.2+a)+','+y(1.2+rho*a+Math.sqrt(1-rho*rho)*b));
      }
      chart.append(vector('polygon',{points:points.join(' '),fill:'#d0e9e4',stroke:teal,'stroke-width':2}));
      segment(chart,x(-2),y(0),x(4),y(0),light);segment(chart,x(0),y(-2),x(0),y(4),light);
      for(const v of [-2,0,2,4]){tag(chart,x(v),205,fmt(v));tag(chart,49,y(v)+4,fmt(v),'end');}
      tag(chart,64,16,'Print slope','start');tag(chart,226,228,'Online slope');
      chart.append(vector('circle',{cx:x(1.2),cy:y(1.2),r:4.5,fill:teal}));
      const ox=x(0),oy=y(0);
      segment(chart,ox-5,oy-5,ox+5,oy+5,rust,2.5);segment(chart,ox-5,oy+5,ox+5,oy-5,rust,2.5);
      tag(chart,218,248,'Dot = estimates     × = joint null', 'middle',13);
      const w=2*1.2**2/(1+rho),reject=w>5.99;
      return {display:fmt(rho),description:'Both individual t-statistics stay at 1.2. W = '+fmt(w)+' versus the two-restriction cutoff 5.99. The origin lies '+(reject?'outside':'inside')+' the ellipse, so the joint test '+(reject?'rejects':'fails to reject')+' at 5%.'};
    });
  }
  jointFigure.title='Can the joint confidence region exclude zero?';figures[jointTitle]=jointFigure;

  function errorFigure(){
    return controlLab('Eight buildings have centred true thickness −3, −1, 1 or 3 cm, with two buildings at each value. Give the pair opposite reading errors of the same size. The dotted line uses true thickness. The solid line fits heating use to the recorded thickness on the horizontal axis.', 'Size of the reading error (cm)',0,4,2,1,(chart,a)=>{
      const x=v=>218+23*v,y=v=>188-10*(v-3), beta=-2*5/(5+a*a);
      segment(chart,x(-7),y(3),x(7),y(3),light);segment(chart,x(0),y(3),x(0),y(17),light);
      for(const v of [-6,-3,0,3,6])tag(chart,x(v),211,fmt(v));
      for(const v of [4,10,16])tag(chart,46,y(v)+4,fmt(v),'end');
      tag(chart,58,23,'Daily heating use (kWh)','start');tag(chart,220,238,'Recorded thickness minus the reference (cm)');
      segment(chart,x(-3),y(16),x(3),y(4),rust,2.7,'5 4');
      const span=3+a;
      segment(chart,x(-span),y(10-beta*span),x(span),y(10+beta*span),teal,2.5);
      for(const t of [-3,-1,1,3])for(const sign of [-1,1])chart.append(vector('circle',{cx:x(t+sign*a),cy:y(10-2*t),r:4.2,fill:'#264954',stroke:'white','stroke-width':1}));
      return {display:fmt(a)+' cm',description:'The reading error moves each observation horizontally. True variance is 5 cm² and reading-error variance is '+fmt(a*a)+' cm². Reliability = 5 / '+fmt(5+a*a)+' = '+fmt(5/(5+a*a))+'. The fitted slope is '+fmt(beta)+' kWh per cm; the true slope is −2.'};
    });
  }
  errorFigure.title='Move the readings and refit the line';figures[errorTitle]=errorFigure;

  function weakFigure(){
    return controlLab('Hold the reduced-form gain at 1.2 score points and the first-stage SE at 4 percentage points. Vary the estimated gap in participation. Each point on the curve is the ratio for a different estimated first stage with the same reduced form.', 'Estimated participation gap (percentage points)',2,40,12,1,(chart,pp)=>{
      const x=v=>51+v*8.8,y=v=>194-v*2.4,ratio=120/pp, f=(pp/4)**2;
      segment(chart,x(0),y(0),x(40),y(0),light);segment(chart,x(0),y(0),x(0),y(62),light);
      for(const v of [0,10,20,30,40])tag(chart,x(v),214,fmt(v));
      for(const v of [0,20,40,60])tag(chart,43,y(v)+4,fmt(v),'end');
      tag(chart,52,25,'Wald estimate (score points)','start');tag(chart,224,241,'Estimated participation gap (percentage points)');
      const points=[];
      for(let j=4;j<=80;j++){const g=j/2;points.push(x(g)+','+y(120/g));}
      chart.append(vector('polyline',{points:points.join(' '),fill:'none',stroke:teal,'stroke-width':2.7}));
      segment(chart,x(pp),y(0),x(pp),y(ratio),rust,1.7,'4 3');
      chart.append(vector('circle',{cx:x(pp),cy:y(ratio),r:5,fill:rust}));
      return {display:fmt(pp)+' pp',description:'Participation rises by '+fmt(pp/100)+' as a share. Wald estimate = 1.2 / '+fmt(pp/100)+' = '+fmt(ratio)+' score points. First-stage t = '+fmt(pp/4)+' and F = '+fmt(f)+'. This '+(f>10?'passes':'falls below')+' the F > 10 screening rule.'};
    });
  }
  weakFigure.title='Change the denominator of the Wald estimate';figures[weakTitle]=weakFigure;
})();
