(() => {
  'use strict';
  const plot=document.getElementById('normal-plot');
  const meanInput=document.getElementById('normal-mean'), sdInput=document.getElementById('normal-sd');
  const meanOutput=document.getElementById('normal-mean-value'), sdOutput=document.getElementById('normal-sd-value');
  const coverage=document.getElementById('normal-coverage');
  const format=v=>String(Number(v.toFixed(2))).replace('-','−');
  const left=41,right=427,floor=132,top=15, xmin=-12,xmax=12,ymax=0.56;
  const X=v=>left+(right-left)*(v-xmin)/(xmax-xmin);
  const Y=v=>floor-(floor-top)*v/ymax;
  function svg(parent,name,attrs,value){
    const n=document.createElementNS('http://www.w3.org/2000/svg',name);
    for(const [key,val] of Object.entries(attrs))n.setAttribute(key,val);
    if(value!==undefined)n.textContent=value;
    parent.append(n);return n;
  }
  const axes=svg(plot,'g',{'aria-hidden':'true'});
  for(const value of [0,.2,.4]){
    const y=Y(value);
    svg(axes,'line',{x1:left,x2:right,y1:y,y2:y,stroke:'#53617a','stroke-width':1});
    svg(axes,'text',{x:left-7,y:y+4,'text-anchor':'end'},format(value));
  }
  for(const value of [-12,-8,-4,0,4,8,12]){
    const x=X(value);svg(axes,'line',{x1:x,x2:x,y1:floor,y2:floor+4,stroke:'#99a7bd'});
    svg(axes,'text',{x,y:floor+19,'text-anchor':'middle'},format(value));
  }
  svg(axes,'text',{x:4,y:10},'Density');
  const fill=svg(plot,'path',{fill:'#79dfd5',opacity:'.30'});
  const centre=svg(plot,'line',{stroke:'#ffd188','stroke-dasharray':'4 3','stroke-width':1.6});
  const curve=svg(plot,'path',{fill:'none',stroke:'#93e7df','stroke-width':2.5});
  function draw(){
    const mu=Number(meanInput.value), sigma=Number(sdInput.value);
    const density=x=>Math.exp(-.5*((x-mu)/sigma)**2)/(sigma*Math.sqrt(2*Math.PI));
    function segment(from,to,n){
      return Array.from({length:n+1},(_,i)=>{
        const value=from+(to-from)*i/n;
        return (i?'L':'M')+X(value).toFixed(2)+' '+Y(density(value)).toFixed(2);
      }).join(' ');
    }
    curve.setAttribute('d',segment(xmin,xmax,240));
    fill.setAttribute('d',segment(mu-sigma,mu+sigma,72)+' L'+X(mu+sigma)+' '+floor+' L'+X(mu-sigma)+' '+floor+' Z');
    centre.setAttribute('x1',X(mu));centre.setAttribute('x2',X(mu));centre.setAttribute('y1',Y(density(mu)));centre.setAttribute('y2',floor);
    meanOutput.value=format(mu);sdOutput.value=format(sigma);
    const interval=format(mu-sigma)+' to '+format(mu+sigma);
    coverage.textContent='The shaded area from '+interval+' covers one standard deviation either side of the mean, about 68.3% of the probability.';
    plot.setAttribute('aria-label','Normal density, mean '+format(mu)+', standard deviation '+format(sigma)+'. The shaded interval is '+interval+'.');
  }
  meanInput.addEventListener('input',draw);sdInput.addEventListener('input',draw);draw();
})();
