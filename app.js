'use strict';
const $ = id => document.getElementById(id);
const paths = {
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  directory:'M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 8h3m-3 4h3m-3 4h3M10 16v-.6a3.3 2.4 0 0 1 6.6 0v.6M15.3 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  book:'M12 6c-3-2-6-2.5-10-1.4v14c4-1.1 7-.6 10 1.4 3-2 6-2.5 10-1.4v-14c-4-1.1-7-.6-10 1.4Zm0 0v14',
  save:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z',
  share:'M9 11l6.3-4M9 13l6.3 4M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm12-7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm0 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  layers:'M12 2 1.8 7.5 12 13l10.2-5.5ZM2 12l10 5.4L22 12M2 16.5 12 22l10-5.5',
  case:'M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm-2 5c7 2 13 2 20 0m-10 1v2',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5.2 0a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 0 1 5.6 0Z',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
  down:'m6 9 6 6 6-6',up:'M12 21V3M5 10l7-7 7 7',next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',
  close:'M6 6l12 12M6 18 18 6',external:'M6 18 18 6M7 6h11v11',
  phone:'M4 3h4l2 5-2.5 2.5a16 16 0 0 0 6 6L16 14l5 2v4c0 1-1 2-2.5 2C10 21 3 14 2 5.5 2 4 3 3 4 3Z',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z',
  link:'M10 13.5a5 5 0 0 0 7 0l3-3a5 5 0 1 0-7-7L11.5 5M14 10.5a5 5 0 0 0-7 0l-3 3a5 5 0 1 0 7 7l1.5-1.5',
  0:'M2 4h20v16H2zM2 9.3h20M2 14.7h20M8 4v5m8-5v5m-4 1v4m-4 1v5m8-5v5',
  1:'M3 3h18v17H3zM12 3v17M2 21h20M6 10l3-3m-3 7 2-2m7 1 3-3',
  2:'M12 2 2 7.5 12 13l10-5.5ZM7 5l10 5.3M17 5 7 10.3M2 12l10 5.5L22 12M2 16.5 12 22l10-5.5',
  3:'M2 12h20M3 12l1 4a4 4 0 0 0 4 3h8a4 4 0 0 0 4-3l1-4M5 12V5a2.5 2.5 0 0 1 4.5-1.4l1 1.4m-2 2 4-3M7 19l-1 2m11-2 1 2',
  4:'M2 3h20v18H2zM2 9h20M2 15h20M8 3v6m8 0v6m-6 0v6',
  5:'M5 11V7q0-3 3-3h8q3 0 3 3v4M6 19v2m12-2v2M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 1 1 4 0v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z',
  6:'M3 3h15v6H3zM18 6h3v6l-10 2v2M9 16h4v6H9z',
  7:'M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4',
  8:'M2 4h20v10H2zM5 14v-3h14v3M7 17q0 3-3 3m8-3v5m5-5q0 3 3 3M17 7h1',
  9:'M9 18h6c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9Zm1 3h4M12 18v-6l-2-2m2 2 2-2',
  10:'M3 3h18v4H3zM3 17h18v4H3zM10 7v10m4-10v10',
  11:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8.5 12l2.5 2.5 5-5',
  12:'M2 17h20v3H2zM4 17v-3a8 8 0 0 1 6-8M20 17v-3a8 8 0 0 0-6-8M10 12V4h4v8M4 13h2m12 0h2',
  13:'M20 3C17 6 4 3 4 14a7 7 0 0 0 7 7c9 0 10-10 9-18ZM3 22l12-12',
  14:'M3 21h18M5 21V3h10v18m0-13h5v13M8 7h1m2 0h1M8 11h1m2 0h1m-4 4h1m2 0h1M9 21v-3h2v3',
  15:'M2 4h20v13H2zM8 21h8m-4-4v4M9 8l-2.5 2.5L9 13m6-5 2.5 2.5L15 13',
};
function icon(n){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[n]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
$('updated').dateTime=updatedAt;
$('updated').textContent=updatedAt.slice(0,16).replaceAll('-','/').replace('T',' ');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='yanwei.directory.favorites.v1';
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}};
const byId=new Map(vendors.map(v=>[v.id,v]));
const saved=new Set();
try{for(const id of JSON.parse(store.get(KEY)||'[]')) if(byId.has(id))saved.add(id)}catch{}
const size=18;
let view=store.get('yanwei.layout')==='list'?'list':'grid',state,toastTimer;
function toast(s){$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('on'),2000)}
const labels={dm:'DM 型錄',products:'產品介紹',downloads:'資料下載',cases:'工程實績',services:'服務項目',info:'商家資訊',news:'產品報導'};
const normalize=t=>t.normalize('NFKC').toLowerCase().replaceAll('臺','台').replaceAll('瓷磚','磁磚').replaceAll('汙','污').replaceAll('傢俱','家具').replaceAll('不銹','不鏽').replaceAll('冷氣','空調').replaceAll('除溼','除濕').replaceAll('鷹架','施工架').replaceAll('防震','制震').replaceAll('智能','智慧').replaceAll('型錄','dm').replace(/[\s(）)（.、/·-]/g,'');
const newCount=vendors.filter(v=>v.edition).length;
const lastReceipt=vendors.map(v=>v.received).filter(Boolean).sort().at(-1);
const isLatest=v=>!!v.received&&v.received===lastReceipt;
const recentCount=vendors.filter(isLatest).length;
const locations=v=>[v.city,...(v.offices||[]).map(o=>o[0])].filter(Boolean);
for(const v of vendors)v.search=normalize([v.id,v.name,v.alias,v.work,v.city,v.phone,v.keywords,v.phoneLabel,...(v.offices||[]).flat(),v.received,v.kind.join('廠商')+'廠商',labels[v.type],v.note,v.edition,v.edition?'本次新增 近期新增':'',v.recent?v.recent+'廠商':'',isLatest(v)?'最新收錄 新收資料':'',...(v.extra||[]).flatMap(e=>[e.label,e.note]),...v.cats.map(i=>categories[i])].filter(Boolean).join(' '));
const cities=[...new Set(vendors.flatMap(locations))].sort((a,b)=>a.localeCompare(b,'zh-Hant'));
$('city').innerHTML='<option value="">全部縣市</option>'+cities.map(c=>'<option>'+esc(c)+'</option>').join('');
$('cat').innerHTML='<option value="">全部分類</option>'+categories.map((c,i)=>'<option value="'+i+'">'+c+'</option>').join('');
const defaults=()=>({tab:'all',cat:'',kind:'',city:'',q:'',page:1,id:''});
function read(){
 const p=new URLSearchParams(location.hash.slice(1));
 state=defaults();
 for(const key of ['kind','city','cat'])if([...$(key).options].some(o=>o.value===p.get(key)))state[key]=p.get(key);
 if(['dm','saved'].includes(p.get('tab')))state.tab=p.get('tab');
 state.q=(p.get('q')||'').slice(0,100);
 state.page=Math.min(100,Math.max(1,parseInt(p.get('page'),10)||1));
 if(byId.has(p.get('id')))state.id=p.get('id');
}
function address(obj){
 const p=new URLSearchParams(),base=defaults();
 for(const k in base)if(obj[k]!==base[k])p.set(k,obj[k]);
 const root=location.protocol==='file:'?'https://yanweiyw-card.github.io/yanwei-directory/':location.href.split('#')[0];
 return root+(p.size?'#'+p:'');
}
function sync(){
 const u=address(state);
 try{history.replaceState(null,'',location.href.split('#')[0]+(u.includes('#')?'#'+u.split('#')[1]:''))}catch{}
}
function update(obj,jump=false){
 state={...state,page:1,...obj};render();sync();
 if(jump)$('directory').scrollIntoView({block:'start'});
}
function match(){
 const words=state.q.trim().split(/\s+/).map(normalize).filter(Boolean);
 return vendors.filter(v=>(state.tab==='all'||(state.tab==='dm'?v.type==='dm':saved.has(v.id)))&&
 (!state.kind||v.kind.includes(state.kind))&&(!state.city||locations(v).includes(state.city))&&words.every(w=>v.search.includes(w)));
}
function saveButton(v){
 const chosen=saved.has(v.id);
 return '<button class="bookmark" data-save="'+v.id+'" aria-label="'+(chosen?'取消收藏':'收藏')+esc(v.name)+'" aria-pressed="'+chosen+'" title="'+(chosen?'取消收藏':'加入收藏')+'">'+icon('save')+'</button>';
}
function category(v){
 const c=state.cat!==''&&v.cats.includes(+state.cat)?+state.cat:v.cats[0];
 return '<span class="badge c'+c+'">'+icon(c)+categories[c]+'</span>';
}
function external(url,inner,cls='resource'){
 return '<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+inner+icon('external')+'</a>';
}
function resource(v){
 if(v.link)return external(v.link,(v.type==='dm'?icon('book'):'')+esc(v.edition||labels[v.type]),v.type==='dm'?'resource dm':'resource');
 if(v.site)return external(v.site,v.site.includes('facebook.com')?'商家社群':'廠商網站');
 return '<span class="resource">查看資料'+icon('next')+'</span>';
}
function card(v){
 return '<article class="card"><div class="meta">'+category(v)+saveButton(v)+'</div><div class="companyInfo"><h3><button data-detail="'+v.id+'">'+esc(v.name)+'</button></h3><p>'+esc(v.work)+'</p></div><div class="bottom"><span class="city">'+(v.city?icon('pin')+esc(state.city||[...new Set(locations(v))].join('、')):v.kind.join('／')+'廠商')+'</span>'+resource(v)+'</div></article>';
}
function render(){
 const base=match(),list=base.filter(v=>state.cat===''||v.cats.includes(+state.cat));
 if(state.q.includes('最新收錄'))list.sort((a,b)=>Number(b.recent==='新增')-Number(a.recent==='新增'));
 const pages=Math.ceil(list.length/size);
 state.page=Math.min(state.page,pages||1);
 if($('query').value!==state.q)$('query').value=state.q;
 $('clear').hidden=!state.q;
 for(const key of ['city','kind','cat']){$(key).value=state[key];$(key).parentElement.classList.toggle('hasFilter',!!state[key])}
 document.querySelectorAll('[data-tab],[data-view]').forEach(b=>{
  const active=b.dataset.tab===state.tab||b.dataset.view===view;
  b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active);
 });
 $('savedCount').hidden=!saved.size;$('savedCount').textContent=saved.size;
 $('categories').innerHTML=['全部分類',...categories].map((name,i)=>{
  const key=i?String(i-1):'',active=key===state.cat,count=i?base.filter(v=>v.cats.includes(i-1)).length:base.length;
  return '<button data-cat="'+key+'" aria-pressed="'+active+'">'+icon(i?i-1:'grid')+name+'<span>'+count+'</span></button>'
 }).join('');
 const filtered=state.q||state.kind||state.city||state.cat;
 $('heading').textContent=state.tab==='saved'?'我的收藏':state.tab==='dm'?'DM 型錄':state.q?'搜尋結果':state.cat!==''?categories[state.cat]:state.kind?state.kind+'廠商':state.city||'全部廠商';
 $('count').textContent=list.length+' 家';
 $('applied').innerHTML=(filtered?['q','cat','kind','city'].filter(k=>state[k]).map(k=>'<button data-remove="'+k+'">'+esc(k==='cat'?categories[state.cat]:state[k])+icon('close')+'</button>').join('')+'<button data-reset>清除篩選</button>':'');
 if(state.tab==='dm'&&!filtered&&newCount)$('applied').innerHTML='<button data-new>近期新增 '+newCount+' 家'+icon('next')+'</button>';
 if(state.tab==='all'&&!filtered&&recentCount)$('applied').innerHTML='<button data-recent>最新收錄 '+recentCount+' 家'+icon('next')+'</button>';
 if(state.tab==='all'&&state.q==='最新收錄'&&!state.cat&&!state.kind&&!state.city&&lastReceipt){
  $('heading').textContent='最新收錄';
  const groups=['新增','補充'].filter(tag=>list.some(item=>item.recent===tag));
  $('applied').innerHTML='<button data-reset>'+lastReceipt.replaceAll('-','/')+icon('close')+'</button>'+
   (groups.length>1?groups.map(tag=>'<button data-group="最新收錄 '+tag+'廠商">'+tag+' '+list.filter(item=>item.recent===tag).length+' 家'+icon('next')+'</button>').join(''):'')+
   '<button data-reset>清除篩選</button>';
 }
 $('cards').className=view;
 const noSaved=state.tab==='saved'&&!saved.size;
 $('cards').innerHTML=list.length?list.slice((state.page-1)*size,state.page*size).map(card).join(''):'<div class="empty">'+icon(noSaved?'save':'search')+'<h3>'+(noSaved?'還沒有收藏廠商':'找不到符合條件的廠商')+'</h3><p>'+(noSaved?'點選廠商卡片上的書籤，即可在這台裝置收藏。':'試試其他關鍵字，或移除部分篩選條件。')+'</p><button class="primary" data-tab="all">瀏覽全部廠商</button></div>';
 const pageBtn=(i,s,aria)=>'<button aria-label="'+aria+'" data-page="'+i+'" '+(i===state.page?'aria-current="page"':i<1||i>pages?'disabled':'')+'>'+s+'</button>';
 let nav='';
 if(pages>1){
  nav=pageBtn(state.page-1,icon('prev'),'上一頁');
  for(let i=1;i<=pages;i++){
   if(i===1||i===pages||Math.abs(i-state.page)<=1)nav+=pageBtn(i,i,'第 '+i+' 頁');
   else if(i===2||i===pages-1)nav+='<span>…</span>';
  }
  nav+=pageBtn(state.page+1,icon('next'),'下一頁');
 }
 $('paging').innerHTML=nav;
 $('share').innerHTML=icon('share')+'分享<span>'+(state.tab==='saved'?'網站':filtered?'結果':state.tab==='dm'?'型錄':'網站')+'</span>';
}
const closeButton='<button class="dismiss" data-close aria-label="關閉">'+icon('close')+'</button>';
function showProfile(v){
 const d=$('profile');
 state.id=v.id;sync();
 const domain=u=>esc(new URL(u).hostname.replace(/^www\./,''));
 const official=v.site?(v.site.includes('facebook.com')?'商家社群':['2030','2210'].includes(v.id)?'商家資訊':'廠商網站'):'';
 const name=esc(v.name);
 const record=(url,ic,label,sub)=>external(url,icon(ic)+'<span><strong>'+label+'</strong><small>'+sub+'</small></span>','record');
 d.innerHTML='<div class="modalTop">'+category(v)+saveButton(v)+closeButton+'</div>'+
 '<h2 id="company">'+name+'</h2><div class="location">'+(v.city?icon('pin')+esc([...new Set(locations(v))].join('、'))+'<span>·</span>':'')+v.kind.join('、')+'廠商</div>'+
 '<div class="specialty"><b>產品與服務</b><p>'+esc(v.work)+'</p>'+
 (v.recent&&v.alias?'<p>'+esc(v.alias)+'</p>':'')+
 '<div class="tags">'+v.cats.map(i=>'<button data-cat="'+i+'">'+categories[i]+'</button>').join('')+'</div></div>'+
 '<div class="records">'+(v.link?record(v.link,v.type==='dm'?'book':'external',esc(v.edition||labels[v.type]),esc(v.note||domain(v.link))):'')+
 (v.extra||[]).map(e=>record(e.url,e.original?'external':'book',esc(e.label),e.note?esc(e.note):domain(e.url))).join('')+
 (v.window?record(v.window,'book','DM 型錄','窗型目錄'):'')+
 (v.site?record(v.site,'globe',official,domain(v.site)):'')+
 (v.phone?'<a class="record" href="tel:'+v.phone.replaceAll('-','')+'">'+icon('phone')+'<span><strong>'+v.phone+'</strong><small>'+esc(v.phoneLabel||'公司電話')+'</small></span>'+icon('next')+'</a>':'')+
 (v.offices||[]).map(([city,label,phone])=>'<a class="record" href="tel:'+phone.replaceAll('-','')+'">'+icon('phone')+'<span><strong>'+esc(phone)+'</strong><small>'+esc(city+'・'+label)+'</small></span>'+icon('next')+'</a>').join('')+
 (!v.link&&!v.site?record('https://www.google.com/search?q='+encodeURIComponent(v.name+' '+v.work.split('、')[0]),'search','搜尋廠商','前往 Google 搜尋公開資料'):'')+'</div>'+
 (v.type!=='dm'?'<p class="notice">尚未收錄公開 DM 型錄。</p>':'')+
 '<button class="primary wide" data-share="'+v.id+'">'+icon('share')+'分享這家廠商</button>';
 if(!d.open)d.showModal();d.scrollTop=0;
}
function shareDialog(v){
 const s=$('sharePanel');
 const url=address(v?{...defaults(),id:v.id}:state.tab==='saved'?defaults():{...state,id:''});
 const title=v?v.name:state.tab==='saved'?'彥韋機構廠商黃頁簿':$('heading').textContent+' · '+$('count').textContent;
 s.innerHTML='<div class="modalTop"><h2 id="shareTitle">分享連結</h2>'+closeButton+'</div><p>'+esc(title)+'</p>'+
 '<input id="url" aria-label="分享網址" value="'+esc(url)+'" readonly>'+
 '<button class="primary wide" id="copy">'+icon('link')+'複製連結</button>'+
 (navigator.share?'<button class="shareNative" id="native">'+icon('share')+'使用其他應用程式分享</button>':'')+
 '<small id="copyStatus" role="status">'+(!v&&state.tab==='saved'?'分享網站首頁，不包含私人收藏。':'')+'</small>';
 s.showModal();
 $('url').onclick=()=>$('url').select();
 $('copy').onclick=async()=>{
  let ok=false;
  try{await navigator.clipboard.writeText(url);ok=true}catch{
   $('url').focus();$('url').select();try{ok=document.execCommand('copy')}catch{}
  }
  $('copy').textContent=ok?'已複製連結':'複製連結';
  $('copyStatus').textContent=ok?'現在可以貼給朋友了。':'請選取上方網址，再使用裝置的複製功能。';
 };
 if($('native'))$('native').onclick=async()=>{try{await navigator.share({title:document.title,text:title,url})}catch(e){if(e.name!=='AbortError')$('copyStatus').textContent='請使用複製連結功能。'}};
}
for(const d of document.querySelectorAll('dialog')){
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close()}});
}
$('profile').addEventListener('close',()=>{if(!$('profile').open){state.id='';sync()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const a=b.dataset;
 if('close' in a)b.closest('dialog').close();
 else if(a.save){
  const was=saved.delete(a.save);if(!was)saved.add(a.save);
  const ok=store.set(KEY,JSON.stringify([...saved]));
  render();
  if($('profile').open){const v=byId.get(a.save);$('profile').querySelector('.bookmark').outerHTML=saveButton(v);$('profile').querySelector('.bookmark').focus({preventScroll:true})}
  else{document.querySelector('[data-save="'+a.save+'"]')?.focus({preventScroll:true});toast(!ok?'收藏僅在本次瀏覽有效':was?'已取消收藏':'已加入我的收藏')}
 }
 else if(a.detail)showProfile(byId.get(a.detail));
 else if(b.id==='share'||a.share)shareDialog(byId.get(a.share));
 else if('cat' in a){$('profile').close();update({cat:a.cat,id:''},true)}
 else if(a.tab)update({...defaults(),tab:a.tab},false);
 else if(a.view){view=a.view;store.set('yanwei.layout',view);render()}
 else if(a.page)update({page:Number(a.page)},true);
 else if(a.remove)update({[a.remove]:''});
 else if('new' in a)update({q:'近期新增'});
 else if('recent' in a)update({q:'最新收錄'},true);
 else if(a.group)update({q:a.group},true);
 else if('reset' in a)update({...defaults(),tab:state.tab});
 else if(b.closest('.quick'))update({...defaults(),q:b.textContent});
 else if(b.id==='top')window.scrollTo({top:0,behavior:'smooth'});
 else if(b.id==='clear'){update({q:''});$('query').focus()}
});
$('query').maxLength=100;
$('query').addEventListener('input',e=>{if(!e.isComposing)update({q:e.target.value})});
$('query').addEventListener('compositionend',e=>update({q:e.target.value}));
$('searchForm').addEventListener('submit',e=>{e.preventDefault();$('query').blur();update({q:$('query').value},true)});
for(const key of ['cat','city','kind'])$(key).addEventListener('change',e=>update({[key]:e.target.value}));
function init(){
 read();render();
 if(state.id)showProfile(byId.get(state.id));
 else if($('profile').open)$('profile').close();
}
window.addEventListener('hashchange',init);
init();
