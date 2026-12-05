/* StayBuddy — Kgent mini room (3D) · fan wall · chat */
window.SBRoomInit=function(X){
try{SBLayout(X)}catch(e){}
const {B,P,GU,KPH,KMAP,VIBE,T,tx,esc,toast,portrait,t}=X;
/* ── Kgent mini room (3D) · fan wall · chat ── */
const RT=56,RN=8;
const HOB={
 korean:["📚","Korean study corner","한국어 공부 코너","My TOPIK flashcards and the phrases guests ask for most.","토픽 단어카드랑 게스트들이 제일 많이 묻는 표현 모음."],
 cafe:["☕","Café list","카페 리스트","40+ cafés tested. Ask me for the quiet ones.","직접 가본 카페 40곳+. 조용한 곳은 저한테 물어보세요."],
 kpop:["🎤","Lightstick shelf","응원봉 선반","Concert days are my cardio. Ticketing tips included.","콘서트 날이 제 유산소예요. 티켓팅 팁도 알려드려요."],
 beauty:["💄","Vanity corner","화장대 코너","Olive Young route planned by skin type.","피부 타입별 올리브영 동선 짜드려요."],
 food:["🍜","Ramyeon stash","라면 창고","My top 10 cheap eats live on this shelf.","가성비 맛집 TOP 10 리스트가 여기 있어요."],
 hiking:["🎒","Hiking gear","등산 장비","Sunrise hikes every other Saturday.","격주 토요일마다 일출 산행해요."],
 photo:["📷","Film camera","필름 카메라","I'll shoot your first-month photos.","첫 달 사진은 제가 찍어드릴게요."],
 shopping:["🛍️","Haul corner","쇼핑 하울","Markets > malls. I'll show you why.","백화점보다 시장! 이유를 보여드릴게요."],
 study:["🎓","Campus desk","캠퍼스 책상","Language school survival notes.","어학당 생존 노트."],
 housing:["🔑","Key board","열쇠 보드","Every contract line, read together.","계약서 한 줄 한 줄 같이 읽어요."],
 sim:["📱","Gadget dock","가젯 독","SIM, bank app, delivery apps — set up in one go.","유심·은행앱·배달앱 한 번에 세팅."],
 visa:["🗂️","Paperwork binder","서류 바인더","ARC checklist, already printed for you.","외국인등록 체크리스트, 이미 뽑아놨어요."],
 hospital:["🩺","First-aid kit","구급 상자","Clinic + pharmacy, I translate every word.","병원·약국, 한 마디도 빠짐없이 통역해요."]
};
const DECO=[["🪴","Plant","화분"],["🧸","Teddy","곰인형"],["🎸","Guitar","기타"],["🎮","Console","게임기"],["🐱","Cat","고양이"],["💡","Lamp","조명"],["🎧","Headphones","헤드폰"],["🕯️","Candle","캔들"],["🌙","Moon light","달 조명"],["🖼️","Canvas","캔버스"],["🛹","Skateboard","스케이트보드"],["🏀","Ball","농구공"]];
const FURN={bed:["🛏️","Bed","침대",2,3],desk:["🪑","Desk","책상",2,1],shelf:["📚","Bookshelf","책장",1,2],sofa:["🛋️","Sofa","소파",2,1],table:["🍵","Tea table","티 테이블",1,1],rug:["⭕","Rug","러그",3,3]};
const WALLS=["#FDE7EC","#E3F1FF","#E6F6EE","repeating-linear-gradient(90deg,#FFF6E8 0 22px,#FBE9D2 22px 44px)","radial-gradient(circle at 20% 30%,#fff 0 1.5px,transparent 2px) 0 0/46px 46px,linear-gradient(#2C2F6B,#5B4C8F)","repeating-linear-gradient(0deg,#E9B9A0 0 18px,#D99C80 18px 20px)"];
const FLOORS=["repeating-linear-gradient(90deg,#D9A877 0 56px,#CF9C6B 56px 112px)","repeating-conic-gradient(#F4EFE8 0 25%,#E3D9CC 0 50%) 0 0/112px 112px","repeating-linear-gradient(45deg,#CDEBDD 0 28px,#BFE3D2 28px 56px)","#C9B8F0"];
const MOODS=[["☕","Cozy","아늑"],["✨","Excited","설렘"],["📚","Studying","공부중"],["🎧","Chill","여유"],["🔥","Busy","바쁨"]];
const FANS=["Priya","Kenji","Ava","Marie","Lucia","Tom"];
const RS={};let RID=0;
function rKey(n){return "sb-room-"+n}
function defRoom(n,b){
 const k=b.k,col=P[n].c;
 const it=[
  {id:++RID,f:"bed",x:5,y:0,c:col},
  {id:++RID,f:"shelf",x:0,y:1},
  {id:++RID,f:"desk",x:2,y:0},
  {id:++RID,f:"rug",x:2,y:3,c:"#FFFFFF"},
  {id:++RID,f:"sofa",x:0,y:6,c:"#B79BFF"},
  {id:++RID,e:"💻",x:2.5,y:0,z:46},
  {id:++RID,h:k[0],x:3.5,y:0.2,z:46},
  {id:++RID,e:"🪴",x:7.4,y:4},
  {id:++RID,h:k[1],x:6,y:6.5},
  {id:++RID,h:k[2]||"cafe",x:1,y:4.5},
  {id:++RID,e:"🐱",x:4.6,y:5.4}
 ];
 if(k[3])it.push({id:++RID,h:k[3],x:7.3,y:7.3});
 return {items:it,wp:0,fl:0,mood:0,av:{x:3.5,y:4},gv:{x:5.5,y:6.8},note:null};
}
function cube(w,d,h,c){
 return `<div class="cb" style="width:${w}px;height:${d}px"><i class="ct" style="width:${w}px;height:${d}px;background:${c};transform:translateZ(${h}px)"></i><i class="c1" style="width:${w}px;height:${h}px;background:${c};transform:rotateX(90deg)"></i><i class="c2" style="width:${w}px;height:${h}px;background:${c};transform:translateY(${d}px) rotateX(90deg)"></i><i class="c3" style="width:${h}px;height:${d}px;background:${c};transform:rotateY(-90deg)"></i><i class="c4" style="width:${h}px;height:${d}px;background:${c};transform:translateX(${w}px) rotateY(-90deg)"></i></div>`;
}
const pt=(x,y,z,html)=>`<div class="rm-pt" style="left:${x}px;top:${y}px;transform:translateZ(${z}px)">${html}</div>`;
function furn(f,c){
 const T=RT;
 switch(f){
  case"bed":return pt(4,4,0,cube(2*T-8,3*T-8,18,"#B07A4E"))+pt(4,4,0,cube(2*T-8,8,58,"#8A5A34"))+pt(8,12,18,cube(2*T-16,3*T-20,12,"#FFFFFF"))+pt(16,18,30,cube(2*T-32,30,8,"#FDF6EE"))+pt(6,1.25*T,30,cube(2*T-12,1.65*T,5,c||"#7FB2FF"));
  case"desk":return pt(6,8,0,cube(6,T-14,42,"#8A5A34"))+pt(2*T-12,8,0,cube(6,T-14,42,"#8A5A34"))+pt(2,4,42,cube(2*T-4,T-6,6,"#D9A877"));
  case"shelf":return pt(4,4,0,cube(T-14,2*T-8,96,"#B07A4E"))+[22,48,74].map(z=>pt(T-12,10,z,cube(4,2*T-20,16,"repeating-linear-gradient(180deg,#E5484D 0 10px,#1C2E8C 10px 18px,#FFC24B 18px 26px,#2E9E68 26px 34px)"))).join("");
  case"sofa":return pt(4,10,0,cube(2*T-8,T-14,22,c))+pt(4,T-16,0,cube(2*T-8,12,48,c))+pt(4,10,0,cube(12,T-14,34,c))+pt(2*T-16,10,0,cube(12,T-14,34,c));
  case"table":return pt(12,12,0,cube(T-24,T-24,26,"#F4F1EA"))+pt(8,8,26,cube(T-16,T-16,5,"#D9A877"));
  case"rug":return `<div class="rm-rug" style="left:6px;top:6px;width:${3*T-12}px;height:${3*T-12}px;background:repeating-radial-gradient(circle,#FDE0E7 0 12px,${c&&c!=="#FFFFFF"?c:"#fff"} 12px 24px)"></div>`;
 }
 return"";
}
function bb(x,y,z,inner,sh){return (sh?`<div class="rm-sh" style="left:${x}px;top:${y}px"></div>`:"")+`<div class="rm-bb" style="left:${x}px;top:${y}px;--z:${z||0}px">${inner}</div>`}
function itemHTML(o){
 const T=RT;
 if(o.f){const F=FURN[o.f];return `<div class="rm-it" data-id="${o.id}" style="left:${o.x*T}px;top:${o.y*T}px;width:${F[3]*T}px;height:${F[4]*T}px">${furn(o.f,o.c)}</div>`}
 const e=o.h?HOB[o.h][0]:o.e;
 return `<div class="rm-it" data-id="${o.id}" style="left:${o.x*T}px;top:${o.y*T}px">${bb(0,0,o.z,`<div class="rm-sp" data-id="${o.id}">${e}</div>`,!o.z)}</div>`;
}
function avHTML(cls,p,name,g){return `<div class="rm-av ${cls}">${bb(0,0,0,`<div class="rm-ava"><span class="nm${g?" g":""}">${name}</span><div class="bd">${portrait(p)}</div></div>`,true)}</div>`}
function roomHTML(n){
 const b=B.find(x=>x.n===n),p=P[n];
 const ph=KPH[n]?`<img src="${KPH[n]}" alt="">`:portrait(p);
 const k0=HOB[b.k[0]],k1=HOB[b.k[1]];
 return `<div class="km-room">
 <section class="rm-left">
  <header class="rm-hd"><div class="rm-me">${ph}</div><div class="rm-tt"><b>${t(n+"'s mini room",n+"의 미니룸")}</b><small>TODAY <em>${b.v%89+11}</em> · TOTAL ${(b.v*13+420).toLocaleString()}</small></div>
   <div class="rm-mode"><button type="button" data-rmode="own" class="on">${t("My room (Kgent)","내 방 모드 (Kgent)")}</button><button type="button" data-rmode="vis">${t("Visitor view","방문자 보기")}</button></div></header>
  <div class="rm-stage" id="rmStage">
   <div class="rm-world" id="rmWorld">
    <div class="rm-wall rm-wb"><div class="rm-win"><i></i></div><div class="rm-frm">${ph}</div><div class="rm-pst"><b>${k0[0]}</b>${t(k0[1],k0[2])}</div></div>
    <div class="rm-wall rm-wl"><div class="rm-wli"><div class="rm-shf"><span style="left:8px">${k1[0]}</span><span style="left:52px">🏆</span><span style="left:96px">🌵</span><span style="left:136px">📸</span></div><div class="rm-clk"></div><div class="rm-pen">${b.k.slice(0,3).map(k=>`<span>${tx(KMAP[k])}</span>`).join("")}</div></div></div>
    <div class="rm-floor"></div>
    <div class="rm-tiles">${"<i></i>".repeat(RN*RN)}</div>
    <div id="rmItems"></div>
    <div id="rmAvs"></div>
   </div>
   <div class="rm-ov">
    <div class="rm-note"><h5>ABOUT ME</h5><p id="rmNote"></p><span class="mood" id="rmMood"></span></div>
    <button type="button" class="rm-dbtn" id="rmDeco">✨ ${t("Decorate","꾸미기")}</button>
    <button type="button" class="rm-bgm" id="rmBgm"><span class="rm-pl">▶</span><span class="rm-eq"><i></i><i></i><i></i></span><span>BGM · ${t(VIBE[p.v].en,VIBE[p.v].ko)} (lo-fi)</span></button>
    <div class="rm-hint" id="rmHint"></div>
    <div class="rm-ctl"><button type="button" data-rot="-1" aria-label="Rotate left">⟲</button><button type="button" data-rot="1" aria-label="Rotate right">⟳</button><button type="button" data-zm="-1" aria-label="Zoom out">−</button><button type="button" data-zm="1" aria-label="Zoom in">+</button></div>
   </div>
  </div>
  <div class="rm-deco" id="rmDecoBar"><div class="rm-dt" id="rmDt"></div><div class="rm-dl" id="rmDl"></div></div>
 </section>
 <aside class="rm-right">
  <div class="rm-sec rm-fw"><h4 class="rm-sh4">${t("Fan wall","팬 방명록")}<small>${t("Posts left for "+n,n+"에게 남긴 글")}</small><span class="ct" id="rmFwN"></span></h4>
   <div class="rm-cmp"><input id="rmFwIn" maxlength="140"><button type="button" id="rmFwGo">${t("Post","올리기")}</button></div>
   <div class="rm-list" id="rmFw"></div></div>
  <div class="rm-sec rm-chat"><h4 class="rm-sh4">${t("Chat","대화")}<small>🌐 ${t("AI-translated","AI 번역")}</small></h4>
   <div class="rm-th" id="rmTh"></div>
   <div class="rm-msgs" id="rmMsgs"></div>
   <div class="rm-ci"><input id="rmCi" maxlength="200"><button type="button" id="rmCgo">${t("Send","보내기")}</button></div></div>
 </aside>
</div>`;
}
function fanData(n,b,d){
 const h0=HOB[b.k[0]],h1=HOB[b.k[1]];
 const posts=[
  {g:"Marie",tm:"2h",lk:24,tx:[`Your room is so cozy!! Is that the ${h0[1].toLowerCase()} on the wall? 😍`,`방 너무 아늑해요!! 벽에 있는 게 그 ${h0[2]}죠? 😍`],re:["Yes! Come ask me anything about it 😊","맞아요! 궁금한 거 다 물어보세요 😊"]},
  {g:"Kenji",tm:"5h",lk:41,tx:["Thanks for staying with me until everything was done last week. Best Kgent ever 🙏","지난주 끝날 때까지 옆에 있어줘서 고마워요. 최고의 Kgent 🙏"],re:["It was fun! See you at the next meetup 🙌","저도 즐거웠어요! 다음에 또 만나요 🙌"]},
  {g:"Ava",tm:"1d",lk:17,tx:[`Landing in March — can we start with your ${h1[1].toLowerCase()}?`,`3월에 입국해요 — ${h1[2]}부터 같이 할 수 있을까요?`],re:null},
  {g:"Lucia",tm:"2d",lk:9,tx:["Left a little gift on your desk 🎁 Love the cat!","책상에 작은 선물 두고 가요 🎁 고양이 너무 귀여워요!"],re:null}
 ];
 (d.gb||[]).forEach(g=>posts.unshift({g:null,nm:g[0],cc:g[1],tm:"3d",lk:6,tx:[g[2],g[3]],re:g[4]?[g[4],g[5]]:null}));
 const th=[
  {g:"Priya",un:2,m:[["l","Hi "+n+"! I visited your mini room — love it 🪴","안녕 "+n+"! 미니룸 구경했어요 — 너무 좋아요 🪴",""],["r","Thank you for stopping by! 😊","놀러와줘서 고마워요! 😊"],["l","Could we do a meetup this Saturday?","이번 주 토요일에 만날 수 있을까요?","EN"]]},
  {g:"Kenji",un:1,m:[["l","部屋のポスター、すごくいいですね！","방에 있는 포스터 너무 좋아요!","JP"],["r","ありがとう! I made it myself 😄","고마워요! 제가 직접 만들었어요 😄"]]},
  {g:"Ava",un:0,m:[["l","Do you know a quiet café to study near you?","근처에 조용한 공부 카페 아세요?","EN"],["r","Three! I'll send you my list ☕","세 군데 있어요! 리스트 보내드릴게요 ☕"]]}
 ];
 return {posts,th,ti:0,vis:[["l","Hi! Welcome to my room 👋 Ask me anything about your stay.","안녕하세요! 제 방에 오신 걸 환영해요 👋 체류 관련 뭐든 물어보세요."]]};
}
const AUTO_F=[["Yay, thank you! 🙌","와 고마워요! 🙌"],["Perfect, see you then 😊","좋아요, 그때 봐요 😊"],["Haha you're the best 😂","ㅋㅋ 최고예요 😂"]];
const AUTO_K=[["Sure! Tell me your dates and I'll plan it with you.","그럼요! 날짜 알려주시면 같이 계획 짜드릴게요."],["Great question — I usually start with the basics in week one 🙂","좋은 질문이에요 — 보통 첫 주엔 기본부터 시작해요 🙂"],["Come say hi at my next meetup! 😊","다음 모임에 놀러 오세요! 😊"]];
let RM=null;
function initRoom(n,b,d,host){
 if(!RS[n]){let s=null;try{s=JSON.parse(localStorage.getItem(rKey(n))||"null")}catch(e){}RS[n]=Object.assign(defRoom(n,b),s||{},fanData(n,b,d));RS[n].items.forEach(o=>{if(o.id>RID)RID=o.id})}
 const S=RS[n],root=(host||X.box).querySelector(".km-room"),q=s=>root.querySelector(s);
 const st={rz:45,rx:58,zm:1,mode:"own",deco:false,sel:null,tab:"furn",timers:[]};
 const inst={n,S,st,root,alive:true};if(!host)RM=inst;
 const world=q("#rmWorld"),stage=q("#rmStage");
 const save=()=>{try{localStorage.setItem(rKey(n),JSON.stringify({items:S.items,wp:S.wp,fl:S.fl,mood:S.mood,note:S.note}))}catch(e){}};
 const cam=()=>{world.style.setProperty("--rz",st.rz+"deg");world.style.setProperty("--rx",st.rx+"deg");world.style.setProperty("--zm",st.zm)};
 const skin=()=>{world.style.setProperty("--wp",WALLS[S.wp]);world.style.setProperty("--fl",FLOORS[S.fl])};
 const T2=RT;
 function drawItems(){q("#rmItems").innerHTML=S.items.map(itemHTML).join("");if(st.sel)q(`.rm-it[data-id="${st.sel}"]`)?.classList.add("sel")}
 function drawAvs(say){
  const vis=st.mode==="vis";
  q("#rmAvs").innerHTML=avHTML("k",P[n],n,false)+(vis?avHTML("g",GU.Mei,t("You","나"),true):"");
  const ka=q(".rm-av.k"),ga=q(".rm-av.g");
  ka.style.left=S.av.x*T2+"px";ka.style.top=S.av.y*T2+"px";
  if(ga){ga.style.left=S.gv.x*T2+"px";ga.style.top=S.gv.y*T2+"px"}
  if(say)speak(say);
 }
 function speak(txt,who){const a=q(".rm-av."+(who||"k")+" .rm-ava");if(!a)return;a.querySelector(".bub")?.remove();a.insertAdjacentHTML("afterbegin",`<span class="bub">${txt}</span>`);const tm=setTimeout(()=>a.querySelector(".bub")?.remove(),3200);st.timers.push(tm)}
 function hint(){q("#rmHint").textContent=st.deco?(st.sel?t("Tap a floor tile to move it","바닥 칸을 눌러 옮기세요"):t("Pick an item below, or tap one in the room","아래에서 아이템을 고르거나 방 안의 아이템을 눌러요")):st.mode==="vis"?t("Tap the floor to walk · tap items to learn about "+n,"바닥을 눌러 걷기 · 아이템을 눌러 "+n+" 알아보기"):t("Drag to look around · tap items","드래그로 둘러보기 · 아이템 눌러보기")}
 function note(){const N=q("#rmNote");const def=t(`📍 ${b.a} · ${b.l.join(" / ")}<br>❤️ ${b.k.slice(0,3).map(k=>tx(KMAP[k])).join(" ")}<br>💬 ${tx(VIBE[P[n].v])}`,`📍 ${b.a} · ${b.l.join(" / ")}<br>❤️ ${b.k.slice(0,3).map(k=>tx(KMAP[k])).join(" ")}<br>💬 ${tx(VIBE[P[n].v])}`);N.innerHTML=S.note||def;N.contentEditable=st.mode==="own"?"true":"false";const m=MOODS[S.mood];q("#rmMood").textContent=`${m[0]} ${t("Today: "+m[1],"오늘의 기분: "+m[2])}`}
 q("#rmNote").addEventListener("input",e=>{S.note=e.target.innerHTML;save()});
 q("#rmMood").onclick=()=>{if(st.mode!=="own")return;S.mood=(S.mood+1)%MOODS.length;note();save()};
 /* deco drawer */
 function drawDeco(){
  const tabs=[["furn",t("Furniture","가구")],["hob",t("Hobbies","취미")],["deco",t("Decor","소품")],["wall",t("Wallpaper","벽지")],["floor",t("Floor","바닥")]];
  const selO=S.items.find(o=>o.id===st.sel);
  q("#rmDt").innerHTML=tabs.map(([k,l])=>`<button type="button" data-dt="${k}" class="${st.tab===k?"on":""}">${l}</button>`).join("")+`<span class="sp"></span>`+(selO?`<span class="sl">${t("Selected","선택됨")}: ${selO.f?FURN[selO.f][0]:selO.h?HOB[selO.h][0]:selO.e}</span><button type="button" class="del" data-del>🗑 ${t("Remove","빼기")}</button>`:"")+`<button type="button" data-done>${t("Done","완료")}</button>`;
  let h="";
  if(st.tab==="furn")h=Object.entries(FURN).map(([k,F])=>`<button type="button" data-add="f:${k}">${F[0]}<small>${t(F[1],F[2])}</small></button>`).join("");
  if(st.tab==="hob")h=Object.entries(HOB).map(([k,H])=>`<button type="button" data-add="h:${k}" class="${b.k.includes(k)?"mine":""}">${H[0]}<small>${t(H[1],H[2])}</small></button>`).join("");
  if(st.tab==="deco")h=DECO.map(D=>`<button type="button" data-add="e:${D[0]}">${D[0]}<small>${t(D[1],D[2])}</small></button>`).join("");
  if(st.tab==="wall")h=WALLS.map((w,i)=>`<button type="button" class="sw${S.wp===i?" on":""}" data-wp="${i}" style="background:${w}"></button>`).join("");
  if(st.tab==="floor")h=FLOORS.map((w,i)=>`<button type="button" class="sw${S.fl===i?" on":""}" data-fl="${i}" style="background:${w}"></button>`).join("");
  q("#rmDl").innerHTML=h;
 }
 q("#rmDecoBar").addEventListener("click",e=>{
  const x=e.target.closest("button");if(!x)return;
  if(x.dataset.dt){st.tab=x.dataset.dt;drawDeco();return}
  if(x.hasAttribute("data-done")){setDeco(false);return}
  if(x.hasAttribute("data-del")){S.items=S.items.filter(o=>o.id!==st.sel);st.sel=null;drawItems();drawDeco();hint();save();return}
  if(x.dataset.wp){S.wp=+x.dataset.wp;skin();drawDeco();save();return}
  if(x.dataset.fl){S.fl=+x.dataset.fl;skin();drawDeco();save();return}
  if(x.dataset.add){const [ty,v]=x.dataset.add.split(":");const o={id:++RID};if(ty==="f"){o.f=v;o.c=v==="sofa"?"#7FB2FF":v==="bed"?P[n].c:undefined}else if(ty==="h")o.h=v;else o.e=v;
   const occ=(cx,cy)=>S.items.some(z=>!z.z&&Math.floor(z.x)===cx&&Math.floor(z.y)===cy);let px=3,py=3;
   outer:for(let r=0;r<RN;r++)for(let cx=0;cx<RN;cx++){const cy=(r+3)%RN;if(!occ(cx,cy)){px=cx;py=cy;break outer}}
   if(o.f){const F=FURN[o.f];px=Math.min(px,RN-F[3]);py=Math.min(py,RN-F[4])}else{px+=.5;py+=.5}
   o.x=px;o.y=py;S.items.push(o);st.sel=o.id;drawItems();drawDeco();hint();save();
   speak(o.h?t("Added my "+HOB[o.h][1].toLowerCase()+"!",HOB[o.h][2]+" 추가!"):"✨")}
 });
 function setDeco(on){st.deco=on;st.sel=null;q(".rm-left").classList.toggle("deco",on);stage.classList.toggle("rm-deco-on",on);stage.classList.remove("has-sel");q("#rmDeco").classList.toggle("on",on);q("#rmDeco").innerHTML=on?"✓ "+t("Done","완료"):"✨ "+t("Decorate","꾸미기");if(on)drawDeco();drawItems();hint()}
 q("#rmDeco").onclick=()=>setDeco(!st.deco);
 /* popover */
 function pop(o,ev){
  q(".rm-pop")?.remove();
  let e,ti,de,mine=false;
  if(o.h){const H=HOB[o.h];e=H[0];ti=t(H[1],H[2]);de=t(H[3],H[4]);mine=b.k.includes(o.h)}
  else if(o.f){const F=FURN[o.f];e=F[0];ti=t(F[1],F[2]);de=t("Part of "+n+"'s room.",n+"의 방 가구예요.")}
  else{const D=DECO.find(x=>x[0]===o.e);e=o.e;ti=D?t(D[1],D[2]):"";de=o.e==="💻"?t("Where I answer your chats 💬","여기서 채팅 답장해요 💬"):o.e==="🐱"?t("Meet Mochi, the real boss of this room.","이 방의 진짜 주인, 모찌예요."):t("A little thing I love.","제가 좋아하는 소품이에요.")}
  const r=stage.getBoundingClientRect();let x=ev.clientX-r.left+12,y=ev.clientY-r.top-20;x=Math.min(x,r.width-236);y=Math.max(10,Math.min(y,r.height-140));
  stage.querySelector(".rm-ov").insertAdjacentHTML("beforeend",`<div class="rm-pop" style="left:${x}px;top:${y}px"><b><span>${e}</span>${ti}</b>${de}${mine?`<small>♥ ${t("One of "+n+"'s specialties","Kgent 전문 분야")}</small>`:""}</div>`);
 }
 /* stage interactions */
 let drag=null,moved=false;
 stage.addEventListener("pointerdown",e=>{if(e.target.closest(".rm-ov>*"))return;drag={x:e.clientX,y:e.clientY,rz:st.rz,rx:st.rx};moved=false});
 addEventListener("pointermove",inst.pm=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5){moved=true;stage.classList.add("drag")}if(moved){st.rz=Math.max(18,Math.min(72,drag.rz-dx*.25));st.rx=Math.max(42,Math.min(68,drag.rx-dy*.15));cam()}});
 addEventListener("pointerup",inst.pu=()=>{drag=null;stage.classList.remove("drag")});
 stage.addEventListener("click",e=>{
  if(moved){moved=false;return}
  if(e.target.closest(".rm-ov>*"))return;
  q(".rm-pop")?.remove();
  const it=e.target.closest(".rm-it,.rm-sp");
  const tile=e.target.closest(".rm-tiles i");
  if(st.deco){
   if(it&&!(tile)){st.sel=+(it.dataset.id);drawItems();drawDeco();stage.classList.add("has-sel");hint();return}
   if(tile&&st.sel){const i=[...tile.parentNode.children].indexOf(tile),cx=i%RN,cy=Math.floor(i/RN);const o=S.items.find(z=>z.id===st.sel);if(o){if(o.f){const F=FURN[o.f];o.x=Math.min(cx,RN-F[3]);o.y=Math.min(cy,RN-F[4])}else{o.x=cx+.5;o.y=cy+.5;o.z=0}drawItems();save()}return}
   return;
  }
  if(it){const o=S.items.find(z=>z.id===+it.dataset.id);if(o){pop(o,e);if(o.h&&st.mode==="vis")speak(t("That's my "+HOB[o.h][1].toLowerCase()+"!","그거 제 "+HOB[o.h][2]+"예요!"))}return}
  if(tile){const i=[...tile.parentNode.children].indexOf(tile),cx=i%RN+.5,cy=Math.floor(i/RN)+.5;
   if(st.mode==="vis"){S.gv={x:cx,y:cy};const g=q(".rm-av.g");g.style.left=cx*T2+"px";g.style.top=cy*T2+"px";const dd=Math.hypot(cx-S.av.x,cy-S.av.y);if(dd<1.8)speak(t("Hi! 👋 Nice to meet you","안녕하세요! 👋 반가워요"))}
   else{S.av={x:cx,y:cy};const a=q(".rm-av.k");a.style.left=cx*T2+"px";a.style.top=cy*T2+"px"}}
 });
 q(".rm-ctl").addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;if(x.dataset.rot){st.rz=Math.max(18,Math.min(72,st.rz+(+x.dataset.rot)*18))}if(x.dataset.zm){st.zm=Math.max(.7,Math.min(1.35,+(st.zm+(+x.dataset.zm)*.12).toFixed(2)))}cam()});
 q("#rmBgm").onclick=e=>{const bt=e.currentTarget;bt.classList.toggle("on");bt.querySelector(".rm-pl").textContent=bt.classList.contains("on")?"❚❚":"▶"};
 /* mode */
 root.querySelectorAll("[data-rmode]").forEach(x=>x.onclick=()=>{st.mode=x.dataset.rmode;root.querySelectorAll("[data-rmode]").forEach(y=>y.classList.toggle("on",y===x));if(st.mode==="vis"&&st.deco)setDeco(false);q("#rmDeco").style.display=st.mode==="own"?"":"none";note();drawAvs(st.mode==="vis"?t("Welcome to my room! 👋","제 방에 온 걸 환영해요! 👋"):null);hint();drawFw();drawChat()});
 /* fan wall */
 function fanAv(g){return g&&GU[g]?`<div class="rm-pa">${portrait(GU[g])}</div>`:`<div class="rm-pa you">${(g||"?")[0]}</div>`}
 function drawFw(){
  q("#rmFwIn").placeholder=st.mode==="own"?t("Pin a note for your fans…","팬들에게 공지 한마디…"):t("Leave a note for "+n+"…",n+"에게 한마디 남기기…");
  q("#rmFwN").textContent=S.posts.length;
  q("#rmFw").innerHTML=S.posts.map((p,i)=>`<div class="rm-post${p.pin?" pin":""}">${p.pin?`<div class="rm-pa">${portrait(P[n])}</div>`:p.me?`<div class="rm-pa you">${t("Me","나")[0]}</div>`:fanAv(p.g||p.nm)}<div><div class="w"><b>${p.pin?n:p.me?t("You","나"):(p.g||p.nm)}</b>${p.pin?"📌 "+t("Pinned","공지"):(p.g?GU[p.g].cc:p.cc||"")} · ${p.tm}</div><p>${esc(t(p.tx[0],p.tx[1]))}</p>${p.re?`<div class="re"><b>${n}</b>${t(p.re[0],p.re[1])}</div>`:""}<div class="ac"><button type="button" data-lk="${i}" class="${p.lked?"on":""}">♥ ${p.lk+(p.lked?1:0)}</button>${st.mode==="own"&&!p.re&&!p.pin&&!p.me?`<button type="button" data-rp="${i}">↩ ${t("Reply","답글")}</button>`:""}</div></div></div>`).join("");
 }
 q("#rmFw").addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;
  if(x.dataset.lk){const p=S.posts[+x.dataset.lk];p.lked=!p.lked;drawFw()}
  if(x.dataset.rp){const p=S.posts[+x.dataset.rp];p.re=["Thank you so much! 💛","정말 고마워요! 💛"];drawFw();toast(t("Reply posted","답글을 남겼어요"))}});
 const postFw=()=>{const i=q("#rmFwIn"),v=i.value.trim();if(!v)return;S.posts.unshift(st.mode==="own"?{pin:1,tm:t("now","방금"),lk:0,tx:[v,v]}:{me:1,tm:t("now","방금"),lk:0,tx:[v,v]});i.value="";drawFw();q("#rmFw").scrollTop=0;
  if(st.mode==="vis"){const tm=setTimeout(()=>{const p=S.posts.find(z=>z.me&&!z.re);if(p){p.re=["Thanks for visiting! 💛","놀러와줘서 고마워요! 💛"];drawFw();speak("💛")}},1600);st.timers.push(tm)}};
 q("#rmFwGo").onclick=postFw;q("#rmFwIn").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)postFw()};
 /* chat */
 function drawChat(){
  const vis=st.mode==="vis";
  q("#rmTh").style.display=vis?"none":"";
  if(!vis)q("#rmTh").innerHTML=S.th.map((h,i)=>`<button type="button" data-th="${i}" class="${S.ti===i?"on":""}">${fanAv(h.g)}${h.g}${h.un&&S.ti!==i?`<span class="dot"></span>`:""}</button>`).join("");
  const msgs=vis?S.vis:S.th[S.ti].m;
  q("#rmMsgs").innerHTML=msgs.map(m=>{const side=vis?(m[0]==="l"?"l":"r"):m[0];const tr=m[3]&&m[3]!=="EN"&&!vis?`<small>🌐 ${t("Translated from","번역됨 ·")} ${m[3]==="JP"?"日本語":m[3]}</small>`:"";return `<div class="rm-m ${side}">${esc(t(m[1],m[2]||m[1]))}${tr}</div>`}).join("");
  q("#rmCi").placeholder=vis?t("Message "+n+"…",n+"에게 메시지…"):t("Reply to "+S.th[S.ti].g+"…",S.th[S.ti].g+"에게 답장…");
  const M=q("#rmMsgs");M.scrollTop=M.scrollHeight;
 }
 q("#rmTh").addEventListener("click",e=>{const x=e.target.closest("[data-th]");if(!x)return;S.ti=+x.dataset.th;S.th[S.ti].un=0;drawChat()});
 const send=()=>{const i=q("#rmCi"),v=i.value.trim();if(!v)return;const vis=st.mode==="vis";const arr=vis?S.vis:S.th[S.ti].m;arr.push(vis?["r",v,v]:["r",v,v]);i.value="";drawChat();
  const M=q("#rmMsgs");M.insertAdjacentHTML("beforeend",`<div class="rm-m l typ"><i></i><i></i><i></i></div>`);M.scrollTop=M.scrollHeight;
  const ref=vis?null:S.ti;const tm=setTimeout(()=>{const A=vis?AUTO_K:AUTO_F;const a=A[Math.floor(Math.random()*A.length)];(vis?S.vis:S.th[ref].m).push(["l",a[0],a[1],vis?"":"EN"]);if(inst.alive)drawChat();if(vis)speak("💬")},1300);st.timers.push(tm)};
 q("#rmCgo").onclick=send;q("#rmCi").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)send()};
 if(stage.clientWidth<560)st.zm=.66;cam();skin();drawItems();drawAvs(t("Hi! This is my room ✨","안녕! 여기가 내 방이야 ✨"));note();hint();drawFw();drawChat();
 return inst;
}
function killInst(i){if(!i)return;i.alive=false;i.st.timers.forEach(clearTimeout);removeEventListener("pointermove",i.pm);removeEventListener("pointerup",i.pu)}
function stopRoom(){killInst(RM);RM=null}

/* Kgent of the month — profile + mini home, open on the page */
let KOM=null;
function buildKom(){
 const n="Jiyoon",b=B.find(x=>x.n===n);if(!b)return;
 const d=(X.D&&X.D[n])||(X.gen?X.gen(b):{head:["",""],about:[b.en,b.ko],svc:[],rv:[],since:"2024",guests:"—"});
 let sec=document.getElementById("kom");
 if(!sec){sec=document.createElement("section");sec.id="kom";sec.className="kom";const res=document.getElementById("results");if(!res)return;res.after(sec)}
 killInst(KOM);
 const ph=KPH[n]?`<img src="${KPH[n]}" alt="">`:portrait(P[n]);
 const sv=(d.svc||[]).slice(0,3).map(s=>`<li><span>${s[0]}</span><div><b>${t(s[3],s[4])}</b><small>${s[7]} ${t(s[8],s[9])}</small></div></li>`).join("");
 const rv=(d.rv||[])[0];
 sec.innerHTML=`<div class="wrap">
  <div class="kom-hd"><div><p class="kick"><i></i><span>${t("Kgent of the month","이달의 Kgent")}</span></p>
   <h2 class="kom-t"><span class="thin2">${t("Meet this month's pick,","이달의 Kgent를 소개해요,")}</span> <b>${n}</b></h2>
   <p class="kom-d">${t("Her profile and mini home, open right here — no click needed. Walk around her room, read the fan wall, say hi.","프로필과 미니홈을 바로 여기서 열어뒀어요. 방을 둘러보고, 팬 방명록을 읽고, 인사도 건네보세요.")}</p></div>
   <div class="kom-badge"><b>11</b><small>2026 · ${t("Nov","11월")}</small></div></div>
  <div class="kom-box">
   <aside class="kom-pf">
    <div class="kom-ph">${ph}<span class="kom-crown">★ ${t("Kgent of the month","이달의 Kgent")}</span></div>
    <div class="kom-id"><h3>${n}${vfIcon()}</h3><p>${b.a}, Seoul · ${b.l.join(" · ")} · ${t("since","활동")} ${d.since}</p></div>
    <div class="kom-st"><div><b>★ ${b.r.toFixed(1)}</b><small>${b.v.toLocaleString()} ${t("reviews","후기")}</small></div><div><b>${d.guests}</b><small>${t("guests","게스트")}</small></div><div><b>${b.rs}</b><small>${t("reply","응답")}</small></div></div>
    <p class="kom-ab">${t(d.about[0],d.about[1])}</p>
    ${sv?`<ul class="kom-sv">${sv}</ul>`:""}
    ${rv?`<blockquote class="kom-rv">“${t(rv[1],rv[2])}”<cite>— ${rv[3]}, ${t(rv[4],rv[5])}</cite></blockquote>`:""}
    <div class="kom-cta"><button type="button" class="kom-b pri" data-kreq>${t("Request match","매칭 신청")} →</button><button type="button" class="kom-b" data-kopen>${t("Full profile","전체 프로필")}</button></div>
   </aside>
   <div class="kom-room">${roomHTML(n)}</div>
  </div></div>`;
 sec.querySelector("[data-kopen]").onclick=()=>window.openK&&openK(n);
 sec.querySelector("[data-kreq]").onclick=()=>toast(t("Match request sent to "+n+" — next screen in the mock-up.",n+"에게 매칭 신청 — 다음 화면 시안에서 이어집니다."));
 KOM=initRoom(n,b,d,sec.querySelector(".kom-room"));
}
function vfIcon(){return '<svg class="vf" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.8l2.4 1.8 3-.1 1 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-1 2.8-3-.1L12 22.2l-2.4-1.8-3 .1-1-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7 1-2.8 3 .1z"/><path d="m8.5 12.2 2.4 2.4 4.8-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
try{
 if(X.T){const A={en:"Apply as a Kgent",ko:"Kgent 지원하기",zh:"申请成为 Kgent",ja:"Kgentに応募する",es:"Postúlate como Kgent"},S2={en:"Earn 70% of every meetup, on your schedule.",ko:"원하는 시간에 활동하고, 수익의 70%를 받아요.",zh:"时间自由，收入的 70% 归你。",ja:"好きな時間に活動、収益の70%を受け取れます。",es:"Tú eliges el horario y te llevas el 70%."};Object.keys(A).forEach(l=>{if(X.T[l]){X.T[l].f2B2=A[l];X.T[l].f2Sub=S2[l]}})}
 const cb=document.querySelector(".sbf-cb");if(cb&&!cb.querySelector(".sbf-sub"))cb.insertAdjacentHTML("beforeend",'<p class="sbf-sub" data-t="f2Sub">Earn 70% of every meetup, on your schedule.</p>');
 const lk=document.querySelector(".sbf-lnk");if(lk)lk.textContent="Apply as a Kgent";
}catch(e){}
setTimeout(()=>{try{buildKom();let L=document.documentElement.lang;new MutationObserver(()=>{if(document.documentElement.lang!==L){L=document.documentElement.lang;buildKom()}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})}catch(e){console.error(e)}},0);
return {roomHTML,initRoom,stopRoom};
};
/* StayBuddy — results rows that flow on their own */
window.SBFlow=function(track,dir){
 if(!track){(window.__sbFlows||[]).forEach(s=>{cancelAnimationFrame(s.raf);s.io&&s.io.disconnect()});window.__sbFlows=[];return}
 window.__sbFlows=window.__sbFlows||[];
 const kids=[...track.children];if(!kids.length)return;
 const add=()=>kids.forEach(k=>{const c=k.cloneNode(true);c.setAttribute("aria-hidden","true");track.appendChild(c)});
 add();
 const span=()=>track.children[kids.length].offsetLeft-track.children[0].offsetLeft;
 let guard=0;while(span()>0&&track.scrollWidth<span()+track.clientWidth+40&&guard++<8)add();
 const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 const st={raf:0,pause:0,vis:true,hover:false,pos:0};window.__sbFlows.push(st);
 const hold=ms=>{st.pause=performance.now()+ms};
 track.addEventListener("mouseenter",()=>st.hover=true);
 track.addEventListener("mouseleave",()=>{st.hover=false;hold(600)});
 track.addEventListener("pointerdown",()=>hold(3500),{passive:true});
 track.addEventListener("touchstart",()=>hold(3500),{passive:true});
 track.addEventListener("wheel",()=>hold(2500),{passive:true});
 const wrap=track.closest(".rowwrap");wrap&&wrap.querySelectorAll(".rn").forEach(b=>b.addEventListener("click",()=>hold(2200)));
 if("IntersectionObserver" in window){st.io=new IntersectionObserver(e=>{st.vis=e[0].isIntersecting});st.io.observe(track)}
 const v=dir<0?-0.4:0.45;
 if(dir<0){requestAnimationFrame(()=>{track.scrollLeft=span();st.pos=track.scrollLeft})}else st.pos=track.scrollLeft;
 const step=t=>{
  const s=span(),run=!reduce&&st.vis&&!st.hover&&t>st.pause;
  if(run)st.pos+=v;else st.pos=track.scrollLeft;
  if(s>0){if(dir<0){if(st.pos<=0)st.pos+=s;else if(!run&&st.pos>=s+1)st.pos-=s}else{if(st.pos>=s)st.pos-=s;else if(!run&&st.pos<=0)st.pos+=s}}
  if(run||Math.abs(track.scrollLeft-st.pos)>2)track.scrollLeft=st.pos;
  st.raf=requestAnimationFrame(step)};
 st.raf=requestAnimationFrame(step);
};

/* StayBuddy — section order: What is a Kgent → Live matches → Trending Kgents → Verified */
function SBLayout(X){
 try{SBSteps(X)}catch(e){}
 if(document.getElementById("verified"))return;
 const kw=document.getElementById("kwhat"),intro=document.getElementById("intro"),res=document.getElementById("results"),tr=kw&&kw.querySelector(".trust");
 if(!kw||!intro||!res||!tr)return;
 kw.after(intro);intro.after(res);
 const sec=document.createElement("section");sec.className="kver";sec.id="verified";
 sec.innerHTML='<div class="wrap"></div>';sec.firstChild.appendChild(tr);res.after(sec);
 if(X&&X.T){const K={en:"Trust &amp; safety",ko:"신뢰와 안전",zh:"信任与安全",ja:"安心・安全",es:"Confianza y seguridad"};Object.keys(K).forEach(l=>{if(X.T[l])X.T[l].trKick=K[l]})}
 const l=tr.querySelector(".tr-l");l&&l.insertAdjacentHTML("afterbegin",'<p class="kick"><i></i><span data-t="trKick">Trust &amp; safety</span></p>');
 const I=[
  '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.4 1.7-2.1 3-2.1s2.4.7 3 2.1M14.5 10h3.5M14.5 13.5h2.5"/>',
  '<path d="M2.5 9 12 4.8 21.5 9 12 13.2z"/><path d="M6.5 11v4c0 1.4 2.5 2.7 5.5 2.7s5.5-1.3 5.5-2.7v-4M21.5 9v4.5"/>',
  '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  '<path d="M12 3 19 5.7v5.4c0 4.4-3 8.1-7 9.7-4-1.6-7-5.3-7-9.7V5.7z"/><path d="m9 12 2.2 2.2L15.2 10"/>'
 ];
 tr.querySelectorAll(".pil").forEach((p,i)=>p.insertAdjacentHTML("afterbegin",`<svg class="pil-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[i%4]}</svg>`));
}

/* StayBuddy — How it works: visual steps 01 · 02 · 03 */
function SBSteps(X){
 const box=document.querySelector(".isteps");if(!box||box.classList.contains("vx"))return;
 box.classList.add("vx");
 const D={en:["Try #Korean, #housing, #BTS","ID-checked, trained locals","From day one to your flight home"],ko:["#한국어 #집구하기처럼 키워드로","신원 인증·교육 이수 로컬","첫날부터 귀국까지 함께"],zh:["试试 #韩语 #找房","认证并培训过的本地人","从第一天到回国"],ja:["#韓国語 #部屋探し など","本人確認・研修済みのローカル","初日から帰国まで"],es:["Prueba #coreano, #vivienda","Locales verificados y formados","Del primer día al vuelo de vuelta"]};
 if(X&&X.T)Object.keys(D).forEach(l=>{if(X.T[l]){X.T[l].stepD1=D[l][0];X.T[l].stepD2=D[l][1];X.T[l].stepD3=D[l][2]}});
 const ph=n=>X&&X.KPH&&X.KPH[n]?`<img src="${X.KPH[n]}" alt="">`:(X&&X.portrait&&X.P?X.portrait(X.P[n]):"");
 const gu=X&&X.portrait&&X.GU?X.portrait(X.GU.Mei):"";
 const V=[
  `<div class="sv sv1"><div class="sv-q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg><span class="sv-t">#Korean</span><i class="sv-caret"></i></div><div class="sv-chips"><span>#Find a room</span><span>#BTS</span></div></div>`,
  `<div class="sv sv2"><div class="sv-av g">${gu}</div><div class="sv-link"><i></i><i></i><i></i></div><div class="sv-av k">${ph("Jiyoon")}<span class="sv-ok">✓</span></div></div>`,
  `<div class="sv sv3"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3"/></svg></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l-2 0M15 21h2M8 17l-2 4M16 17l2 4"/><circle cx="9" cy="14" r=".6" fill="currentColor"/><circle cx="15" cy="14" r=".6" fill="currentColor"/></svg></span><b class="sv-heart">♥</b></div>`
 ];
 [...box.children].forEach((d,i)=>{d.classList.add("st");d.insertAdjacentHTML("afterbegin",V[i]||"");d.insertAdjacentHTML("beforeend",`<small data-t="stepD${i+1}">${D.en[i]}</small>`)});
 let k=0;const cyc=()=>{[...box.children].forEach((d,i)=>d.classList.toggle("on",i===k));k=(k+1)%box.children.length};cyc();setInterval(cyc,2600);
}
