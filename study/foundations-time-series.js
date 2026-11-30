(() => {
  'use strict';

  const steps = [
    {
      title:'Which quarter does this growth rate describe?',
      body:[
        'A price index and nominal sales can both rise while the quantity sold changes very little. Divide nominal sales by the price index to obtain a real sales index. In logs, division becomes subtraction. Subtract the change in log prices from the change in log nominal sales.',
        'For two adjacent quarters, multiply the resulting log change by 100 for approximate quarterly percentage growth. Multiplying by 400 expresses that quarter’s pace at an annual rate. A realised four-quarter change uses four successive quarters.',
        'Course reading: Time Series (7TS), PDF pp. 5–6 and 31–32.'
      ],
      question:'Quarterly log nominal sales rise by 0.030 and the log price index rises by 0.018. Calculate log real-sales growth using the quarterly and annualised percentage conventions.',
      fields:[{label:'Quarterly growth (%)',value:1.2,tolerance:.01},{label:'Annualised growth (%)',value:4.8,tolerance:.01}],
      written:'A newspaper says real sales rose by 4.8% over the past year. What additional observations would you need to support that claim?',
      hint:'Start with Δln(real) = Δln(nominal) − Δln(price index). Check which dates the inputs compare.',
      solution:['The real log change is 0.030 − 0.018 = 0.012. Quarterly log growth is 100 × 0.012 = 1.2%. The annualised log rate is 400 × 0.012 = 4.8%. These log rates approximate ordinary percentage growth.','The inputs compare just two adjacent quarters. To measure growth over the past year, compare the current real sales index with the index four quarters earlier, or add the four quarterly real log changes. A single quarter’s pace could speed up or slow down.']
    },
    {
      title:'Why can a random walk have a constant mean and still wander?',
      body:[
        'Weak stationarity asks three questions about a series. Is its mean constant? Is its variance finite and constant? Does covariance between two observations depend only on the distance between their dates?',
        'Start a price index at a known value and add a fresh, independent, mean-zero shock every period. The expected price stays at the starting value. Each new shock adds uncertainty to the level and remains in every later price. Taking a first difference isolates the latest shock.',
        'Course reading: Time Series (7TS), PDF pp. 11–16 and 41–42.'
      ],
      question:'Let P₀ = 80 and Pₜ = Pₜ₋₁ + eₜ. The independent shocks have mean zero and variance 4. Find the two level variances and the variance of the change from week 7 to week 8.',
      fields:[{label:'Var(P₃)',value:12},{label:'Var(P₈)',value:32},{label:'Var(P₈ − P₇)',value:4}],
      written:'A trader says that because the expected price is 80 every week, prices are stationary. Evaluate that argument for the levels and for first differences.',
      hint:'Expand Pₜ into its initial value plus the first t shocks. Independent shocks have zero covariance.',
      solution:['Var(P₃) = 3 × 4 = 12 and Var(P₈) = 8 × 4 = 32. Subtraction cancels the first seven shocks, so P₈ − P₇ = e₈ and its variance is 4.','The expected level is always 80, yet its variance grows with the date. This violates weak stationarity. The differences have constant mean zero, constant variance 4 and zero autocovariance at every nonzero lag. They are weakly stationary.']
    },
    {
      title:'How does serial correlation change inference?',
      body:[
        'A shock to demand can affect several consecutive weeks. Then adjacent observations may carry overlapping information about a regression slope. A standard error computed as if the observations were independent can misstate the uncertainty.',
        'For a stationary, weakly dependent regression with the required exogeneity and moment conditions, a heteroskedasticity and autocorrelation consistent (HAC) standard error allows for dependence across dates. Switching the covariance estimator leaves the fitted OLS slope in place. The size and direction of the SE change depend on the data.',
        'Course reading: Time Series (7TS), PDF pp. 28–30 and 34–35.'
      ],
      question:'A city estimates a slope of −0.75 for last month’s fare change in a passenger-growth regression. The ordinary SE is 0.25 and the HAC SE is 0.50. Using the HAC SE and a two-sided critical value of 2, test a zero slope and construct the approximate 95% interval.',
      fields:[{label:'Signed HAC test statistic',value:-1.5},{label:'Lower endpoint',value:-1.75},{label:'Upper endpoint',value:.25}],
      written:'Would the 5% decision change if you used the ordinary SE? Explain which part of the calculation changed and whether HAC would resolve a fare change chosen in response to anticipated demand.',
      hint:'Divide the original slope by the relevant SE for the test. For the interval, add and subtract two HAC standard errors.',
      solution:['The HAC statistic is −0.75 / 0.50 = −1.5. The interval is −0.75 ± 2 × 0.50 = [−1.75, 0.25], which contains zero. The two-sided test fails to reject. With the ordinary SE, t = −3 and the test would reject.','The estimated slope uses the same observations and regression in both cases. HAC changes the estimated variance used for inference. If fare changes respond to anticipated demand captured in the regression error, exogeneity is threatened. Changing the SE cannot remove that source of bias.']
    },
    {
      title:'What information is available when you forecast?',
      body:[
        'To forecast next quarter, freeze the information set at today’s date. Estimate the model using the observations available by then, record the forecast, advance one quarter and repeat. This reproduces the sequence of decisions a forecaster could actually have made.',
        'Forecast error is actual minus forecast. Mean squared forecast error (MSFE) averages squared errors across the same evaluation quarters. Its square root (RMSFE) is measured in the units of the outcome. Extra predictors can improve in-sample fit and still make future forecasts less accurate.',
        'Course reading: Time Series (7TS), PDF pp. 31–35.'
      ],
      table:{headers:['Quarter','Actual growth (%)','AR forecast (%)','ADL forecast (%)'],rows:[['Q1',2,1,2],['Q2',0,1,2],['Q3',1,1,2],['Q4',3,3,2]]},
      question:'Both models were re-estimated before each forecast, using only information then available. The ADL has higher adjusted R² on the training data. Calculate the MSFE for each model on these four quarters.',
      fields:[{label:'AR MSFE (percentage points squared)',value:.5},{label:'ADL MSFE (percentage points squared)',value:1.5}],
      written:'Choose a model for forecasting from these results. Another analyst fits each model to the entire sample before predicting past quarters. Explain how that affects the comparison.',
      hint:'The AR’s errors are 1, −1, 0 and 0 percentage points. Square each error before averaging.',
      solution:['The AR’s squared errors sum to 2, so MSFE = 2 / 4 = 0.5. The ADL’s errors are 0, −2, −1 and 1, giving MSFE = (0 + 4 + 1 + 1) / 4 = 1.5.','For these evaluation quarters and squared-error loss, the AR performs better. A higher training adjusted R² answers a different question. Fitting to the entire sample lets later outcomes influence earlier fitted coefficients. Those earlier predictions no longer reproduce forecasts attainable at the time. Four evaluation quarters also provide limited evidence about future performance.']
    },
    {
      title:'Which critical value belongs to a unit-root test?',
      body:[
        'A Dickey–Fuller regression uses ΔYₜ as the outcome and Yₜ₋₁ as a regressor. If the autoregressive coefficient in levels is ρ, the coefficient on the lagged level in this regression is γ = ρ − 1. A unit root corresponds to γ = 0. The stationary alternative in the usual test points to the left.',
        'Under the null the lagged level is nonstationary, which changes the reference distribution of its t-statistic. Use the Dickey–Fuller cutoff reported for the specification you fitted. Including a time trend can change that cutoff.',
        'Course reading: Time Series (7TS), PDF pp. 43–45 and 51–52.'
      ],
      table:{headers:['Series tested','Terms in test regression','DF statistic','Reported 5% DF cutoff'],rows:[['Log rents','Intercept and time trend','−3.10','−3.41'],['Change in log rents','Intercept','−3.10','−2.86']]},
      question:'The two regressions happen to give the same statistic. Which conclusions do their own 5% cutoffs support?',
      choices:['Reject the unit-root null for both because both statistics are below −2.','Fail to reject for log rents and reject for their first difference.','Reject for log rents and fail to reject for their first difference.'],
      answer:1,feedback:['Under a unit root the usual normal cutoff does not calibrate the rejection probability.',null,'Check the sign carefully. The more negative side of each reported cutoff is the rejection region.'],
      written:'Explain why a common statistic can yield different decisions and what the pair of results suggests about the order of integration.',
      hint:'For a left-tailed test, compare the statistic with each row’s own cutoff. On a number line −3.10 is to the right of −3.41.',
      solution:['For log rents, −3.10 > −3.41, so fail to reject. For the change in log rents, −3.10 < −2.86, so reject. The deterministic terms differ across the two regressions and so do their reference distributions.','The pattern is consistent with an I(1) log level and a stationary first difference under the maintained specifications. A failure to reject in levels alone cannot establish a unit root.']
    },
    {
      title:'When do two prices share a long-run relation?',
      body:[
        'Two I(1) series can drift together in a short sample by chance. To ask whether there is a stable long-run relation, inspect the deviation between the observed outcome and the proposed combination of the series.',
        'If a combination removes the stochastic trend and leaves a stationary series, the original series are cointegrated. A high R² in levels cannot establish this. For estimated residuals, a formal unit-root check uses a residual-based cointegration test and its appropriate critical values.',
        'Course reading: Time Series (7TS), PDF pp. 46–50.'
      ],
      question:'A wholesale price Wₜ is I(1). The retail price obeys Rₜ = 6 + 2Wₜ + uₜ, where uₜ is stationary and independent of Wₜ. An analyst computes Rₜ − bWₜ. Which value of b removes the stochastic trend?',
      fields:[{label:'Coefficient b',value:2}],
      written:'For b = 1 and then b = 2, write the spread as a function of Wₜ and uₜ. Explain whether the remaining spread is stationary and what this can tell you about causality.',
      hint:'Collect the coefficient on Wₜ when subtracting bWₜ. A nonzero multiple of the random trend remains unless that coefficient is zero.',
      solution:['Rₜ − bWₜ = 6 + (2 − b)Wₜ + uₜ. With b = 1, the spread contains Wₜ, so it is I(1). With b = 2, only 6 + uₜ remains. It is stationary around 6.','The stable spread establishes cointegration in this model. A long-run relation by itself gives no direction of causality: common costs can drive both prices. For actual data, economic reasoning and a suitable residual-based test can support a cointegration interpretation.']
    }
  ];
  window.FOUNDATIONS.steps.push(...steps.map((s,i)=>({...s, section:'Time series', id:11+i})));

  const figures = window.courseFigures ||= {};
  const ink='#31475c', teal='#146a69', rust='#914a28', grey='#abbdbc';
  const fmt=(n,d=2)=>Number(n.toFixed(d)).toString().replace('-','−');
  function el(tag,value){
    const e=document.createElement(tag);
    if(value!==undefined)e.textContent=value;
    return e;
  }
  function svg(tag,attrs,text){
    const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));
    if(text!==undefined)e.textContent=text;
    return e;
  }
  function lab(n,title,instruction,make){
    const factory=()=>{
      const box=el('div'),controls=el('div'),plot=svg('svg',{viewBox:'0 0 408 186',role:'img'}),result=el('p');
      controls.style.cssText='display:flex;align-items:end;flex-wrap:wrap;gap:10px 16px;margin:8px 0';
      result.setAttribute('aria-live','polite');box.append(el('p',instruction),controls,plot,result);
      const draw=make(controls,plot,result);
      controls.addEventListener('input',draw);controls.addEventListener('change',draw);draw();return box;
    };
    factory.title=title;figures['b1-'+n]=factory;
  }
  function select(parent,name,options){
    const label=el('label',name+' '),input=el('select');
    for(const [id,caption] of options){const opt=el('option',caption);opt.value=id;input.append(opt);}
    label.append(input);parent.append(label);return input;
  }
  function range(parent,name,min,max,step,initial){
    const wrap=el('label'),out=el('output'),input=el('input');wrap.className='fig-range';
    input.type='range';Object.assign(input,{min,max,step,value:initial});input.setAttribute('aria-label',name);
    const refresh=()=>{out.textContent=fmt(+input.value);};
    input.addEventListener('input',refresh);refresh();wrap.append(el('span',name),out,input);parent.append(wrap);return input;
  }
  function line(plot,x1,y1,x2,y2,stroke=grey,width=1,dash=''){
    plot.append(svg('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash}));
  }
  function label(plot,x,y,text,anchor='middle',fill=ink,size=13){
    plot.append(svg('text',{x,y,'text-anchor':anchor,fill,'font-size':size},text));
  }
  function summary(plot,out,text){out.textContent=text;plot.setAttribute('aria-label',text);}
  function paths(plot,{points,min,max,ticks,unit,xLabel,xTicks,zero=0}){
    plot.replaceChildren();const left=47,right=388,top=27,bottom=141;
    const X=t=>left+(right-left)*t/(points.length-1),Y=v=>bottom-(bottom-top)*(v-min)/(max-min);
    label(plot,left,16,unit,'start');
    for(const v of ticks){line(plot,left,Y(v),right,Y(v),'#d0dddc',v===zero?1.8:1);label(plot,left-7,Y(v)+4,fmt(v),'end');}
    for(const [t,str] of xTicks)label(plot,X(t),159,str);
    label(plot,(left+right)/2,181,xLabel);
    plot.append(svg('polyline',{points:points.map((v,i)=>X(i)+','+Y(v)).join(' '),fill:'none',stroke:teal,'stroke-width':3,'stroke-linejoin':'round'}));
    if(points.length<12)points.forEach((v,i)=>plot.append(svg('circle',{cx:X(i),cy:Y(v),r:4,fill:teal})));
  }

  lab(10,'Separate price growth from real growth','Keep nominal log sales growth at 2% this quarter. Change the price growth and compare the bars on one scale.',(c,p,out)=>{
    const price=range(c,'Quarterly price growth (log %)',0,4,.25,1);
    return ()=>{
      const inflation=+price.value,real=2-inflation;
      const X=v=>254+v*31;p.replaceChildren();
      line(p,X(0),17,X(0),138,ink,1);
      for(const [i,[name,v,color]] of [['Nominal',2,ink],['Prices',inflation,rust],['Real',real,teal]].entries()){
        const y=29+39*i;label(p,6,y+5,name,'start');line(p,X(0),y,X(v),y,color,9);p.append(svg('circle',{cx:X(v),cy:y,r:4.5,fill:color}));
      }
      for(const tick of [-2,-1,0,1,2,3,4])label(p,X(tick),156,fmt(tick));label(p,215,180,'Quarterly log growth (%)');
      summary(p,out,'Real growth this quarter is '+fmt(2)+' − '+fmt(inflation)+' = '+fmt(real)+' log %. At that same pace, annualised growth is '+fmt(4*real)+' log %.');
    };
  });
  lab(11,'Compare uncertainty in a price and its change','Choose the quantity to plot across weeks. The chart shows its theoretical variance across repeated price histories.',(c,p,out)=>{
    const target=select(c,'Plot',[['level','Price level'],['change','Weekly change']]);
    const variance=select(c,'Shock variance',[['1','1'],['4','4'],['9','9']]);variance.value='4';
    return ()=>{
      const level=target.value==='level',v=+variance.value;
      const pts=Array.from({length:8},(_,i)=>level?(i+1)*v:v);
      paths(p,{points:pts,min:0,max:8*v,ticks:[0,2*v,4*v,6*v,8*v],unit:'Variance (price units squared)',xLabel:'Week',xTicks:[[0,'1'],[2,'3'],[4,'5'],[7,'8']]});
      summary(p,out,level?'Week 1 includes one shock and week 8 includes eight. Level variance increases from '+fmt(v)+' to '+fmt(8*v)+'.':'Each weekly change contains exactly one shock, so the variance is '+fmt(v)+' every week.');
    };
  });
  lab(12,'Keep the slope and change its standard error','A regression gives a slope of 0.60. Select the reported uncertainty measure. The solid segment is the approximate 95% interval, using a critical value of 2.',(c,p,out)=>{
    const se=select(c,'Standard error',[['0.2','Ordinary SE · 0.20'],['0.4','HAC SE · 0.40']]);
    return ()=>{
      const s=+se.value,b=.6,l=b-2*s,h=b+2*s,X=v=>40+(v+.5)*330/2;
      p.replaceChildren();line(p,40,112,370,112);
      for(const v of [-.5,0,.5,1,1.5]){line(p,X(v),108,X(v),117);label(p,X(v),136,fmt(v));}
      line(p,X(0),27,X(0),111,rust,2,'4 4');label(p,X(0),21,'Null = 0','middle',rust);
      line(p,X(l),70,X(h),70,teal,5);[l,h].forEach(v=>{line(p,X(v),61,X(v),79,teal,2);label(p,X(v),96,fmt(v));});
      p.append(svg('circle',{cx:X(b),cy:70,r:5,fill:ink}));label(p,X(b),52,'Slope 0.60');
      label(p,205,169,'Regression slope');
      summary(p,out,'t = 0.60 / '+fmt(s)+' = '+fmt(b/s)+'. Interval ['+fmt(l)+', '+fmt(h)+']. '+(l>0?'It excludes zero.':'It includes zero.'));
    };
  });
  lab(13,'Reveal the next forecast error','Two models forecast the same four quarters from information available before each quarter. Advance the evaluation date to accumulate their squared errors.',(c,p,out)=>{
    const period=range(c,'Quarters evaluated',1,4,1,1);
    const actual=[1,2,1,3],a=[1,1,2,2],b=[0,2,3,1];
    return ()=>{
      const n=+period.value;
      const squared=(f,i)=>Math.pow(actual[i]-f[i],2);
      const total=f=>f.slice(0,n).reduce((acc,_,i)=>acc+squared(f,i),0);
      p.replaceChildren();label(p,26,18,'Squared error (percentage points squared)','start');
      const Y=v=>134-22*v;for(const v of [0,2,4]){line(p,46,Y(v),388,Y(v));label(p,36,Y(v)+5,String(v),'end');}
      for(let i=0;i<4;i++){
        const x=76+i*81;label(p,x+7,153,'Q'+(i+1));
        if(i>=n)continue;
        [[a,-5,teal],[b,11,rust]].forEach(([f,dx,color])=>{
          const v=squared(f,i);line(p,x+dx,Y(0),x+dx,Y(v),color,9);p.append(svg('circle',{cx:x+dx,cy:Y(v),r:4.5,fill:color}));
        });
      }
      label(p,58,180,'AR · left bar','start',teal);label(p,214,180,'ADL · right bar','start',rust);
      summary(p,out,'Q'+n+' actual = '+actual[n-1]+'%. AR forecast = '+a[n-1]+'%, ADL forecast = '+b[n-1]+'%. Over '+n+' quarter'+(n===1?'':'s')+', AR MSFE = '+fmt(total(a)/n)+' and ADL MSFE = '+fmt(total(b)/n)+'.');
    };
  });
  lab(14,'Move the statistic across the rejection cutoff','The shaded region is the left-tail rejection region. Choose the deterministic terms and move the observed DF statistic.',(c,p,out)=>{
    const spec=select(c,'Deterministic terms',[['-2.86','Intercept'],['-3.41','Intercept and trend']]);
    const stat=range(c,'Observed DF statistic',-4.5,-1,.05,-3.1);
    return ()=>{
      const t=+stat.value,k=+spec.value,X=v=>35+(v+5)*335/5;
      p.replaceChildren();p.append(svg('rect',{x:35,y:45,width:X(k)-35,height:60,fill:'#c8e4dc'}));
      line(p,35,106,370,106);for(const v of [-5,-4,-3,-2,-1,0]){line(p,X(v),106,X(v),113);label(p,X(v),131,fmt(v));}
      line(p,X(k),40,X(k),106,teal,2);label(p,X(k),29,'Cutoff '+fmt(k),'middle',teal);
      line(p,X(t),74,X(t),113,rust,2);p.append(svg('circle',{cx:X(t),cy:74,r:5,fill:rust}));
      label(p,208,162,'Dickey–Fuller statistic');
      summary(p,out,'Observed '+fmt(t)+'. The 5% cutoff is '+fmt(k)+'. '+(t<=k?'Reject the unit-root null.':'Fail to reject the unit-root null.'));
    };
  });
  lab(15,'Remove the shared stochastic trend','W measures the wholesale price relative to its starting value. It follows a random walk from zero. R = 4 + 1.5W + u, where u is stationary noise. Select a weight to plot R − bW for one simulated history.',(c,p,out)=>{
    const weight=select(c,'Weight b on wholesale price',[['1','1.0'],['1.5','1.5'],['2','2.0']]);
    function uniform(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
    const shock=uniform(104),noise=uniform(76);
    let w=0;
    const levels=Array.from({length:36},()=>{w+=shock()<.5?-1:1;return [w,noise()-.5];});
    return ()=>{
      const b=+weight.value,pts=levels.map(([wholesale,u])=>4+(1.5-b)*wholesale+u);
      const span=Math.ceil(.5*Math.max(...levels.map(([v])=>Math.abs(v)))+.5);
      paths(p,{points:pts,min:4-span,max:4+span,ticks:[4-span,4,4+span],unit:'Price spread',xLabel:'Period',xTicks:[[0,'1'],[11,'12'],[23,'24'],[35,'36']],zero:4});
      summary(p,out,b===1.5?'R − 1.5W = 4 + u. The spread fluctuates around 4. The model’s stationarity assumption for u establishes cointegration.':'The spread contains '+fmt(1.5-b)+' × W. It retains a nonzero share of the random walk, even if this particular stretch appears stable.');
    };
  });
})();
