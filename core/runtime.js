(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n};
const svgNS="http://www.w3.org/2000/svg";
function svgEl(name,attrs={}){const n=document.createElementNS(svgNS,name);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));return n}
function svgLabel(svg,x,y,value,cls="diagram-label"){const t=svgEl("text",{x,y,"text-anchor":"middle",class:cls});t.textContent=value;svg.append(t);return t}
function renderDiagram(b){
 const fig=el("figure","diagram diagram-"+b.variant);
 const viewBox=b.variant==="earth-layers"?"0 0 800 360":b.variant==="fault-cross-section"?"0 0 800 360":"0 0 800 280";
 const svg=svgEl("svg",{viewBox,role:"img","aria-label":b.alt||b.caption||"تصویر آموزشی"});
 if(b.variant==="earthquake-sequence"){
  const labels=[["نیرو","به سنگ‌کره"],["شکست","سنگ‌ها"],["انتشار","امواج لرزه‌ای"],["تغییر","سطح زمین"]];
  const fills=["#E8F0F5","#FCE8D5","#DDF1EF","#F7E7E5"];
  labels.forEach((lines,i)=>{const x=8+i*200;svg.append(svgEl("rect",{x,y:62,width:176,height:132,rx:22,fill:fills[i],stroke:["#54758B","#B76B32","#287C78","#B44A43"][i],"stroke-width":3}));svgLabel(svg,x+88,116,lines[0]);svgLabel(svg,x+88,150,lines[1]);if(i<3)svg.append(svgEl("path",{d:"M"+(x+180)+" 128 h14 m-6 -7 l7 7 -7 7",class:"diagram-arrow"}))});
  svgLabel(svg,400,246,"زنجیرهٔ علت و معلولی در متن درس","diagram-note");
 }else if(b.variant==="earth-layers"){
  svg.append(svgEl("circle",{cx:245,cy:180,r:145,fill:"#5F7685",stroke:"#304B5A","stroke-width":4}));
  svg.append(svgEl("circle",{cx:245,cy:180,r:132,fill:"#D9A15E"}));
  svg.append(svgEl("circle",{cx:245,cy:180,r:103,fill:"#E7C17C"}));
  svg.append(svgEl("circle",{cx:245,cy:180,r:73,fill:"#D97848"}));
  svg.append(svgEl("circle",{cx:245,cy:180,r:42,fill:"#F5D46C",stroke:"#9C632A","stroke-width":2}));
  const labels=[["سنگ‌کره","بخش سخت بیرونی"],["خمیرکره","حالت خمیری"],["گوشتهٔ زیرین","لایهٔ زیر خمیرکره"],["هستهٔ خارجی","بخش بیرونی هسته"],["هستهٔ داخلی","بخش مرکزی"]];
  labels.forEach((v,i)=>{const y=65+i*58;svg.append(svgEl("circle",{cx:470,cy:y-7,r:7,fill:["#5F7685","#D9A15E","#E7C17C","#D97848","#F5D46C"][i]}));svgLabel(svg,625,y,v[0]);svgLabel(svg,625,y+22,v[1],"diagram-note")});
  svgLabel(svg,245,350,"مقطع شماتیک؛ برای یادآوری نام لایه‌ها","diagram-note");
 }else if(b.variant==="fault-cross-section"){
  svg.append(svgEl("rect",{x:12,y:92,width:776,height:250,rx:16,fill:"#E8D6B6",stroke:"#9A805D","stroke-width":2}));
  [145,198,252,304].forEach((y,i)=>svg.append(svgEl("path",{d:"M20 "+y+" Q190 "+(y-14)+" 360 "+y+" L420 "+(y+18)+" Q600 "+(y+32)+" 780 "+(y+18),fill:"none",stroke:["#B38B5A","#D3A76A","#9E8669","#C29B6B"][i], "stroke-width":16,opacity:.85})));
  svg.append(svgEl("path",{d:"M382 90 L430 180 L396 245 L438 342",fill:"none",stroke:"#7E4639","stroke-width":8,"stroke-linecap":"round"}));
  svg.append(svgEl("circle",{cx:410,cy:235,r:10,fill:"#B42318",stroke:"#fff","stroke-width":3}));
  [34,64,96].forEach((r,i)=>svg.append(svgEl("circle",{cx:410,cy:235,r,fill:"none",stroke:"#167C91","stroke-width":4,opacity:1-i*.22})));
  svg.append(svgEl("path",{d:"M185 70 h150 m-12 -12 l12 12 -12 12 M615 70 H465 m12 -12 l-12 12 12 12",fill:"none",stroke:"#B76B32","stroke-width":5,"stroke-linecap":"round","stroke-linejoin":"round"}));
  svgLabel(svg,245,42,"نیرو","diagram-note");svgLabel(svg,560,42,"نیرو","diagram-note");
  svgLabel(svg,410,330,"محل شکستگی و آغاز انتشار موج","diagram-note");
 }else if(b.variant==="impact-categories"){
  const cards=[{x:12,c:"#DCEEF2",s:"#26768A",title:"بهداشتی",a:"آلودگی آب‌ها",b:"بیماری‌های واگیر",icon:"+"},{x:278,c:"#F7E8D9",s:"#B56B35",title:"ساختمانی",a:"ریزش آوار",b:"شکستن سد",icon:"⌂"},{x:544,c:"#E9E5F4",s:"#68558F",title:"اجتماعی",a:"از دست دادن عزیزان",b:"بیکاری",icon:"○"}];
  cards.forEach(c=>{svg.append(svgEl("rect",{x:c.x,y:28,width:244,height:220,rx:22,fill:c.c,stroke:c.s,"stroke-width":3}));svg.append(svgEl("circle",{cx:c.x+122,cy:88,r:34,fill:c.s}));svgLabel(svg,c.x+122,101,c.icon,"diagram-icon");svgLabel(svg,c.x+122,157,c.title);svgLabel(svg,c.x+122,195,c.a,"diagram-note");svgLabel(svg,c.x+122,222,c.b,"diagram-note")});
 }else if(b.variant==="safety-stages"){
  const cards=[{x:12,c:"#E3EEF5",s:"#426E8C",title:"پیش از وقوع",a:"مقاوم‌سازی",b:"مانور"},{x:278,c:"#FFF0D7",s:"#B77728",title:"هنگام وقوع",a:"حفظ خونسردی",b:"پناه‌گیری"},{x:544,c:"#E2F0E8",s:"#397653",title:"پس از وقوع",a:"کمک به مصدومان",b:"پیگیری هشدارها"}];
  cards.forEach((c,i)=>{svg.append(svgEl("rect",{x:c.x,y:26,width:244,height:224,rx:22,fill:c.c,stroke:c.s,"stroke-width":3}));svg.append(svgEl("circle",{cx:c.x+122,cy:88,r:34,fill:c.s,opacity:.15,stroke:c.s,"stroke-width":3}));svgLabel(svg,c.x+122,98,i===0?"⌂":i===1?"↓":"＋","diagram-icon");svgLabel(svg,c.x+122,158,c.title);svgLabel(svg,c.x+122,196,c.a,"diagram-note");svgLabel(svg,c.x+122,224,c.b,"diagram-note")});
 }else if(b.variant==="waterwheel"){
  svg.append(svgEl("rect",{x:10,y:215,width:780,height:112,rx:14,fill:"#A9D6DF"}));
  [0,1,2,3,4].forEach(i=>svg.append(svgEl("path",{d:"M"+(20+i*155)+" 252 q35 -16 70 0 t70 0",fill:"none",stroke:"#4A9CB1","stroke-width":4,opacity:.8})));
  svg.append(svgEl("circle",{cx:365,cy:172,r:94,fill:"#D9B27B",stroke:"#805B35","stroke-width":9}));
  svg.append(svgEl("circle",{cx:365,cy:172,r:16,fill:"#805B35"}));
  for(let i=0;i<12;i++){const a=i*Math.PI/6,x1=365+Math.cos(a)*20,y1=172+Math.sin(a)*20,x2=365+Math.cos(a)*88,y2=172+Math.sin(a)*88;svg.append(svgEl("path",{d:"M"+x1+" "+y1+" L"+x2+" "+y2,stroke:"#805B35","stroke-width":9,"stroke-linecap":"round"}))}
  svg.append(svgEl("path",{d:"M40 118 Q160 72 260 105 L260 215 L40 215 Z",fill:"#E7D6B8",stroke:"#92734E","stroke-width":3}));
  svg.append(svgEl("path",{d:"M60 116 L150 45 L240 116",fill:"#B97948",stroke:"#815332","stroke-width":5}));
  svg.append(svgEl("path",{d:"M480 204 L770 204 L770 215 L480 215 Z",fill:"#5B9368"}));
  svgLabel(svg,365,45,"چرخاب یا چرخ آب‌کشی","diagram-label");svgLabel(svg,365,310,"رودخانه","diagram-note");svgLabel(svg,150,185,"مسیر انتقال آب","diagram-note");
 }else if(b.variant==="knowledge-fields"){
  const cards=[{x:10,c:"#E5F0F6",s:"#39718C",t:"پزشکی",a:"رازی و ابن‌سینا",i:"✚"},{x:210,c:"#F7EBDD",s:"#A56B35",t:"شیمی",a:"جابر بن حیان",i:"⚗"},{x:410,c:"#E9F2E8",s:"#527B50",t:"ریاضیات",a:"خوارزمی و خیام",i:"∑"},{x:610,c:"#EEE9F6",s:"#735B94",t:"ستاره‌شناسی",a:"ابوریحان بیرونی",i:"✦"}];
  cards.forEach(c=>{svg.append(svgEl("rect",{x:c.x,y:35,width:180,height:205,rx:20,fill:c.c,stroke:c.s,"stroke-width":3}));svg.append(svgEl("circle",{cx:c.x+90,cy:92,r:35,fill:c.s}));svgLabel(svg,c.x+90,105,c.i,"diagram-icon");svgLabel(svg,c.x+90,165,c.t);svgLabel(svg,c.x+90,205,c.a,"diagram-note")});
 }else if(b.variant==="astronomy-observation"){
  svg.append(svgEl("rect",{x:12,y:18,width:776,height:310,rx:20,fill:"#182D4A"}));
  [[90,70],[170,110],[270,55],[490,75],[600,45],[710,112],[545,170]].forEach(([x,y])=>svg.append(svgEl("path",{d:"M"+x+" "+(y-9)+" v18 M"+(x-9)+" "+y+" h18",stroke:"#F4D88D","stroke-width":3,"stroke-linecap":"round"})));
  svg.append(svgEl("circle",{cx:400,cy:142,r:78,fill:"none",stroke:"#D9B36B","stroke-width":8}));
  svg.append(svgEl("circle",{cx:400,cy:142,r:54,fill:"none",stroke:"#D9B36B","stroke-width":3}));
  svg.append(svgEl("path",{d:"M400 64 V220 M322 142 H478 M345 87 L455 197 M455 87 L345 197",stroke:"#D9B36B","stroke-width":2,opacity:.8}));
  svg.append(svgEl("path",{d:"M315 245 L485 245 L520 310 L280 310 Z",fill:"#C28A4D",stroke:"#F0D8A5","stroke-width":3}));
  svg.append(svgEl("path",{d:"M340 242 L400 200 L460 242",fill:"none",stroke:"#F0D8A5","stroke-width":8,"stroke-linecap":"round"}));
  svgLabel(svg,400,288,"رصد و بررسی آسمان","diagram-label");
 }else throw Error("گونهٔ نمودار پشتیبانی‌نشده: "+b.variant);
 fig.append(svg);if(b.caption)fig.append(el("figcaption","diagram-caption",b.caption));return fig
}
function renderTimeline(b){
 const box=el("section","timeline-block"),items=b.items||[],min=Math.min(...items.map(x=>Number(x.startYear))),max=Math.max(...items.map(x=>Number(x.endYear)));
 const intro=el("p","muted","برای دیدن توضیح هر رویداد یا بازه، آن را انتخاب کن.");box.append(intro);
 const rows=el("div","timeline-rows");let selected=0;const detail=el("div","timeline-detail");const buttons=[];
 function choose(i){selected=i;buttons.forEach((btn,j)=>{btn.setAttribute("aria-pressed",String(i===j))});const item=items[i];detail.replaceChildren(el("h3","",item.label),el("p","",item.detail),el("p","timeline-source",item.sourceLabel))}
 items.forEach((item,i)=>{const row=el("button","timeline-row");row.type="button";row.setAttribute("aria-pressed","false");const time=el("span","timeline-time",item.timeLabel);const rail=el("span","timeline-rail");const bar=el("span","timeline-bar");const rawStart=(Number(item.startYear)-min)/(max-min||1)*100;const start=Math.min(98.5,Math.max(0,rawStart));const width=Math.min(100-start,Math.max(1.5,(Number(item.endYear)-Number(item.startYear))/(max-min||1)*100));bar.style.left=start+"%";bar.style.width=width+"%";rail.append(bar);row.append(time,rail,el("span","timeline-label",item.label));row.addEventListener("click",()=>choose(i));rows.append(row);buttons.push(row)});
 box.append(rows,detail);choose(0);return box
}
function renderSimulation(b){
 const box=el("section","simulation simulation-fault");
 const intro=el("p","simulation-intro",b.intro||"در این مدل، نیرو را به‌آرامی افزایش بده و سپس رهاسازی ناگهانی را اجرا کن.");
 const svg=svgEl("svg",{viewBox:"0 0 760 330",role:"img","aria-label":b.alt||"مدل مفهومی شکستگی و انتشار امواج لرزه‌ای"});
 svg.append(svgEl("rect",{x:8,y:105,width:744,height:215,rx:16,fill:"#E9D7B7",stroke:"#9C805D","stroke-width":2}));
 [150,205,260].forEach((y,i)=>svg.append(svgEl("path",{d:"M14 "+y+" Q160 "+(y-12)+" 330 "+y+" L410 "+(y+16)+" Q570 "+(y+26)+" 746 "+(y+12),fill:"none",stroke:["#B48B5B","#D2A66B","#A98A68"][i],"stroke-width":19,opacity:.8})));
 const left=svgEl("path",{d:"M12 108 L365 108 L382 180 L350 318 L12 318 Z",fill:"#B9A17F",stroke:"#80684C","stroke-width":3});
 const right=svgEl("path",{d:"M395 180 L378 108 L748 108 L748 318 L425 318 Z",fill:"#D2B58B",stroke:"#80684C","stroke-width":3});
 const fault=svgEl("path",{d:"M365 108 L395 180 L350 318",fill:"none",stroke:"#8E473A","stroke-width":7});
 const waveGroup=svgEl("g",{class:"simulation-waves"});
 const focus=svgEl("circle",{cx:380,cy:222,r:9,fill:"#B42318",stroke:"#fff","stroke-width":3});
 svg.append(left,right,fault,waveGroup,focus);
 svg.append(svgEl("path",{d:"M130 75 H300 m-14 -12 l14 12 -14 12 M630 75 H460 m14 -12 l-14 12 14 12",fill:"none",stroke:"#B76B32","stroke-width":5,"stroke-linecap":"round","stroke-linejoin":"round"}));
 svgLabel(svg,215,48,"نیرو","diagram-note");svgLabel(svg,545,48,"نیرو","diagram-note");
 const figure=el("figure","simulation-figure");figure.append(svg);
 const controls=el("div","simulation-controls");
 const label=el("label","simulation-label","میزان نیروی واردشده در مدل");
 const slider=document.createElement("input");slider.type="range";slider.min="0";slider.max="100";slider.step="10";slider.value="0";slider.className="simulation-slider";slider.setAttribute("aria-label","میزان نیروی واردشده در مدل");
 const meter=el("div","simulation-meter");const meterFill=el("span","simulation-meter-fill");meter.append(meterFill);
 const meterText=el("div","simulation-meter-text","کم");
 const actions=el("div","simulation-actions");const increase=el("button","button primary","افزایش نیرو");increase.type="button";const release=el("button","button","رهاسازی ناگهانی");release.type="button";release.disabled=true;const reset=el("button","button","شروع دوباره");reset.type="button";
 const status=el("p","simulation-status","مدل آماده است. با افزایش نیرو، تغییر شکل مدل را مشاهده کن.");status.setAttribute("aria-live","polite");
 label.append(slider);controls.append(label,meter,meterText,actions,status);actions.append(increase,release,reset);
 let force=0,released=false;
 function update(){slider.value=String(force);meterFill.style.width=force+"%";meterText.textContent=force<40?"نیرو کم است":force<70?"نیرو در حال افزایش است":"نیرو به آستانهٔ فرضی مدل نزدیک شده است";release.disabled=force<70||released;increase.disabled=force>=100||released;left.setAttribute("transform","translate("+(force*.07)+",0)");right.setAttribute("transform","translate("+(-force*.07)+",0)");status.textContent=released?"در مدل، شکست و لغزش رخ داده است؛ حلقه‌ها انتشار موج را به‌صورت شماتیک نشان می‌دهند.":force>=70?"در این مدل آموزشی به آستانهٔ فرضی رسیده‌ای؛ رهاسازی ناگهانی را اجرا کن.":"نیرو را بیشتر کن و به تغییر شکل دو بخش توجه کن."}
 increase.addEventListener("click",()=>{force=Math.min(100,force+10);update()});
 slider.addEventListener("input",()=>{if(!released){force=Number(slider.value);update()}});
 release.addEventListener("click",()=>{if(force<70||released)return;released=true;left.setAttribute("transform","translate(12,-15)");right.setAttribute("transform","translate(-12,15)");[34,64,96].forEach((r,i)=>waveGroup.append(svgEl("circle",{cx:380,cy:222,r,fill:"none",stroke:"#167C91","stroke-width":4,class:"wave-pulse","style":"animation-delay:"+(i*.22)+"s"})));update()});
 reset.addEventListener("click",()=>{force=0;released=false;waveGroup.replaceChildren();update()});
 box.append(intro,figure,controls,el("p","simulation-note",b.caveat||"این مدل فقط برای فهم رابطهٔ نیرو، شکستگی و انتشار موج ساخته شده است؛ عددها، آستانه و حرکت‌ها مقیاس واقعی زمین نیستند."));
 update();return box
}

function renderActivity(b){
 const box=el("section","activity activity-"+b.mode);
 if(b.title)box.append(el("h3","activity-title",b.title));
 if(b.prompt)box.append(el("p","activity-prompt",b.prompt));
 if(b.intro)box.append(el("p","activity-intro muted",b.intro));
 const feedback=el("p","activity-feedback","");feedback.setAttribute("aria-live","polite");feedback.hidden=true;
 const actions=el("div","activity-actions");
 const check=el("button","button primary","بررسی پاسخ");check.type="button";
 const reset=el("button","button","شروع دوباره");reset.type="button";
 actions.append(check,reset);
 if(b.mode==="predict"){
  const options=el("div","activity-options");let attempts=0,solved=false;
  (b.options||[]).forEach((o,i)=>{const label=el("label","activity-option"),input=document.createElement("input");input.type="radio";input.name="activity-"+b.id;input.value=String(i);label.append(input,el("span","",o.text));options.append(label)});
  check.addEventListener("click",()=>{if(solved)return;const chosen=$('input[name="activity-'+CSS.escape(b.id)+'"]:checked',options);feedback.hidden=false;if(!chosen){feedback.textContent="ابتدا پیش‌بینی خودت را انتخاب کن.";return}attempts++;if(Number(chosen.value)===b.answerIndex){solved=true;feedback.className="activity-feedback feedback-good";feedback.textContent=(b.feedbackCorrect||"پیش‌بینی درست است.")+" تلاش: "+attempts+".";check.disabled=true;options.querySelectorAll("input").forEach(x=>x.disabled=true)}else{feedback.className="activity-feedback feedback-bad";feedback.textContent=(b.feedbackIncorrect||"این پیش‌بینی با مدل سازگار نیست.")+" دوباره فکر کن و انتخابت را تغییر بده."}});
  reset.addEventListener("click",()=>{attempts=0;solved=false;options.querySelectorAll("input").forEach(x=>{x.checked=false;x.disabled=false});check.disabled=false;feedback.hidden=true});
  box.append(options,actions,feedback);return box;
 }
 if(b.mode==="classify"){
  const categories=el("div","activity-categories"),itemsBox=el("div","activity-items"),assigned={},itemNodes={},categoryNames={};let selected=null,attempts=0;
  (b.categories||[]).forEach(c=>{categoryNames[c.id]=c.title;const btn=el("button","activity-category",c.title);btn.type="button";btn.addEventListener("click",()=>{if(!selected){feedback.hidden=false;feedback.className="activity-feedback";feedback.textContent="ابتدا یکی از کارت‌ها را انتخاب کن.";return}assigned[selected]=c.id;itemNodes[selected].classList.add("is-assigned");itemNodes[selected].querySelector(".activity-assignment").textContent="دسته: "+c.title;itemNodes[selected].classList.remove("is-correct","is-incorrect");itemNodes[selected].setAttribute("aria-pressed","false");selected=null;categories.querySelectorAll("button").forEach(x=>x.classList.remove("is-selected"))});categories.append(btn)});
  (b.items||[]).forEach(item=>{const btn=el("button","activity-item"),name=el("span","activity-item-text",item.text),assignment=el("span","activity-assignment","هنوز دسته‌ای انتخاب نشده");btn.type="button";btn.append(name,assignment);btn.setAttribute("aria-pressed","false");btn.addEventListener("click",()=>{selected=item.id;itemsBox.querySelectorAll(".activity-item").forEach(x=>x.setAttribute("aria-pressed","false"));btn.setAttribute("aria-pressed","true");categories.querySelectorAll("button").forEach(x=>x.classList.remove("is-selected"));feedback.hidden=true});itemsBox.append(btn);itemNodes[item.id]=btn});
  check.addEventListener("click",()=>{const missing=(b.items||[]).filter(x=>!assigned[x.id]);if(missing.length){feedback.hidden=false;feedback.className="activity-feedback feedback-bad";feedback.textContent="هنوز "+missing.length+" کارت دسته‌بندی نشده است.";return}attempts++;let correct=0;(b.items||[]).forEach(item=>{const node=itemNodes[item.id],ok=assigned[item.id]===item.categoryId;node.classList.toggle("is-correct",ok);node.classList.toggle("is-incorrect",!ok);if(ok)correct++});feedback.hidden=false;feedback.className="activity-feedback "+(correct===(b.items||[]).length?"feedback-good":"feedback-bad");feedback.textContent=correct===(b.items||[]).length?(b.feedbackCorrect||"همهٔ کارت‌ها درست دسته‌بندی شدند.")+" تعداد تلاش: "+attempts+".":correct+" از "+(b.items||[]).length+" مورد درست است. کارت‌های قرمز را دوباره انتخاب و اصلاح کن."});
  reset.addEventListener("click",()=>{Object.keys(assigned).forEach(k=>delete assigned[k]);selected=null;attempts=0;Object.values(itemNodes).forEach(n=>{n.classList.remove("is-assigned","is-correct","is-incorrect");n.setAttribute("aria-pressed","false");n.querySelector(".activity-assignment").textContent="هنوز دسته‌ای انتخاب نشده"});categories.querySelectorAll("button").forEach(x=>x.classList.remove("is-selected"));feedback.hidden=true});
  box.append(el("p","activity-instruction","یک کارت را انتخاب کن؛ سپس دستهٔ مناسب آن را بزن. برای اصلاح، هر کارت را دوباره انتخاب کن."),itemsBox,categories,actions,feedback);return box;
 }
 if(b.mode==="sequence"){
  const list=el("ol","activity-sequence");let order=(b.items||[]).map(x=>x.id),attempts=0;
  const render=()=>{list.replaceChildren();order.forEach((id,index)=>{const item=(b.items||[]).find(x=>x.id===id),li=el("li","activity-sequence-row"),label=el("span","activity-sequence-text",item?.text||id),controls=el("span","activity-move-controls"),up=el("button","activity-move","بالا"),down=el("button","activity-move","پایین");up.type=down.type="button";up.disabled=index===0;down.disabled=index===order.length-1;up.setAttribute("aria-label","انتقال "+(item?.text||"مورد")+" به بالا");down.setAttribute("aria-label","انتقال "+(item?.text||"مورد")+" به پایین");up.addEventListener("click",()=>move(index,-1));down.addEventListener("click",()=>move(index,1));controls.append(up,down);li.append(label,controls);list.append(li)})};
  const move=(index,delta)=>{const target=index+delta;if(target<0||target>=order.length)return;[order[index],order[target]]=[order[target],order[index]];list.classList.remove("is-checked");render();feedback.hidden=true};
  check.addEventListener("click",()=>{attempts++;const right=order.every((id,i)=>id===b.correctOrder[i]);list.classList.add("is-checked");list.querySelectorAll(".activity-sequence-row").forEach((row,i)=>{row.classList.toggle("is-correct",order[i]===b.correctOrder[i]);row.classList.toggle("is-incorrect",order[i]!==b.correctOrder[i])});feedback.hidden=false;feedback.className="activity-feedback "+(right?"feedback-good":"feedback-bad");feedback.textContent=right?(b.feedbackCorrect||"ترتیب درست است.")+" تعداد تلاش: "+attempts+".":"ترتیب هنوز کامل درست نیست. فقط مواردی را که با کادر قرمز مشخص شده‌اند جابه‌جا کن."});
  reset.addEventListener("click",()=>{order=(b.items||[]).map(x=>x.id);attempts=0;list.classList.remove("is-checked");render();feedback.hidden=true});
  render();box.append(el("p","activity-instruction","با دکمه‌های بالا و پایین، مراحل را مرتب کن؛ سپس ترتیب را بررسی کن."),list,actions,feedback);return box;
 }
 throw Error("گونهٔ فعالیت پشتیبانی‌نشده: "+b.mode);
}

function renderBlock(b){const w=el("section","block");w.dataset.blockId=b.id||"";
if(b.type==="activity")w.append(renderActivity(b));else if(b.type==="simulation")w.append(renderSimulation(b));else if(b.type==="diagram")w.append(renderDiagram(b));else if(b.type==="timeline")w.append(renderTimeline(b));else if(b.type==="paragraph")w.append(el("p","",b.text||""));
else if(b.type==="heading"){const h=el("h"+Math.min(3,Math.max(2,Number(b.level)||2)),"",b.text||"");w.append(h)}
else if(b.type==="callout"){const n=el("div","callout",b.text||"");n.dataset.tone=b.tone||"info";w.append(n)}
else if(b.type==="list"||b.type==="steps"){const l=el(b.type==="steps"?"ol":"ul","step-list");(b.items||[]).forEach(x=>l.append(el("li","",x)));w.append(l)}
else if(b.type==="reveal"){const box=el("div","reveal"),btn=el("button","button",b.label||"نمایش توضیح"),body=el("div","reveal-content",b.content||"");btn.type="button";btn.setAttribute("aria-expanded","false");body.hidden=true;btn.addEventListener("click",()=>{body.hidden=!body.hidden;btn.setAttribute("aria-expanded",String(!body.hidden));btn.textContent=body.hidden?(b.label||"نمایش توضیح"):"بستن توضیح"});box.append(btn,body);w.append(box)}
else if(b.type==="quickCheck"){const q=el("div","question");q.append(el("h3","",b.prompt||""));(b.options||[]).forEach((o,i)=>{const lab=el("label","option"),input=document.createElement("input");input.type="radio";input.name="quick-"+b.id;input.value=String(i);lab.append(input,el("span","",o.text));q.append(lab)});const btn=el("button","button primary","بررسی پاسخ");btn.type="button";const feedback=el("p","feedback","");feedback.hidden=true;feedback.setAttribute("aria-live","polite");btn.addEventListener("click",()=>{const chosen=$('input[name="quick-'+CSS.escape(b.id)+'"]:checked',q);feedback.hidden=false;if(!chosen){feedback.textContent="ابتدا یک گزینه انتخاب کن.";return}const ok=Number(chosen.value)===b.answerIndex;feedback.className=ok?"feedback feedback-good":"feedback feedback-bad";feedback.textContent=ok?(b.feedbackCorrect||"درست است."):(b.feedbackIncorrect||"دوباره بررسی کن.");btn.textContent=ok?"پاسخ ثبت شد":"دوباره بررسی کن";if(ok){q.querySelectorAll("input").forEach(i=>i.disabled=true);btn.disabled=true}else{q.querySelectorAll("input").forEach(i=>i.disabled=false)}});q.append(btn,feedback);w.append(q)}
else throw Error("بلوک پشتیبانی‌نشده: "+b.type);return w}
function renderLearning(data){const pages=$("#lesson-pages"),nav=$("#lesson-nav");pages.replaceChildren();nav.replaceChildren();data.pages.forEach((p,i)=>{const article=el("article","page"+(i===0?" active":""));article.id="page-"+p.id;article.hidden=i!==0;article.append(el("h2","",p.title));p.blocks.forEach(b=>article.append(renderBlock(b)));pages.append(article);const li=el("li"),btn=el("button","nav-button",p.title);btn.type="button";btn.addEventListener("click",()=>show(i));li.append(btn);nav.append(li)});
let current=0;const all=[...pages.children],buttons=[...nav.querySelectorAll("button")];function show(i){current=Math.max(0,Math.min(i,all.length-1));all.forEach((p,j)=>{p.hidden=j!==current;p.classList.toggle("active",j===current)});buttons.forEach((b,j)=>j===current?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));$("#prev-page").disabled=current===0;$("#next-page").disabled=current===all.length-1;const percent=Math.round((current+1)/all.length*100);$("#progress-fill").style.width=percent+"%";const track=$(".progress-track");track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");track.setAttribute("aria-valuenow",String(percent));$("#progress-label").textContent=(current+1)+" از "+all.length;$("#main-content").focus({preventScroll:true})}$("#prev-page").addEventListener("click",()=>show(current-1));$("#next-page").addEventListener("click",()=>show(current+1));show(0)}
function toAsciiDigits(v){return String(v??"").replace(/[۰-۹٠-٩]/g,ch=>{const code=ch.charCodeAt(0);return String(code>=0x0660&&code<=0x0669?code-0x0660:code-0x06f0)})}
function normalize(v){return toAsciiDigits(v).replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/\u200c/g," ").trim().replace(/\s+/g," ").toLocaleLowerCase("fa")}
function grade(a,answers){const rules=a.rules||{},minEvidence=Number(rules.minEvidence??2),masteryRatio=Number(rules.masteryRatio??.8),developingRatio=Number(rules.developingRatio??.4);const evidence=a.questions.map(q=>{const raw=answers[q.id],answered=raw!==undefined&&String(raw).trim()!=="";let correct=false;if(q.type==="singleChoice"||q.type==="trueFalse")correct=answered&&String(raw)===String(q.answer);else if(q.type==="numeric"){const n=Number(toAsciiDigits(String(raw)).replace(/[،٫,]/g,"."));correct=answered&&Number.isFinite(n)&&Math.abs(n-Number(q.answer))<=Number(q.tolerance||0)}else if(q.type==="shortText")correct=answered&&(q.acceptedAnswers||[]).some(x=>normalize(x)===normalize(raw));const optionText=(q.options||[]).find(o=>String(o.value)===String(raw))?.text;const expected=q.type==="singleChoice"||q.type==="trueFalse"?(q.options||[]).find(o=>String(o.value)===String(q.answer))?.text:q.type==="numeric"?new Intl.NumberFormat("fa-IR").format(Number(q.answer)):(q.acceptedAnswers||[])[0]||"";return{questionId:q.id,prompt:q.prompt,skillId:q.skillId,objectiveIds:q.objectiveIds||[],difficulty:q.difficulty||"unspecified",sourceRef:q.sourceRef||null,evidenceWeight:Number(q.evidenceWeight??1),answered,studentAnswer:optionText||String(raw??""),expectedAnswer:expected,correct,feedback:correct?q.feedbackCorrect:q.feedbackIncorrect,misconception:q.misconception||"",pointsEarned:correct?Number(q.points??1):0,pointsPossible:Number(q.points??1)}});
const skills=a.skills.map(s=>{const rows=evidence.filter(e=>e.skillId===s.id&&e.answered),correct=rows.filter(e=>e.correct).length,totalWeight=rows.reduce((n,e)=>n+e.evidenceWeight,0),correctWeight=rows.filter(e=>e.correct).reduce((n,e)=>n+e.evidenceWeight,0);let status="شواهد کافی نیست";if(rows.length>=minEvidence&&totalWeight>0){const ratio=correctWeight/totalWeight;status=ratio>=masteryRatio?"مسلط در این آزمون":ratio>=developingRatio?"در حال پیشرفت":"نیازمند تمرین"}return{...s,status,answered:rows.length,correct}});return{evidence,skills,earned:evidence.reduce((n,e)=>n+e.pointsEarned,0),possible:evidence.reduce((n,e)=>n+e.pointsPossible,0)}}
function renderAssessment(data){
 const a=data.assessment,form=$("#assessment-form"),questions=$("#assessment-questions");
 $("#assessment-meta").textContent="تعداد پرسش‌ها: "+new Intl.NumberFormat("fa-IR").format(a.questions.length)+" | زمان پیشنهادی: "+new Intl.NumberFormat("fa-IR").format(a.durationMinutes||10)+" دقیقه";
 $("#assessment-instructions").textContent=a.instructions||"همهٔ پرسش‌ها را با دقت پاسخ بده. پاسخ‌ها فقط روی همین دستگاه بررسی می‌شوند.";
 questions.replaceChildren();
 a.questions.forEach((q,i)=>{
  const field=document.createElement("fieldset");field.className="question";field.dataset.questionId=q.id;
  const legend=el("legend","","سؤال "+new Intl.NumberFormat("fa-IR").format(i+1)+" | "+q.prompt);field.append(legend);
  if(q.type==="singleChoice"||q.type==="trueFalse"){
   (q.options||[]).forEach(o=>{const lab=el("label","option"),input=document.createElement("input");input.type="radio";input.name=q.id;input.value=String(o.value);lab.append(input,document.createTextNode(o.text));field.append(lab)});
  }else{const input=el("input","answer-input");input.name=q.id;input.type="text";if(q.type==="numeric")input.inputMode="decimal";input.setAttribute("aria-label",q.prompt);field.append(input)}
  questions.append(field)
 });
 $("#assessment-start").addEventListener("click",()=>{if(!$("#student-name").value.trim()){$("#student-error").textContent="نام و نام خانوادگی را وارد کن.";$("#student-name").focus();return}$("#student-step").hidden=true;form.hidden=false;form.querySelector("input")?.focus()});
 form.addEventListener("submit",e=>{
  e.preventDefault();
  $("#assessment-message").textContent="";
  const answers={};
  a.questions.forEach(q=>{const selected=form.querySelector('input[type="radio"][name="'+CSS.escape(q.id)+'"]:checked'),input=form.querySelector('input:not([type="radio"])[name="'+CSS.escape(q.id)+'"]');answers[q.id]=selected?selected.value:input?.value??""});
  const missing=a.questions.filter(q=>answers[q.id]==="");
  form.querySelectorAll(".question").forEach(field=>{field.classList.remove("missing-answer");field.querySelectorAll("[aria-invalid=true]").forEach(x=>x.removeAttribute("aria-invalid"))});
  if(missing.length){
   const format=new Intl.NumberFormat("fa-IR"),labels=missing.map(q=>format.format(a.questions.indexOf(q)+1)).join("، ");
   missing.forEach(q=>{const field=form.querySelector('[data-question-id="'+CSS.escape(q.id)+'"]');field?.classList.add("missing-answer");field?.querySelector("input")?.setAttribute("aria-invalid","true")});
   $("#assessment-message").textContent="به "+format.format(missing.length)+" سؤال پاسخ نداده‌ای (شمارهٔ سؤال: "+labels+")؛ پاسخ‌ها را کامل کن.";
   form.querySelector('[name="'+CSS.escape(missing[0].id)+'"]')?.focus();return;
  }
  const result=grade(a,answers),target=$("#report-content");target.replaceChildren();
  const report=el("div","report");
  const heading=el("header","report-heading");
  heading.append(el("div","report-kicker","کارنامهٔ ارزشیابی یادگیری"),el("h2","",a.title),el("p","", "دانش‌آموز: "+$("#student-name").value.trim()),el("p","report-meta", "درس: "+a.subject+" | پایه: "+data.grade+" | تاریخ: "+new Intl.DateTimeFormat("fa-IR").format(new Date())));
  report.append(heading);
  const correctCount=result.evidence.filter(x=>x.correct).length,wrongCount=result.evidence.length-correctCount,percent=result.possible?Math.round(result.earned/result.possible*100):0;
  const summary=el("section","report-summary");
  const metrics=el("div","report-metrics");
  [[ "امتیاز کسب‌شده",result.earned+" از "+result.possible],["پاسخ درست",correctCount+" از "+result.evidence.length],["پاسخ نیازمند اصلاح",wrongCount+" سؤال"]].forEach(v=>{const card=el("div","report-metric");card.append(el("span","",v[0]),el("strong","",v[1]));metrics.append(card)});
  summary.append(metrics,el("p","report-percent","درصد پاسخ‌های درست: "+new Intl.NumberFormat("fa-IR").format(percent)+"٪"));
  report.append(summary);
  const skillTitle=el("h3","report-section-title","وضعیت مهارت‌ها");
  const tableWrap=el("div","table-wrap report-table-wrap"),table=document.createElement("table");table.className="skill-table";
  const thead=document.createElement("thead"),headRow=document.createElement("tr");
  ["مهارت","پاسخ درست","وضعیت","گام بعدی"].forEach(t=>headRow.append(el("th","",t)));thead.append(headRow);table.append(thead);
  const tbody=document.createElement("tbody");
  result.skills.forEach(skill=>{const tr=document.createElement("tr");const cls=skill.status==="مسلط در این آزمون"?"skill-good":skill.status==="در حال پیشرفت"?"skill-progress":skill.status==="نیازمند تمرین"?"skill-needs":"skill-unknown";tr.className=cls;tr.append(el("td","",skill.title),el("td","",skill.correct+" از "+skill.answered),el("td","",skill.status),el("td","",skill.nextStep||"—"));tbody.append(tr)});
  table.append(tbody);tableWrap.append(table);report.append(skillTitle,tableWrap);
  report.append(el("h3","report-section-title","بررسی تک‌تک پاسخ‌ها"));
  result.evidence.forEach((item,i)=>{
   const card=el("section","question-feedback "+(item.correct?"is-correct":"is-incorrect"));
   const top=el("div","question-feedback-top");top.append(el("strong","","سؤال "+new Intl.NumberFormat("fa-IR").format(i+1)),el("span",item.correct?"result-pill result-correct":"result-pill result-incorrect",item.correct?"درست":"نادرست"));
   card.append(top,el("p","question-feedback-prompt",item.prompt));
   const student=el("div",item.correct?"answer-correct":"answer-wrong");student.append(el("strong","","پاسخ ثبت‌شده: "),document.createTextNode(item.studentAnswer||"—"));card.append(student);
   if(!item.correct){const expected=el("div","answer-key");expected.append(el("strong","","پاسخ صحیح: "),document.createTextNode(item.expectedAnswer||"در متن پاسخ معیار جداگانه ثبت نشده است."));card.append(expected)}
   card.append(el("p",item.correct?"feedback feedback-good":"feedback feedback-bad",item.feedback|| (item.correct?"پاسخ درست است.":"پاسخ نیازمند بازبینی است.")));
   if(!item.correct&&item.misconception)card.append(el("p","misconception-note","نکته برای اصلاح: "+item.misconception));
   if(item.sourceRef)card.append(el("p","question-source","منبع: "+item.sourceRef));
   report.append(card);
  });
  report.append(el("p","report-disclaimer","این کارنامه بازخوردی از همین ارزشیابی است و به‌تنهایی معیار قطعی توانایی دانش‌آموز نیست."));
  target.append(report);form.hidden=true;$("#report-panel").hidden=false;$("#report-actions").hidden=false;$("#report-panel").focus({preventScroll:true});
 });
 $("#print-report").addEventListener("click",()=>window.print());
 $("#restart-assessment").addEventListener("click",()=>location.reload());
}
function start(){const data=JSON.parse($("#lesson-data").textContent),app=$("#app");document.title=data.title+" | کلاس‌یار";app.dataset.theme=data.theme?.appearance||"light";document.documentElement.dataset.theme=app.dataset.theme;app.dataset.palette=data.theme?.palette||"neutral";$("#theme-toggle").setAttribute("aria-pressed",String(app.dataset.theme==="dark"));$("#brand-name").textContent="کلاس‌یار | یادگیری تعاملی";$("#subject-label").textContent=data.subject;$("#product-title").textContent=data.title;$("#product-intro").textContent=data.description||"";if(data.productType==="assessment"){ $("#learning-layout").hidden=true;$("#assessment-layout").hidden=false;renderAssessment(data)}else renderLearning(data);$("#theme-toggle").textContent=app.dataset.theme==="dark"?"حالت روشن":"حالت تیره";$("#theme-toggle").addEventListener("click",()=>{const dark=app.dataset.theme!=="dark";app.dataset.theme=dark?"dark":"light";document.documentElement.dataset.theme=app.dataset.theme;$("#theme-toggle").setAttribute("aria-pressed",String(dark));$("#theme-toggle").textContent=dark?"حالت روشن":"حالت تیره"})}
document.addEventListener("DOMContentLoaded",()=>{try{start()}catch(e){const box=$("#fatal-error");box.hidden=false;box.textContent="بارگذاری محتوا با مشکل روبه‌رو شد: "+e.message;console.error(e)}});
})();