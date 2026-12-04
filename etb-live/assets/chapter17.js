/* Extracted from Chapter17.html to keep rawGit previews within output limits. */

/* Original inline script block 1 */
try {
(function(){
  const tabs=Array.from(document.querySelectorAll(".etb-ext-tabs [role=tab]"));
  if(!tabs.length)return;
  function activate(tab,focus){
    tabs.forEach(function(item){
      const selected=item===tab;
      item.setAttribute("aria-selected",String(selected));
      item.tabIndex=selected?0:-1;
      const panel=document.getElementById(item.getAttribute("aria-controls"));
      if(panel)panel.hidden=!selected;
    });
    if(focus)tab.focus();
  }
  tabs.forEach(function(tab,index){
    tab.addEventListener("click",function(){activate(tab,false);});
    tab.addEventListener("keydown",function(event){
      let next=index;
      if(event.key==="ArrowRight")next=(index+1)%tabs.length;
      else if(event.key==="ArrowLeft")next=(index+tabs.length-1)%tabs.length;
      else if(event.key==="Home")next=0;
      else if(event.key==="End")next=tabs.length-1;
      else return;
      event.preventDefault();
      activate(tabs[next],true);
    });
  });
})();



} catch (error) {
  console.error("Chapter 17 script block 1 failed", error);
}
/* Original inline script block 2 */
try {
(function () {
  if (window.ppHost) return; window.ppHost = true;
  var KEY = "pp-frq-open:econ-150-ch17:experimental";
  var LEGACY_KEY = "pp-frq-open:" + location.pathname;
  function wrap() { return document.getElementById("pp-frq-wrap"); }
  function early() { try { if (localStorage.getItem(KEY) === "1" || localStorage.getItem(LEGACY_KEY) === "1") return true; for (var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf("pp-frq-open:")===0&&localStorage.getItem(k)==="1")return true;} } catch (e) {} return false; }
  function setLocked(locked) { var w = wrap(); if (w) w.classList.toggle("pp-frq-locked", locked); }
  function openFrq(shouldScroll) {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    var w = wrap();
    if (w) {
      setLocked(false);
      w.classList.add("practice-frq-available", "practice-frq-open");
      var d=w.querySelector(".pp-frq-dropdown");if(d)d.open=true;
      if (shouldScroll) w.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  var unlocked = false;
  function init() {
    if (early()) openFrq(false); else setLocked(!unlocked);
    var btn = document.getElementById("pp-frq-early");
    if (btn) btn.addEventListener("click", function () { openFrq(true); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  addEventListener("message", function (e) {
    if (e.origin !== location.origin || !e.data) return;
    var d = e.data, frames = document.querySelectorAll("iframe.pp-frame"), mine = null;
    for (var i = 0; i < frames.length; i++) if (frames[i].contentWindow === e.source) mine = frames[i];
    if (!mine) return;
    if (d.kind === "etb-precise-height") { var h = Number(d.height); if (h >= 200 && h < 12000) mine.style.height = (h + 8) + "px"; }
    if (d.kind === "etb-precise-unlock-frq") { unlocked = true; setLocked(false); }
    if (d.kind === "etb-precise-relock-frq") { unlocked = false; setLocked(!early()); }
    if (d.kind === "etb-precise-go-frq" && wrap()) openFrq(true);
  });
})();



} catch (error) {
  console.error("Chapter 17 script block 2 failed", error);
}
/* Original inline script block 3 */
try {
(function () { var pg = document.getElementById('etb-pg'); if (pg) { window.addEventListener('scroll', function () { var d = document.documentElement; var pct = (d.scrollTop || document.body.scrollTop) / ((d.scrollHeight - d.clientHeight) || 1); pg.style.width = Math.min(100, pct * 100) + '%'; }, { passive: true }); } document.querySelectorAll('.etb-flip').forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('flipped'); }); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('flipped'); } }); }); document.querySelectorAll('.etb-ak-item').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); var isOpen = el.classList.contains('ak-open'); document.querySelectorAll('.etb-ak-item.ak-open').forEach(function (a) { a.classList.remove('ak-open'); }); if (!isOpen) el.classList.add('ak-open'); }); }); document.querySelectorAll('[data-tip]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); var isOpen = el.classList.contains('tip-open'); document.querySelectorAll('[data-tip].tip-open').forEach(function (t) { t.classList.remove('tip-open'); }); if (!isOpen) el.classList.add('tip-open'); }); }); document.addEventListener('click', function () { document.querySelectorAll('.etb-ak-item.ak-open').forEach(function (a) { a.classList.remove('ak-open'); }); document.querySelectorAll('[data-tip].tip-open').forEach(function (t) { t.classList.remove('tip-open'); }); }); document.querySelectorAll('.etb-exam').forEach(function (box) { var tabs = box.querySelectorAll('.etb-exam-tab'); var panels = box.querySelectorAll('.etb-exam-panel'); tabs.forEach(function (t) { t.addEventListener('click', function () { var i = t.getAttribute('data-i'); tabs.forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-i') === i); }); panels.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-i') === i); }); }); }); });})();


} catch (error) {
  console.error("Chapter 17 script block 3 failed", error);
}
/* Original inline script block 4 */
try {
(function () { if (window.etbFitPops) return; window.etbFitPops = true; function limits(el) { var b = (el.closest('.etb') || document.documentElement).getBoundingClientRect(); var vw = document.documentElement.clientWidth; return [Math.max(b.left, 0) + 8, Math.min(b.right, vw) - 8]; } function shift(l, r, lim) { if (l < lim[0]) return lim[0] - l; if (r > lim[1]) return Math.max(lim[1] - r, lim[0] - l); return 0; } function fitPop(item) { var p = item.querySelector('.etb-ak-pop'); if (!p) return; p.style.setProperty('--ak-shift', '0px'); if (!item.classList.contains('ak-open')) return; var r = p.getBoundingClientRect(); p.style.setProperty('--ak-shift', shift(r.left, r.right, limits(item)) + 'px'); } function fitTip(el) { var cs = getComputedStyle(el, '::after'); var w = (parseFloat(cs.width) || 230) + (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0); var r = el.getBoundingClientRect(); var c = (r.left + r.right) / 2; el.style.setProperty('--tip-shift', shift(c - w / 2, c + w / 2, limits(el)) + 'px'); } function fitOpen() { document.querySelectorAll('.etb-ak-item').forEach(fitPop); } function onTip(e) { var t = e.target && e.target.closest && e.target.closest('[data-tip]'); if (t) fitTip(t); } document.addEventListener('click', function (e) { onTip(e); requestAnimationFrame(fitOpen); }, true); document.addEventListener('mouseover', onTip, true); document.addEventListener('focusin', onTip, true); window.addEventListener('resize', fitOpen);})();


} catch (error) {
  console.error("Chapter 17 script block 4 failed", error);
}
/* Original inline script block 5 */
try {
(function () {
  function closeAll(keep) {
    document.querySelectorAll('[data-tip].tip-open').forEach(function (t) { if (t !== keep) t.classList.remove('tip-open'); });
  }
  document.querySelectorAll('[data-tip], .etb-ak-item').forEach(function (t) {
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '0');
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (!t) { closeAll(); return; }
    e.stopPropagation();
    var open = t.classList.contains('tip-open');
    closeAll(t);
    t.classList.toggle('tip-open', !open);
    t.classList.toggle('tip-hide', open);
  }, true);
  document.addEventListener('keydown', function (e) {
    var t = document.activeElement;
    if (!t || !t.matches) return;
    if (e.key === 'Escape' && t.matches('[data-tip]')) { t.classList.remove('tip-open'); t.classList.add('tip-hide'); }
    if ((e.key === 'Enter' || e.key === ' ') && t.matches('.etb-ak-item')) { e.preventDefault(); t.click(); }
  });
  document.addEventListener('focusout', function (e) {
    if (e.target.matches && e.target.matches('[data-tip]')) e.target.classList.remove('tip-hide', 'tip-open');
  });
})();



} catch (error) {
  console.error("Chapter 17 script block 5 failed", error);
}
/* Original inline script block 6 */
try {
(function(){var fill=document.getElementById("etb-overall-fill"),percent=document.getElementById("etb-overall-percent"),key="pp:econ-150-ch17:1",requirements={c1:{1:10,2:5},c2:{1:10,2:5},c3:{1:10,2:5,3:3},c4:{1:10,2:5,3:3},c5:{1:10,2:5}},conceptTotal=81,frqKeys=["pp:econ-150-ch17:frq-v2:experimental","pp:econ-150-ch17:frq-v2"];function read(k){try{return JSON.parse(localStorage.getItem(k)||"{}")}catch(e){return{}}}function hasSubmittedResponse(responses){if(!responses)return false;if(Array.isArray(responses))return responses.some(function(r){return r&&r.submitted});return Object.keys(responses).some(function(id){return responses[id]&&responses[id].submitted})}function update(){var s=read(key),cs=s.concepts||{},earned=0;Object.keys(requirements).forEach(function(id){var c=cs[id]||{},mix=c.mixCounts||{},counts=c.counts||{};Object.keys(requirements[id]).forEach(function(t){earned+=Math.min(Math.max(Number(mix[t]||0),Number(counts[t]||0)),requirements[id][t])})});var frqAttempted=frqKeys.some(function(k){var frq=read(k);return!!(frq.frqAttempted||frq.attempted||hasSubmittedResponse(frq.responses))}),regularTotal=conceptTotal+1,regularPct=Math.round((earned+(frqAttempted?1:0))/regularTotal*100),ready=s.ready||{},streak=Math.min(Number(ready.streak)||0,5),readinessPct=Math.round((streak+(frqAttempted?1:0))/6*100),pct=Math.max(regularPct,readinessPct);if(fill)fill.style.width=pct+"%";if(percent)percent.textContent=pct+"%"}update();window.addEventListener("storage",update);window.setInterval(update,1000)})();


} catch (error) {
  console.error("Chapter 17 script block 6 failed", error);
}
/* Restore the completion celebration that was removed with the inline script extraction. */
try {
(function(){
  var fill=document.getElementById("etb-overall-fill"),celebrated=false;
  if(!fill)return;
  function showConfetti(){
    if(celebrated)return;
    celebrated=true;
    var bar=document.querySelector(".etb-overall-float-bar"),rect=bar&&bar.getBoundingClientRect(),layer=document.createElement("div");
    layer.className="etb-homework-confetti-layer";layer.setAttribute("aria-hidden","true");
    var colors=["#147b91","#258452","#d58a23","#8b62b5","#e8b84a","#e56b6f"];
    for(var i=0;i<42;i++){var piece=document.createElement("span"),angle=(Math.PI*2*i/42)+(Math.random()-.5)*.35,distance=90+Math.random()*180;piece.className="etb-homework-confetti-piece";piece.style.left=((rect?rect.left+rect.width/2:window.innerWidth/2)-4)+"px";piece.style.top=((rect?rect.top+rect.height/2:48)-6)+"px";piece.style.background=colors[i%colors.length];piece.style.setProperty("--dx",Math.cos(angle)*distance+"px");piece.style.setProperty("--dy",(Math.sin(angle)*distance-70)+"px");piece.style.setProperty("--rot",((Math.random()-.5)*1000)+"deg");piece.style.animationDelay=(Math.random()*180)+"ms";layer.appendChild(piece)}
    document.body.appendChild(layer);window.setTimeout(function(){layer.remove()},1900);
  }
  function check(){if(parseFloat(fill.style.width||"0")>=100)showConfetti()}
  check();window.setInterval(check,1000);
})();
} catch (error) {
  console.error("Chapter 17 completion celebration failed", error);
}
/* Original inline script block 7 */
try {
(function(){var b=document.getElementById("etb-homework-instructions-toggle"),p=document.getElementById("etb-homework-instructions");if(!b||!p)return;function o(v){p.classList.toggle("open",v);p.setAttribute("aria-hidden",String(!v));b.setAttribute("aria-expanded",String(v))}b.onclick=function(){o(!p.classList.contains("open"))};document.addEventListener("click",function(e){if(!p.contains(e.target)&&e.target!==b)o(false)});document.addEventListener("keydown",function(e){if(e.key==="Escape")o(false)})})()


} catch (error) {
  console.error("Chapter 17 script block 7 failed", error);
}
/* Original inline script block 8 */
try {
(function(){var c=document.getElementById("etb-dashboard-card"),t=document.getElementById("etb-dashboard-toggle"),x=document.getElementById("etb-dashboard-close");if(!c||!t)return;function o(v){c.classList.toggle("open",v);c.setAttribute("aria-hidden",String(!v));t.setAttribute("aria-expanded",String(v));if(v&&x)x.focus()}t.onclick=function(){o(!c.classList.contains("open"))};if(x)x.onclick=function(){o(false);t.focus()};document.addEventListener("keydown",function(e){if(e.key==="Escape"&&c.classList.contains("open"))o(false)})})()


} catch (error) {
  console.error("Chapter 17 script block 8 failed", error);
}
/* Original inline script block 9 */
try {
(function(){
  var overlay=document.getElementById("etb-panini-overlay"),openBtn=document.getElementById("etb-panini-toggle"),closeBtn=document.getElementById("etb-panini-close");
  if(!overlay||!openBtn)return;
  function read(){try{return JSON.parse(localStorage.getItem("pp:econ-150-ch17:1")||"{}")}catch(e){return{}}}
  function n(v){return Number(v||0)}
  function render(){
    var s=read(),p=s.panini||{},g=p.gained||{},l=p.lost||{},frq=n(g.frq)||(s.frqCorrect===true?5:0),total=n(g[1])+n(g[2])+n(g[3])+frq-n(l[1])-n(l[2])-n(l[3])-n(l.frq);
    document.getElementById("etb-panini-total").textContent=total;
    [1,2,3].forEach(function(t){document.getElementById("etb-panini-gain-"+t).textContent=n(g[t]);document.getElementById("etb-panini-loss-"+t).textContent=n(l[t])});
    document.getElementById("etb-panini-gain-frq").textContent=frq;document.getElementById("etb-panini-loss-frq").textContent=n(l.frq);
  }
  function setOpen(v){overlay.classList.toggle("open",v);openBtn.setAttribute("aria-expanded",String(v));if(v)render()}
  openBtn.onclick=function(){setOpen(!overlay.classList.contains("open"))};closeBtn.onclick=function(){setOpen(false)};
  overlay.onclick=function(e){if(e.target===overlay)setOpen(false)};document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false)});
  render();window.setInterval(render,1000);window.addEventListener("storage",render);
})();



} catch (error) {
  console.error("Chapter 17 script block 9 failed", error);
}
/* Original inline script block 10 */
try {
(function(){
  function setupChapter17Layout(){
    var concepts=document.querySelectorAll(".etb-concept");
    concepts.forEach(function(el,i){el.id="chapter17-concept-"+(i+1)});
    document.querySelectorAll("[data-chapter-target]").forEach(function(link){
      link.addEventListener("click",function(e){
        e.preventDefault();
        var target=concepts[Number(link.getAttribute("data-chapter-target"))];
        if(target) target.scrollIntoView({behavior:"smooth",block:"start"});
      });
    });
    var float=document.querySelector(".etb-overall-float"),slot=document.querySelector(".chapter17-progress-slot");
    if(float&&slot) slot.appendChild(float);
    var learn=document.querySelector(".etb-learnmore");
    if(learn) learn.id="etb-learnmore";
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",setupChapter17Layout); else setupChapter17Layout();
})();



} catch (error) {
  console.error("Chapter 17 script block 10 failed", error);
}
/* Original inline script block 11 */
try {
(function(){
  function setupSidebarToggle(){
    var button=document.querySelector(".chapter17-menu-toggle");
    var sidebar=document.querySelector(".chapter17-sidebar");
    if(!button||!sidebar)return;
    function setOpen(open){
      document.body.classList.toggle("chapter17-sidebar-open",open);
      button.setAttribute("aria-expanded",String(open));
      button.setAttribute("aria-label",open?"Close chapter navigation":"Open chapter navigation");
    }
    setOpen(false);
    button.addEventListener("click",function(){setOpen(!document.body.classList.contains("chapter17-sidebar-open"))});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false)});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setupSidebarToggle);else setupSidebarToggle();
})();



} catch (error) {
  console.error("Chapter 17 script block 11 failed", error);
}
/* Original inline script block 12 */
try {
(function(){
  function setupRightRailToggle(){
    var button=document.querySelector(".chapter17-right-toggle");
    var rail=document.querySelector(".chapter17-right-rail");
    if(!button||!rail)return;
    function setOpen(open){
      document.body.classList.toggle("chapter17-right-rail-open",open);
      button.setAttribute("aria-expanded",String(open));
      button.setAttribute("aria-label",open?"Close right sidebar":"Open right sidebar");
    }
    setOpen(true);
    button.addEventListener("click",function(){setOpen(!document.body.classList.contains("chapter17-right-rail-open"))});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false)});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setupRightRailToggle);else setupRightRailToggle();
})();



} catch (error) {
  console.error("Chapter 17 script block 12 failed", error);
}
/* Original inline script block 13 */
try {
(function(){
  function setupChapterViews(){
    var practiceView=document.getElementById("chapter17-practice-view");
    var resourcesView=document.getElementById("chapter17-resources-view");
    var practiceNodes=Array.prototype.slice.call(document.querySelectorAll(".pp-panel,.pp-ready,#pp-frq-wrap"));var practicePanels=Array.prototype.slice.call(document.querySelectorAll(".pp-panel"));var practicePanelStates=practicePanels.map(function(n){return n.open});
    var resourceNodes=Array.prototype.slice.call(document.querySelectorAll(".etb-worked,.etb-learnmore,.etb-note,.etb-rof,.etb-research")).filter(function(n){return !n.closest(".etb-exam,.pp-panel,.pp-ready")});
    function createPlaceholders(nodes,kind){
      nodes.forEach(function(node){
        if(node.__chapter17Placeholder)return;
        var marker=document.createComment("chapter17-"+kind);
        node.parentNode.insertBefore(marker,node);
        node.__chapter17Placeholder=marker;
        node.setAttribute("data-ch17-"+kind,"");
      });
    }
    createPlaceholders(practiceNodes,"practice");
    createPlaceholders(resourceNodes,"resource");
    function restore(nodes){
      nodes.forEach(function(node){
        var marker=node.__chapter17Placeholder;
        if(marker&&marker.parentNode)marker.parentNode.insertBefore(node,marker.nextSibling);
      });
    }
    function move(nodes,target){
      nodes.forEach(function(node){target.appendChild(node)});
    }
    function setView(view){
      restore(practiceNodes);restore(resourceNodes);practicePanels.forEach(function(n,i){n.open=view==="practice"?true:practicePanelStates[i]});
      document.body.classList.remove("ch17-view-textbook","ch17-view-practice","ch17-view-resources","ch17-view-focus");
      document.body.classList.add("ch17-view-"+view);
      document.body.setAttribute("data-ch17-view",view);
      if(view==="practice")move(practiceNodes,practiceView);
      if(view==="resources")move(resourceNodes,resourcesView);
      document.querySelectorAll("[data-ch17-view]").forEach(function(link){link.classList.toggle("active",link.getAttribute("data-ch17-view")===view)});
      window.scrollTo(0,0);
    }
    document.querySelectorAll(".chapter17-topbar [data-ch17-view]").forEach(function(link){
      link.addEventListener("click",function(e){e.preventDefault();setView(link.getAttribute("data-ch17-view"))});
    });
    setView("textbook");
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setupChapterViews);else setupChapterViews();
})();



} catch (error) {
  console.error("Chapter 17 script block 13 failed", error);
}
/* Original inline script block 14 */
try {
(function(){
  function setupPracticeFrq(){
    var wrap=document.getElementById("pp-frq-wrap"),content=document.getElementById("etb-frq-content");
    if(!wrap||!content)return;
    var FRQS=[["A chemical plant and downstream residents","Suggested time: 8 minutes · 7 points","A chemical plant sells a product in a competitive market. Producing the product releases waste into a river, imposing costs on residents downstream. The plant does not pay for the damage.","Identify the externality, describe how it changes the relevant cost curves, identify the market and efficient quantities, and explain the difference between total external damage and deadweight loss.",["Identifies a negative production externality.","Explains that MSC lies above MPC by the external cost.","Identifies Qm where MPB = MPC and Qs where MPB = MSC, with Qm > Qs.","Explains that total external damage is the accumulated external cost, while deadweight loss is the lost surplus from inefficient output.","Uses a clearly labeled explanation or graph."],["Drawing MSC below MPC.","Saying the market underproduces.","Treating the efficient quantity of the harmful good as zero automatically.","Calling all external damage deadweight loss."]],["A noisy airport and nearby neighborhoods","Suggested time: 7 minutes · 6 points","A busy airport adds a late-night flight. The airline and passengers receive the private benefits, but nearby residents experience noise that is not included in the ticket price.","Classify the externality, explain why the market may schedule too many late-night flights, and recommend one policy that could move the outcome toward the efficient level.",["Identifies a negative consumption externality if the flight use creates unpriced noise for neighbors.","Explains that the private decision leaves out an external cost.","Explains overconsumption or overuse relative to the efficient level.","Recommends and correctly explains a policy such as a noise fee, curfew, or permit system.","Connects the policy to internalizing the external cost."],["Calling it a positive externality because airports create jobs.","Saying the airline automatically pays the residents’ full cost.","Confusing a fee with a subsidy.","Claiming any policy is efficient without explaining the external cost."]],["Vaccination and community protection","Suggested time: 7 minutes · 6 points","A vaccination protects the person receiving it and also lowers the chance that others become infected. Some people consider only their own protection when deciding whether to get vaccinated.","Explain why vaccination can create a positive consumption externality, show how the social benefit differs from the private benefit, and explain why the market may provide too little vaccination.",["Identifies a positive consumption externality.","Explains that MSB lies above MPB by the external benefit.","Explains that the market quantity is below the efficient quantity.","Identifies a subsidy, public provision, or information campaign as a possible response.","Connects the policy to internalizing or increasing the external benefit."],["Calling vaccination a negative externality because it has a private cost.","Putting the social benefit below the private benefit.","Saying the market overprovides vaccination.","Recommending a tax without explaining why."]],["A factory that cleans up its emissions","Suggested time: 7 minutes · 6 points","A factory can install a filter that reduces air pollution. The filter costs the factory money, while the cleaner air benefits people living nearby.","Use private and social cost reasoning to explain why the factory may install fewer filters than is socially efficient and identify a policy that could encourage cleanup.",["Identifies the cleaner air as an external benefit of the factory’s action.","Explains that the factory considers its private cost but not the full social benefit.","Explains why cleanup may be below the efficient level.","Proposes a subsidy, standard, tradable permit, or liability rule with a correct rationale.","Distinguishes the private factory decision from the social decision."],["Treating the filter as the externality rather than the cleanup benefit.","Saying cleanup creates a negative externality.","Assuming the factory will choose the efficient level without incentives.","Using a pollution tax as the only explanation when the action is cleanup."]],["Congestion on a city street","Suggested time: 7 minutes · 6 points","Each driver entering a crowded downtown street adds a small delay for every other driver. Drivers consider their own travel time but not the delay imposed on everyone else.","Explain why downtown driving creates an external cost, compare the private and social costs of one more trip, and evaluate a congestion charge.",["Identifies the added delay as an external cost.","Explains that MSC exceeds MPC by the congestion cost imposed on others.","Explains that the unpriced market outcome has too many trips or too much congestion.","Explains how a congestion charge can internalize the external cost.","Notes that the efficient charge should reflect the marginal external cost, not simply any arbitrary fee."],["Saying congestion is only a private cost.","Charging each driver the total cost imposed by all drivers.","Claiming the efficient number of trips is zero.","Calling a congestion charge a subsidy."]],["A beekeeper and an apple orchard","Suggested time: 6 minutes · 5 points","A beekeeper’s bees pollinate a nearby apple orchard. The beekeeper receives honey revenue, while the orchard receives an added benefit that is not part of the beekeeper’s private decision.","Explain the external benefit, predict the market outcome compared with the efficient outcome, and describe one private solution.",["Identifies pollination as an external benefit to the orchard.","Explains that the social benefit exceeds the beekeeper’s private benefit.","Predicts too little beekeeping relative to the efficient level.","Describes a private contract, payment, or merger that can align incentives.","Explains how the private solution internalizes the benefit."],["Calling pollination an external cost.","Predicting too many beekeepers because bees are visible.","Saying the orchard should tax the beekeeper.","Ignoring the possibility of bargaining or a contract."]],["Plastic bags and litter","Suggested time: 6 minutes · 5 points","A shopper receives a disposable plastic bag at no extra charge. The bag is convenient for the shopper but can create cleanup costs and environmental damage for other people.","Explain the external cost, compare private and social cost, and evaluate a per-bag fee as a policy response.",["Identifies cleanup or environmental damage as an external cost.","Explains that MSC exceeds MPC by the external cost.","Explains why free bags may be overused.","Explains how a fee can make the shopper face more of the social cost.","Recognizes that the fee should be related to the marginal external cost."],["Saying the bag has no cost because the shopper pays nothing.","Confusing the store’s price with social cost.","Claiming a fee guarantees zero bags.","Calling the fee a subsidy."]],["Education and spillover benefits","Suggested time: 7 minutes · 6 points","A student receives private benefits from completing more education, while employers and communities also benefit from a more skilled population.","Explain the positive externality, show why the market may produce too little education, and compare a subsidy with a direct public education program.",["Identifies benefits received by people other than the student.","Explains that MSB exceeds MPB.","Explains why the market quantity is below the efficient quantity.","Explains how a subsidy or public provision can increase education toward the efficient level.","Compares the policies using incentives, access, or targeting."],["Calling education a negative production externality.","Putting MPB above MSB.","Saying the market overproduces education because tuition is costly.","Treating subsidy and public provision as identical without explanation."]],["Fertilizer runoff and a downstream lake","Suggested time: 8 minutes · 7 points","Farmers use fertilizer to increase crop yields. Runoff reaches a downstream lake, harming recreation and drinking-water users who are not part of the farm’s transaction.","Analyze the externality, explain the inefficient market outcome, and compare a fertilizer tax with a regulation limiting runoff.",["Identifies a negative production externality.","Explains that the external damage makes MSC exceed MPC.","Explains that the unregulated market produces or uses too much fertilizer.","Explains how a tax can internalize the marginal external cost.","Compares the tax with a quantity or technology regulation and identifies a relevant tradeoff."],["Calling runoff a private cost because the farmer buys fertilizer.","Saying the market uses too little fertilizer without qualification.","Assuming a regulation is automatically cost-minimizing.","Setting the tax equal to total damage rather than marginal external cost."]],["Research and development spillovers","Suggested time: 7 minutes · 6 points","A company develops a new production method. The company earns private profits, but other firms learn from the innovation and consumers benefit from lower prices and better products.","Explain why innovation can create a positive production externality, compare private and social returns, and recommend a policy that could increase innovation.",["Identifies benefits received by other firms or consumers as external benefits.","Explains that the social return exceeds the private return.","Explains why the market may invest too little in research and development.","Recommends a patent, subsidy, grant, or public research program with a correct rationale.","Recognizes a tradeoff, such as monopoly pricing from patents or difficulty targeting subsidies."],["Calling knowledge spillovers a negative externality.","Assuming private profit equals total social benefit.","Saying patents always increase current consumer surplus.","Ignoring the tradeoff between innovation incentives and access."]]];
    var REQS=[[["a","Identify the type of externality.",1],["b","Draw and correctly label a negative production externality graph with MPB/D, MPC/S, and MSC.",2],["c","Label Qm and Qs and explain why Qm is greater than Qs.",2],["d","Identify the deadweight loss area.",1],["e","Explain why total external damage is different from deadweight loss.",1]],[["a","Identify the external cost created by the late-night flight.",1],["b","Explain why the market may schedule too many late-night flights.",1],["c","Explain how a noise fee, curfew, or permit system could move the outcome toward efficiency.",2],["d","Explain what the policy would need to measure to reflect the marginal external cost.",2]],[["a","Identify the positive consumption externality.",1],["b","Draw and correctly label MPB, MSB, and the relevant cost curve.",2],["c","Explain why the market quantity of vaccination is below the efficient quantity.",1],["d","Explain how a subsidy, public provision, or information campaign could increase vaccination toward the efficient level.",2]],[["a","Identify the external benefit created by the factory’s filter.",1],["b","Explain why the factory may install fewer filters than is socially efficient.",1],["c","Compare the private cost of cleanup with the full social benefit of cleaner air.",2],["d","Recommend a policy and explain how it would encourage the efficient amount of cleanup.",2]],[["a","Identify the external cost created by one more driver entering the crowded street.",1],["b","Draw and label the private and social cost of downtown trips.",2],["c","Explain why the unpriced market outcome creates too many trips or too much congestion.",1],["d","Evaluate a congestion charge and explain how it can internalize the marginal external cost.",2]],[["a","Identify the external benefit received by the apple orchard.",1],["b","Explain why the social benefit of beekeeping exceeds the beekeeper’s private benefit.",1],["c","Explain why the market may provide too little beekeeping.",1],["d","Describe a contract, payment, or merger that could align the beekeeper’s and orchard’s incentives.",2]],[["a","Identify the external cost created by disposable plastic bags.",1],["b","Explain why the private cost faced by the shopper is below the social cost.",1],["c","Explain why free bags may be overused relative to the efficient quantity.",1],["d","Evaluate a per-bag fee and explain how it can internalize the marginal external cost.",2]],[["a","Identify the benefits of education received by people other than the student.",1],["b","Explain why the social benefit of education exceeds the private benefit.",1],["c","Explain why the market may provide less education than is socially efficient.",1],["d","Compare a subsidy with direct public provision as ways to increase education toward the efficient quantity.",2]],[["a","Identify the negative production externality created by fertilizer runoff.",1],["b","Draw and correctly label MPC/S and MSC, showing the external damage.",2],["c","Explain why the unregulated market uses too much fertilizer.",1],["d","Compare a fertilizer tax with a runoff regulation and identify one relevant tradeoff.",2],["e","Explain why the appropriate tax is related to marginal external cost rather than total damage.",1]],[["a","Identify the positive production externality created by research and development spillovers.",1],["b","Draw and correctly label the private and social returns from innovation.",2],["c","Explain why the market may invest too little in research and development.",1],["d","Recommend a patent, subsidy, grant, or public research program.",1],["e","Explain one tradeoff created by your recommended policy.",1]]];
    var GRAPHS=[{"type":"negative","pieces":[["axes","Axes"],["demand","MPB/D"],["mpc","MPC/S"],["msc","MSC"],["qm","Qm"],["qs","Qs"],["dwl","DWL"]]},null,{"type":"positive","pieces":[["axes","Axes"],["demand","MPB/D"],["msb","MSB"],["supply","MPC/S"],["qm","Qm"],["qs","Qs"]]},null,{"type":"congestion","pieces":[["axes","Axes"],["demand","Benefit/Demand"],["mpc","MPC"],["msc","MSC"],["qm","Market trips"],["qs","Efficient trips"]]},null,null,null,{"type":"negative","pieces":[["axes","Axes"],["demand","MPB/D"],["mpc","MPC/S"],["msc","MSC"],["qm","Qm"],["qs","Qs"],["dwl","DWL"]]},{"type":"positive","pieces":[["axes","Axes"],["demand","MPB/D"],["msb","MSB"],["supply","MPC/S"],["qm","Market R&D"],["qs","Efficient R&D"]]}];
    var KEY="pp:econ-150-ch17:frq-v2:experimental";
    var LEGACY_KEY="pp:econ-150-ch17:frq-v2:"+location.pathname;
    var state={current:0,responses:{},review:false};
    function load(){try{var raw=localStorage.getItem(KEY)||localStorage.getItem(LEGACY_KEY);if(!raw){for(var j=0;j<localStorage.length;j++){var k=localStorage.key(j);if(k&&k.indexOf("pp:econ-150-ch17:frq-v2:")===0){raw=localStorage.getItem(k);if(raw)break;}}}var saved=JSON.parse(raw||"null");if(saved&&saved.responses)state=saved;if(!localStorage.getItem(KEY)&&saved)localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}state.review=false;state.current=Math.max(0,Math.min(FRQS.length-1,Number(state.current)||0));}
    function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
    function esc(v){return String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
    function submitted(i){return !!(state.responses[i]&&state.responses[i].submitted);}
    function completed(){return FRQS.map(function(_,i){return i}).filter(submitted);}
    function normalizeGraph(g){if(!g||Array.isArray(g))g={};g.strokes=Array.isArray(g.strokes)?g.strokes:[];g.curves=Array.isArray(g.curves)?g.curves:[];g.labels=Array.isArray(g.labels)?g.labels:[];g.shades=Array.isArray(g.shades)?g.shades:[];return g;}
    function graphMarkup(graph,gdata,locked){
      var active=function(t,l){return state.graphMode===t&&(!l||state.graphLabel===l)?' is-active':'';};
      var labels=[];graph.pieces.forEach(function(x){if(x[0]!=="axes")labels.push('<button type="button" class="etb-frq-graph-tool'+active("label",x[1])+'" data-graph-tool="label" data-graph-label="'+esc(x[1])+'"'+(locked?' disabled':'')+'>Place '+esc(x[1])+'</button>');});
      if(locked)return '<div class="etb-frq-graph-pair"><div class="etb-frq-graph-panel"><div class="etb-frq-graph-panel-title">Your graph</div><canvas id="etb-frq-canvas" class="etb-frq-graph" width="400" height="400" aria-label="Your submitted economics graph"></canvas></div><div class="etb-frq-graph-panel"><div class="etb-frq-graph-panel-title">Correct graph</div><canvas id="etb-frq-reference-canvas" class="etb-frq-graph" width="400" height="400" aria-label="Correct economics graph"></canvas></div></div>';
      return '<div class="etb-frq-graph-wrap"><div class="etb-frq-graph-instruction"><strong>Interactive graph:</strong> Draw your curves or lines, then place the required labels on the graph.</div><canvas id="etb-frq-canvas" class="etb-frq-graph" width="400" height="400" aria-label="Interactive economics graph"></canvas><p class="etb-frq-graph-status">Choose a tool, then use the graph.</p><div class="etb-frq-graph-tools"><button type="button" class="etb-frq-graph-tool'+active("line")+'" data-graph-tool="line"'+(locked?' disabled':'')+'>Draw line</button><button type="button" class="etb-frq-graph-tool'+active("curve")+'" data-graph-tool="curve"'+(locked?' disabled':'')+'>Draw curve</button><button type="button" class="etb-frq-graph-tool'+active("shade")+'" data-graph-tool="shade"'+(locked?' disabled':'')+'>Shade area</button>'+labels.join("")+'<button type="button" class="etb-frq-graph-tool'+active("undo")+'" data-graph-tool="undo"'+(locked?' disabled':'')+'>Undo</button><button type="button" class="etb-frq-graph-tool'+active("clear")+'" data-graph-tool="clear"'+(locked?' disabled':'')+'>Clear drawing</button></div></div>';
    }
    function drawReferenceGraph(canvas,graph){
      drawGraph(canvas,{strokes:[],curves:[],labels:[],shades:[]});
      var ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height,left=70,right=w-45,bottom=h-55;
      function curve(x1,y1,x2,y2,color,label,lx,ly){ctx.strokeStyle=color;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.font="bold 14px system-ui";var tw=ctx.measureText(label).width;ctx.fillStyle="#fff";ctx.fillRect(lx-4,ly-16,tw+8,20);ctx.fillStyle=color;ctx.fillText(label,lx,ly);}
      function quantity(x,label){ctx.strokeStyle="#7e8b92";ctx.lineWidth=1.5;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(x,bottom);ctx.lineTo(x,120);ctx.stroke();ctx.setLineDash([]);ctx.font="14px system-ui";ctx.fillStyle="#21313e";ctx.fillText(label,x-12,bottom+24);}
      if(graph.type==="positive"){curve(left,105,right,300,"#145c78","MPB/D",right-75,322);curve(left,70,right,265,"#2f7d4b","MSB",right-55,85);curve(left,305,right,105,"#6b8190","MPC/S",300,125);quantity(215,"Qm");quantity(239,"Qs");}
      else if(graph.type==="congestion"){curve(left,100,right,285,"#145c78","Benefit/Demand",right-135,315);curve(left,305,right,115,"#6b8190","MPC",300,120);curve(left,275,right,65,"#b23838","MSC",300,80);quantity(225,"Market trips");quantity(196,"Efficient trips");}
      else{curve(left,100,right,285,"#145c78","MPB/D",right-78,280);curve(left,305,right,115,"#6b8190","MPC/S",315,95);curve(left,275,right,65,"#b23838","MSC",295,75);quantity(226,"Qm");quantity(196,"Qs");ctx.fillStyle="rgba(214,167,69,.38)";ctx.beginPath();ctx.moveTo(196,181.8);ctx.lineTo(226,201.3);ctx.lineTo(226,160.8);ctx.closePath();ctx.fill();ctx.font="bold 13px system-ui";ctx.fillStyle="#a4771c";ctx.fillText("DWL",202,240);}
    }
    function drawGraph(canvas,gdata,preview,previewPoint,pendingCurve,pendingColor){
      var ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);ctx.strokeStyle="#dce7eb";ctx.lineWidth=1;
      for(var x=55;x<w-25;x+=25){ctx.beginPath();ctx.moveTo(x,20);ctx.lineTo(x,h-55);ctx.stroke();}for(var y=20;y<h-55;y+=25){ctx.beginPath();ctx.moveTo(55,y);ctx.lineTo(w-25,y);ctx.stroke();}
      ctx.strokeStyle="#21313e";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(55,h-55);ctx.lineTo(w-25,h-55);ctx.moveTo(55,h-55);ctx.lineTo(55,20);ctx.stroke();ctx.font="16px system-ui";ctx.fillStyle="#21313e";ctx.fillText("P",20,28);ctx.fillText("Q",w-25,h-18);
      var shadeColors=[{fill:"rgba(235,194,54,.38)",dot:"#d3a900"},{fill:"rgba(61,143,91,.30)",dot:"#2f7d4b"},{fill:"rgba(226,138,53,.34)",dot:"#c86d1c"},{fill:"rgba(201,75,75,.30)",dot:"#b23838"},{fill:"rgba(139,95,191,.30)",dot:"#7548a8"},{fill:"rgba(62,120,178,.30)",dot:"#2d6098"}];
      var lineColors=["#145c78","#b23838","#2f7d4b","#7548a8"],curveColors=["#e28a35","#d3a900","#b23838"];
      (gdata.shades||[]).forEach(function(a,k){var tone=shadeColors[k%shadeColors.length];ctx.fillStyle=tone.fill;if(Array.isArray(a[0])){if(a.length>=3){ctx.beginPath();ctx.moveTo(a[0][0],a[0][1]);for(var j=1;j<a.length;j++)ctx.lineTo(a[j][0],a[j][1]);ctx.closePath();ctx.fill();ctx.strokeStyle=tone.dot;ctx.lineWidth=1.5;ctx.stroke();}a.forEach(function(p){ctx.beginPath();ctx.fillStyle=tone.dot;ctx.arc(p[0],p[1],5,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();});}else{ctx.fillRect(a[0],a[1],a[2]-a[0],a[3]-a[1]);}});
      function smoothCurve(points){ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);var midX=(points[1][0]+points[2][0])/2,midY=(points[1][1]+points[2][1])/2;ctx.quadraticCurveTo(points[1][0],points[1][1],midX,midY);ctx.quadraticCurveTo(points[2][0],points[2][1],points[2][0],points[2][1]);ctx.stroke();}
      (gdata.strokes||[]).forEach(function(a,k){ctx.strokeStyle=lineColors[k%lineColors.length];ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[2],a[3]);ctx.stroke();});
      (gdata.curves||[]).forEach(function(points,k){if(points.length>=3){ctx.strokeStyle=curveColors[k%curveColors.length];ctx.lineWidth=4;smoothCurve(points);}});
      ctx.font="bold 16px system-ui";ctx.fillStyle="#a33a2b";(gdata.labels||[]).forEach(function(a){ctx.fillText(a.text,a.x,a.y);});
      if(preview){ctx.strokeStyle=lineColors[(gdata.strokes||[]).length%lineColors.length];ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(preview[0],preview[1]);ctx.lineTo(preview[2],preview[3]);ctx.stroke();}
      if(pendingCurve&&pendingCurve.length){ctx.strokeStyle=pendingColor;ctx.lineWidth=4;ctx.beginPath();pendingCurve.forEach(function(p,k){if(k===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1]);});ctx.stroke();pendingCurve.forEach(function(p){ctx.beginPath();ctx.fillStyle=pendingColor;ctx.arc(p[0],p[1],5,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();});}
      if(previewPoint){ctx.beginPath();ctx.fillStyle=previewPoint.color;ctx.arc(previewPoint.x,previewPoint.y,5,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();}
    }
    function attachGraph(i,locked){
      var canvas=document.getElementById("etb-frq-canvas");if(!canvas)return;state.graphs=state.graphs||{};var g=normalizeGraph((state.responses[i]&&state.responses[i].graph)||state.graphs[i]);state.graphs[i]=g;drawGraph(canvas,g);if(locked){var reference=document.getElementById("etb-frq-reference-canvas");if(reference)drawReferenceGraph(reference,GRAPHS[i]);return;}
      function point(e){var r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(canvas.width,(e.clientX-r.left)*canvas.width/r.width)),Math.max(0,Math.min(canvas.height,(e.clientY-r.top)*canvas.height/r.height))];}
      var shadeDots=["#d3a900","#2f7d4b","#c86d1c","#b23838","#7548a8","#2d6098"],lineColors=["#145c78","#b23838","#2f7d4b","#7548a8"],curveColors=["#e28a35","#d3a900","#b23838"];
      function shadeIndex(){var last=g.shades[g.shades.length-1];return Array.isArray(last)&&Array.isArray(last[0])&&last.length<4?Math.max(0,g.shades.length-1):g.shades.length;}
      var pendingCurve=[],start=null;
      canvas.addEventListener("pointerdown",function(e){if(state.graphMode==="line"){start=point(e);canvas.setPointerCapture(e.pointerId);}});
      canvas.addEventListener("pointermove",function(e){var p=point(e);if(state.graphMode==="line"){drawGraph(canvas,g,start?[start[0],start[1],p[0],p[1]]:null,{x:p[0],y:p[1],color:lineColors[g.strokes.length%lineColors.length]},pendingCurve,curveColors[g.curves.length%curveColors.length]);}else if(state.graphMode==="shade"){drawGraph(canvas,g,null,{x:p[0],y:p[1],color:shadeDots[shadeIndex()%shadeDots.length]},pendingCurve,curveColors[g.curves.length%curveColors.length]);}else if(state.graphMode==="curve"){drawGraph(canvas,g,null,{x:p[0],y:p[1],color:curveColors[g.curves.length%curveColors.length]},pendingCurve,curveColors[g.curves.length%curveColors.length]);}});
      canvas.addEventListener("pointerleave",function(){if(state.graphMode==="shade"||state.graphMode==="curve"||state.graphMode==="line")drawGraph(canvas,g,null,null,pendingCurve,curveColors[g.curves.length%curveColors.length]);});
      canvas.addEventListener("pointerup",function(e){if(!start)return;var end=point(e);g.strokes.push([start[0],start[1],end[0],end[1]]);start=null;drawGraph(canvas,g,null,null,pendingCurve,curveColors[g.curves.length%curveColors.length]);});
      canvas.addEventListener("click",function(e){
        var p=point(e);
        if(state.graphMode==="shade"){
          var last=g.shades[g.shades.length-1];
          if(!Array.isArray(last)||!Array.isArray(last[0])||last.length>=4){last=[p];g.shades.push(last);}else{last.push(p);}
          drawGraph(canvas,g,null,null,pendingCurve,curveColors[g.curves.length%curveColors.length]);return;
        }
        if(state.graphMode==="curve"){
          pendingCurve.push(p);
          if(pendingCurve.length>=3){g.curves=g.curves||[];g.curves.push(pendingCurve.slice());pendingCurve=[];}
          drawGraph(canvas,g,null,null,pendingCurve,curveColors[g.curves.length%curveColors.length]);return;
        }
        if(state.graphMode==="label"&&state.graphLabel){g.labels.push({text:state.graphLabel,x:p[0],y:p[1]});state.graphMode="";drawGraph(canvas,g);}
      });
    }
    function render(){
      save();
      var i=Math.max(0,Math.min(FRQS.length-1,Number(state.current)||0)),q=FRQS[i],r=state.responses[i],isSubmitted=!!(r&&r.submitted);
      state.current=i;
      var req=REQS[i],graph=GRAPHS[i],rgraph=(r&&r.graph)||(state.graphs&&state.graphs[i])||[],html=state.review?'<div class="etb-frq-review-list"><strong>Completed questions</strong>'+completed().map(function(n){return '<button type="button" class="etb-frq-review-item" data-frq-review="'+n+'">Question '+(n+1)+' · '+esc(FRQS[n][0])+'</button>';}).join("")+'</div>':"";
      html+='<p class="etb-frq-title">'+esc(q[0])+'</p><p class="etb-frq-meta">'+esc(q[1])+'</p><p class="etb-frq-scenario">'+esc(q[2])+'</p><div class="etb-frq-requirements">'+req.map(function(x){return '<div class="etb-frq-requirement"><span class="etb-frq-letter">('+esc(x[0])+')</span><span class="etb-frq-requirement-text">'+esc(x[1])+'</span><span class="etb-frq-pts">'+x[2]+' pt'+(x[2]===1?'':'s')+'</span></div>';}).join("")+'</div>';
      if(state.review){html+='<div class="etb-frq-response-label">Submitted response</div><div class="etb-frq-submitted">'+esc(r&&r.text||"No response recorded.")+'</div>';}else if(isSubmitted){html+='<div class="etb-frq-response-label">Your submitted response</div><div class="etb-frq-submitted">'+esc(r.text)+'</div>';}else{html+='<label class="etb-frq-response-label" for="etb-frq-answer">Your response</label><textarea id="etb-frq-answer" class="etb-frq-answer" rows="9" placeholder="Type your response here...">'+esc((state.drafts&&state.drafts[i])||"")+'</textarea>';}
      if(graph){html+=graphMarkup(graph,rgraph,isSubmitted||state.review);}
      if(!state.review&&!isSubmitted){html+='<button type="button" class="etb-frq-action" data-frq-action="submit">Submit response</button>';if(completed().length)html+='<button type="button" class="etb-frq-secondary" data-frq-action="review">Review Questions</button>';}
      if(isSubmitted){html+='<details class="etb-reveal" open><summary>Scoring guide<span class="etb-reveal-arrow">▸</span></summary><div class="etb-reveal-body"><ul class="etb-rubric">'+q[4].map(function(x){return '<li><span class="pt">Criterion</span>'+esc(x)+'</li>';}).join("")+'</ul></div></details><details class="etb-reveal" open><summary>Common mistakes<span class="etb-reveal-arrow">▸</span></summary><div class="etb-reveal-body"><ul class="etb-loses">'+q[5].map(function(x){return '<li><span class="tag" style="background:#fdecec;color:#a33030;">Watch for</span>'+esc(x)+'</li>';}).join("")+'</ul></div></details>';}
      html+='<div class="etb-frq-nav">';
      if(state.review){html+='<button type="button" class="etb-frq-secondary" data-frq-action="current">Back to current FRQ</button>';}else{if(isSubmitted&&i<FRQS.length-1)html+='<button type="button" class="etb-frq-action" data-frq-action="next">Next FRQ</button>';if(isSubmitted&&i===FRQS.length-1)html+='<button type="button" class="etb-frq-action" data-frq-action="review">Review Questions</button>';}
      if(isSubmitted&&completed().length&&i<FRQS.length-1)html+='<button type="button" class="etb-frq-secondary" data-frq-action="review">Review Questions</button>';
      html+='</div>';content.innerHTML=html;if(graph)attachGraph(i,isSubmitted||state.review);
    }
    wrap.addEventListener("input",function(e){if(e.target.id==="etb-frq-answer"){state.drafts=state.drafts||{};state.drafts[state.current]=e.target.value;save();}});
    wrap.addEventListener("click",function(e){var graphButton=e.target.closest("[data-graph-tool]");if(graphButton&&!graphButton.disabled){var tool=graphButton.getAttribute("data-graph-tool");state.graphMode=tool==="label"?"label":tool;state.graphLabel=graphButton.getAttribute("data-graph-label")||"";Array.prototype.forEach.call(wrap.querySelectorAll("[data-graph-tool]"),function(b){b.classList.remove("is-active");});graphButton.classList.add("is-active");var gg=normalizeGraph(state.graphs&&state.graphs[state.current]);state.graphs=state.graphs||{};if(tool==="undo"){if(gg.labels.length)gg.labels.pop();else if(gg.curves.length)gg.curves.pop();else if(gg.strokes.length)gg.strokes.pop();else if(gg.shades.length)gg.shades.pop();state.graphs[state.current]=gg;render();}else if(tool==="clear"){state.graphs[state.current]={strokes:[],curves:[],labels:[],shades:[]};render();}return;}var reviewItem=e.target.closest("[data-frq-review]");if(reviewItem){state.current=Number(reviewItem.getAttribute("data-frq-review"));render();return;}var action=e.target.closest("[data-frq-action]");if(!action)return;var kind=action.getAttribute("data-frq-action"),i=state.current;
      if(kind==="submit"){var answer=document.getElementById("etb-frq-answer");if(!answer||!answer.value.trim())return;state.responses[i]={text:answer.value.trim(),graph:(state.graphs&&state.graphs[i])||[],submitted:true,submittedAt:Date.now()};state.frqAttempted=true;save();render();return;}
      if(kind==="next"){state.current=Math.min(FRQS.length-1,i+1);state.review=false;save();render();return;}
      if(kind==="prev"){state.current=Math.max(0,i-1);state.review=false;render();return;}
      if(kind==="review"){state.review=true;render();return;}
      if(kind==="current"){state.review=false;state.current=Math.max(0,completed().length-1);render();return;}
    });
    load();render();
    window.addEventListener("beforeunload",save);
    window.setInterval(function(){var ready=eligible(),launched=wrap.classList.contains("practice-frq-open");wrap.classList.toggle("practice-frq-available",ready||launched);},1000);
    function eligible(){var data={};try{data=JSON.parse(localStorage.getItem("pp:econ-150-ch17:1")||"{}")}catch(e){}var concepts=data.concepts||{},requirements={c1:{1:10,2:5},c2:{1:10,2:5},c3:{1:10,2:5,3:3},c4:{1:10,2:5,3:3},c5:{1:10,2:5}};return Object.keys(requirements).every(function(id){var mix=(concepts[id]||{}).mixCounts||{};return Object.keys(requirements[id]).every(function(t){return Number(mix[t]||0)>=requirements[id][t];});});}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setupPracticeFrq);else setupPracticeFrq();
})();



} catch (error) {
  console.error("Chapter 17 script block 14 failed", error);
}
/* Original inline script block 15 */
try {
(function(){
  function placePanini(){
    var panini=document.getElementById("etb-panini-toggle");
    var menu=document.querySelector(".chapter17-menu-toggle");
    if(!panini||!menu||!menu.parentElement)return;
    if(panini.parentElement!==menu.parentElement) menu.insertAdjacentElement("afterend",panini);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",placePanini);
  else placePanini();
  new MutationObserver(placePanini).observe(document.documentElement,{childList:true,subtree:true});
})();



} catch (error) {
  console.error("Chapter 17 script block 15 failed", error);
}
/* Original inline script block 16 */
try {
(function(){
  var placeholder=null;
  function syncPracticeBar(){
    var bar=document.querySelector(".etb-overall-float");
    if(!bar)return;
    var practice=document.body.classList.contains("ch17-view-practice");
    if(practice && bar.parentElement!==document.body){
      placeholder=document.createComment("homework progress sidebar position");
      bar.parentNode.insertBefore(placeholder,bar);
      document.body.appendChild(bar);
    }else if(!practice && placeholder && placeholder.parentNode){
      placeholder.parentNode.insertBefore(bar,placeholder);
      placeholder.parentNode.removeChild(placeholder);
      placeholder=null;
    }
  }
  function start(){
    syncPracticeBar();
    new MutationObserver(syncPracticeBar).observe(document.body,{attributes:true,attributeFilter:["class"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);
  else start();
})();



} catch (error) {
  console.error("Chapter 17 script block 16 failed", error);
}
/* Original inline script block 17 */
try {
(function(){
  function placePaniniToRightOfSidebarButton(){
    var panini=document.getElementById("etb-panini-toggle");
    var sidebarButton=document.querySelector(".chapter17-right-toggle");
    if(!panini||!sidebarButton||!sidebarButton.parentElement)return;
    if(panini.parentElement!==sidebarButton.parentElement ||
       panini.previousElementSibling!==sidebarButton){
      sidebarButton.insertAdjacentElement("afterend",panini);
    }
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",placePaniniToRightOfSidebarButton);
  else placePaniniToRightOfSidebarButton();
  new MutationObserver(placePaniniToRightOfSidebarButton).observe(document.documentElement,{childList:true,subtree:true});
})();



} catch (error) {
  console.error("Chapter 17 script block 17 failed", error);
}
/* Original inline script block 18 */
try {
(function(){
  function alignFrq(){
    var frq=document.getElementById("pp-frq-wrap");
    if(!document.body.classList.contains("ch17-view-practice")){
      if(frq){["width","max-width","margin-left","margin-right","margin-top"].forEach(function(prop){frq.style.removeProperty(prop);});}
      return;
    }
    var practice=document.getElementById("chapter17-practice-view");
    var readiness=document.querySelector("#chapter17-practice-view .pp-ready");
    var concepts=document.querySelectorAll("#chapter17-practice-view .pp-panel");
    if(!practice||!readiness||!frq||!concepts[2])return;
    var rr=readiness.getBoundingClientRect(),pr=practice.getBoundingClientRect(),cr=concepts[2].getBoundingClientRect(),fr=frq.getBoundingClientRect();
    var visible={left:rr.left,top:rr.top,width:rr.width,bottom:rr.bottom};
    var frame=readiness.querySelector("iframe");
    try{
      var inner=frame&&frame.contentDocument&&(frame.contentDocument.querySelector("#pp-root > .pp-panel")||frame.contentDocument.querySelector(".pp-panel"));
      if(inner&&frame){var ir=inner.getBoundingClientRect(),framer=frame.getBoundingClientRect();visible={left:framer.left+ir.left,top:framer.top+ir.top,width:ir.width,bottom:framer.top+ir.bottom};}
    }catch(e){}
    if(!visible.width||!fr.width)return;
    frq.style.setProperty("width",visible.width+"px","important");
    frq.style.setProperty("max-width",visible.width+"px","important");
    frq.style.setProperty("margin-left",(visible.left-pr.left)+"px","important");
    frq.style.setProperty("margin-right","0px","important");
    var targetGap=84;
    var currentGap=fr.top-visible.bottom;
    var currentMargin=parseFloat(getComputedStyle(frq).marginTop)||0;
    var adjustedMargin=currentMargin+(targetGap-currentGap);
    if(Math.abs(targetGap-currentGap)>0.5)frq.style.setProperty("margin-top",adjustedMargin+"px","important");
  }
  function schedule(){requestAnimationFrame(function(){alignFrq();setTimeout(alignFrq,80);});}
  window.addEventListener("load",schedule);
  window.addEventListener("resize",schedule);
  window.addEventListener("message",function(){schedule();});
  document.addEventListener("DOMContentLoaded",function(){schedule();setInterval(alignFrq,500);});
})();



} catch (error) {
  console.error("Chapter 17 script block 18 failed", error);
}
