/* Delivery Health Check engine. Reads window.DHC_MODEL (model.js). Nothing is sent anywhere. */
(function(){
var M=window.DHC_MODEL,root=document.getElementById("dhc");if(!M||!root)return;
var cats=M.categories,ans={},step=-1;/* -1 intro, 0..n-1 categories, n results */
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function total(){var n=0;cats.forEach(function(c){n+=c.items.length});return n}
function key(ci,ii){return ci+"-"+ii}
function catDone(ci){return cats[ci].items.every(function(_,ii){return ans[key(ci,ii)]!==undefined})}
function pct(ci){var s=0,max=cats[ci].items.length*3;cats[ci].items.forEach(function(_,ii){s+=ans[key(ci,ii)]||0});return Math.round(s/max*100)}
function band(p){for(var i=0;i<M.bands.length;i++)if(p<=M.bands[i].max)return M.bands[i];return M.bands[M.bands.length-1]}
function overall(){var s=0;cats.forEach(function(_,i){s+=pct(i)});return Math.round(s/cats.length)}
function render(){root.textContent="";
  if(step<0)return intro();if(step>=cats.length)return results();return question()}
function go(n){step=n;render();var t=document.getElementById("dhc-top");if(t)t.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}
function progress(){var w=el("div","dhc-prog");var bar=el("i");var b=el("b");b.style.width=(Math.max(step,0)/cats.length*100)+"%";bar.appendChild(b);w.appendChild(bar);
  w.appendChild(el("span","dhc-prog-t",step<cats.length?"Area "+(step+1)+" of "+cats.length:"Results"));return w}
function intro(){var c=el("div","dhc-card");
  c.appendChild(el("p","dhc-kicker","Before you start"));
  c.appendChild(el("h2",null,"How this works"));
  var ul=el("ul","dhc-points");
  ["I ask "+total()+" statements across "+cats.length+" areas where delivery most often goes wrong. It takes about 8 minutes.",
   "For each statement, choose how true it is for this project today: not true, less than 50% true, mostly true, or fully true. Answer for the project as it is, not as it should be.",
   "You get a score per area, your three priorities, and one concrete next step for each. A score is a conversation starter, not a verdict.",
   "Everything stays in your browser. Nothing is stored or sent anywhere."].forEach(function(t){ul.appendChild(el("li",null,t))});
  c.appendChild(ul);
  var b=el("button","btn","Start the check");b.type="button";b.onclick=function(){go(0)};c.appendChild(b);
  root.appendChild(c)}
function question(){var ci=step,cat=cats[ci];root.appendChild(progress());
  var c=el("div","dhc-card");
  c.appendChild(el("p","dhc-kicker",cat.pmbok));
  c.appendChild(el("h2",null,cat.name));
  c.appendChild(el("p","dhc-why",cat.why));
  cat.items.forEach(function(it,ii){
    var fs=el("fieldset","dhc-q"),lg=el("legend",null,it.t);fs.appendChild(lg);
    var row=el("div","dhc-scale");
    M.scale.forEach(function(s){
      var id="q"+ci+"_"+ii+"_"+s.v,lab=el("label");lab.setAttribute("for",id);
      var r=el("input");r.type="radio";r.name="q"+ci+"_"+ii;r.id=id;r.value=s.v;
      if(ans[key(ci,ii)]===s.v)r.checked=true;
      r.onchange=function(){ans[key(ci,ii)]=s.v;nextBtn.disabled=!catDone(ci);hint.hidden=catDone(ci)};
      lab.appendChild(r);lab.appendChild(el("span",null,s.label));row.appendChild(lab)});
    fs.appendChild(row);c.appendChild(fs)});
  var nav=el("div","dhc-nav");
  var back=el("button","btn btn-ghost","Back");back.type="button";back.onclick=function(){go(ci-1<0?-1:ci-1)};
  var nextBtn=el("button","btn",ci===cats.length-1?"See my results":"Next area");nextBtn.type="button";nextBtn.disabled=!catDone(ci);nextBtn.onclick=function(){go(ci+1)};
  nav.appendChild(back);nav.appendChild(nextBtn);c.appendChild(nav);
  var hint=el("p","dhc-hint","Answer all four statements to continue.");hint.hidden=catDone(ci);c.appendChild(hint);
  root.appendChild(c)}
function radar(){var n=cats.length,S=320,cx=S/2,cy=S/2,R=112,ns="http://www.w3.org/2000/svg";
  function p(i,f){var a=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(a)*R*f,cy+Math.sin(a)*R*f]}
  var svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 "+S+" "+S);svg.setAttribute("class","dhc-radar");svg.setAttribute("role","img");
  svg.setAttribute("aria-label","Radar chart of your scores by area");
  [.25,.5,.75,1].forEach(function(f){var pl=document.createElementNS(ns,"polygon");pl.setAttribute("points",cats.map(function(_,i){return p(i,f).join(",")}).join(" "));pl.setAttribute("class","grid");svg.appendChild(pl)});
  cats.forEach(function(_,i){var q=p(i,1),l=document.createElementNS(ns,"line");l.setAttribute("x1",cx);l.setAttribute("y1",cy);l.setAttribute("x2",q[0]);l.setAttribute("y2",q[1]);l.setAttribute("class","grid");svg.appendChild(l)});
  var d=document.createElementNS(ns,"polygon");d.setAttribute("points",cats.map(function(_,i){return p(i,pct(i)/100).join(",")}).join(" "));d.setAttribute("class","area");svg.appendChild(d);
  cats.forEach(function(_,i){var q=p(i,pct(i)/100),c=document.createElementNS(ns,"circle");c.setAttribute("cx",q[0]);c.setAttribute("cy",q[1]);c.setAttribute("r",3.5);c.setAttribute("class","dot");svg.appendChild(c);
    var lq=p(i,1.2),t=document.createElementNS(ns,"text");t.setAttribute("x",lq[0]);t.setAttribute("y",lq[1]+4);t.setAttribute("text-anchor","middle");t.setAttribute("class","lbl");t.textContent=String(i+1);svg.appendChild(t)});
  return svg}
function results(){root.appendChild(progress());
  var o=overall(),ob=band(o);
  var top=el("div","dhc-card dhc-hero");
  var left=el("div");
  left.appendChild(el("p","dhc-kicker","Your delivery health index"));
  var big=el("p","dhc-big");big.appendChild(el("strong",null,String(o)));big.appendChild(el("span",null," / 100"));left.appendChild(big);
  left.appendChild(el("p","dhc-badge dhc-"+ob.key,ob.label));
  left.appendChild(el("p",null,ob.text));
  top.appendChild(left);top.appendChild(radar());root.appendChild(top);
  /* per-area bars */
  var bars=el("div","dhc-card");bars.appendChild(el("h2",null,"Score by area"));
  cats.forEach(function(c,i){var p=pct(i),b=band(p),row=el("div","dhc-row");
    row.appendChild(el("span","dhc-rn",(i+1)+". "+c.name));
    var tr=el("i");var f=el("b","dhc-"+b.key);f.style.width=p+"%";tr.appendChild(f);row.appendChild(tr);
    row.appendChild(el("em",null,p+" · "+b.label));bars.appendChild(row)});
  root.appendChild(bars);
  /* critical gaps */
  var gaps=[];cats.forEach(function(c,ci){c.items.forEach(function(it,ii){if(it.critical&&ans[key(ci,ii)]<=1)gaps.push({c:c,t:it.t,v:ans[key(ci,ii)]})})});
  if(gaps.length){var g=el("div","dhc-card dhc-gaps");g.appendChild(el("h2",null,"Critical gaps"));
    g.appendChild(el("p",null,"These statements matter more than most. When they are not true, projects usually fail quietly: the team carries what an accountable person should carry."));
    var ul=el("ul","dhc-points");gaps.forEach(function(x){var li=el("li");li.appendChild(el("strong",null,x.c.name+": "));li.appendChild(document.createTextNode(x.t));ul.appendChild(li)});g.appendChild(ul);root.appendChild(g)}
  /* priorities */
  var order=cats.map(function(_,i){return i}).sort(function(a,b){return pct(a)-pct(b)||a-b});
  var pr=el("div","dhc-card");pr.appendChild(el("h2",null,"Your three priorities"));
  pr.appendChild(el("p",null,"Start with the lowest scores. One move in each is enough for the next two weeks."));
  order.slice(0,3).forEach(function(i,k){var c=cats[i],p=pct(i),b=band(p),blk=el("div","dhc-pri");
    var h=el("h3");h.appendChild(el("span","dhc-num",String(k+1)));h.appendChild(document.createTextNode(c.name+" "));h.appendChild(el("small","dhc-badge dhc-"+b.key,b.label+" · "+p));blk.appendChild(h);
    blk.appendChild(el("p","dhc-why",c.why));
    var nx=el("p");nx.appendChild(el("strong",null,"Your next step: "));nx.appendChild(document.createTextNode(p<70?c.start:c.strengthen));blk.appendChild(nx);pr.appendChild(blk)});
  root.appendChild(pr);
  /* rest */
  var rest=order.slice(3);if(rest.length){var d=el("details","dhc-card dhc-more");d.appendChild(el("summary",null,"Next steps for the other "+rest.length+" areas"));
    rest.forEach(function(i){var c=cats[i],p=pct(i);var blk=el("div","dhc-pri");blk.appendChild(el("h3",null,c.name+" · "+p));var nx=el("p");nx.appendChild(el("strong",null,"Next step: "));nx.appendChild(document.createTextNode(p<70?c.start:c.strengthen));blk.appendChild(nx);d.appendChild(blk)});root.appendChild(d)}
  /* CTA */
  var cta=el("div","dhc-card dhc-cta");cta.appendChild(el("h2",null,"Want a second pair of eyes on this?"));
  cta.appendChild(el("p",null,"I have led delivery for about 20 years, across Europe, the US and Asia. In a free 20-minute call we can walk through your results and choose the one move that would change the most."));
  var act=el("p","sp-actions");
  var a=el("a","btn","Book a free 20-minute call with me");a.href="https://calendly.com/cristina-liliana-calin/20-min-intro";a.rel="noopener";act.appendChild(a);
  var pb=el("button","btn btn-ghost","Save as PDF / print");pb.type="button";pb.onclick=function(){window.print()};act.appendChild(pb);
  var rb=el("button","btn btn-ghost","Start again");rb.type="button";rb.onclick=function(){ans={};go(-1)};act.appendChild(rb);
  cta.appendChild(act);root.appendChild(cta);
  var nb=el("button","btn btn-ghost dhc-edit","Change my answers");nb.type="button";nb.onclick=function(){go(0)};root.appendChild(nb)}
render();
})();
