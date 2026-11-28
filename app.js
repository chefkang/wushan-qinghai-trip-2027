(() => {
  'use strict';
  const data = window.TRIP_DATA;
  const executionData = window.EXECUTION_DATA || {stages:[],tasks:[]};
  const foodData = window.FOOD_DATA || {meals:[]};
  const lakePlayData = window.LAKE_PLAY_DATA || {};
  const $ = id => document.getElementById(id);
  const money = n => '¥' + Math.round(n).toLocaleString('zh-CN');
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const map = keyword => `https://uri.amap.com/search?keyword=${encodeURIComponent(keyword)}&callnative=1`;
  const storageKey = 'wushan-qinghai-2027-v4';
  let stored = {};
  try {
    const latest=localStorage.getItem(storageKey);
    if(latest)stored=JSON.parse(latest);
    else {
      const previous=JSON.parse(localStorage.getItem('wushan-qinghai-2027-v3')||'{}');
      for(const key of ['hotel','hotelPrice','mehoodTotal','sofitelTotal','fuelConsumption','fuelPrice','outbound','airport','checks'])if(Object.prototype.hasOwnProperty.call(previous,key))stored[key]=previous[key];
      for(const key of ['rentalA','rentalB'])if(previous[key+'Edited']){stored[key]=previous[key];stored[key+'Edited']=true;}
      stored.route='a';stored.temple=false;
    }
    if(!stored||typeof stored!=='object')stored={};
  } catch (_) {}
  const defaults = {route:'a',temple:false,lakeMode:'lake',day:'d31',hotel:'mehood',hotelPrice:700,mehoodTotal:1204,sofitelTotal:2364,rentalA:1667,rentalB:1771,rentalAEdited:false,rentalBEdited:false,fuelConsumption:12,fuelPrice:7.5,outbound:'',airport:'',checks:{},executionChecks:{},executionStage:'all',executionOnlyPending:false,executionNotice:'',foodSelections:{},diningBudget:700,foodAppliedSignature:'',foodNotice:''};
  const state = {...defaults,...stored,checks:{...(stored.checks || {})},executionChecks:{...(stored.executionChecks || {})},foodSelections:{...(stored.foodSelections||{})}};
  if (!['a','b'].includes(state.route)) state.route='a';
  if(state.route==='b')state.temple=false;
  if(!['lake','city'].includes(state.lakeMode))state.lakeMode='lake';
  if (!data.dates.some(d=>d.id===state.day)) state.day='d31';
  const save = () => {try {localStorage.setItem(storageKey,JSON.stringify(state));} catch (_) {}};
  const num = (value,fallback=0) => {const n=Number(value);return Number.isFinite(n) && n>=0 ? n : fallback;};
  const currentDay = day => {
    let current=day.id==='d3' ? state.route==='b' ? {...day,...day.alternative} : state.temple ? {...day,...day.temple} : {...day} : {...day};
    if(day.id==='d31')current={...current,items:current.items.map(item=>item[1]==='一嗨中川机场店取坦克300'?[item[0],item[1],state.route==='b'?'T3停车楼P4层D区。所选“坦克300·雪地胎”3天含百万守护确认页总1771元；核验轮胎、灯光、防冻玻璃水、油量和车身，拍照留存。取车晚于预约需联系门店。':'T3停车楼P4层D区。所选坦克300西宁异地还3天含百万守护确认页总1667元；此车未核到雪地胎，不作雪地胎承诺。核验轮胎、灯光、油量和车身，拍照留存。',item[3],item[4]]:item)};
    if(state.hotel==='jinmao') {
      if(day.id==='d31') current={...current,overnight:'武山 · 金茂大酒店',items:current.items.map(item=>item.map((v,index)=>typeof v==='string'?(v.replaceAll('美豪酒店天水武山宁远大道店','武山金茂大酒店').replace('美豪酒店入住，休息','金茂酒店入住，休息').replace('两间45㎡雅致行政大床房，各住一人，含每房1份早餐。24小时前台，需提前确认晚到保留与供暖。','两间房，各住一人。房型、实价、早餐、无烟、供暖与晚到保留均需在具体订单确认。')):v))};
      if(day.id==='d1') current={...current,items:current.items.map(item=>item[1]==='早餐，收好随身物品'?[item[0],item[1],'早餐按金茂实际房价方案安排；与婚礼主办方确认入席时间。',item[3]]:item)};
    }
    return current;
  };

  function switchPage(name, focus=false) {
    if (!['execution','itinerary','hotels','rental','budget','food'].includes(name)) name='execution';
    document.body.classList.toggle('execution-home',name==='execution');
    document.querySelectorAll('.page-panel').forEach(panel=>panel.hidden=panel.id !== `panel-${name}`);
    document.querySelectorAll('[data-nav]').forEach(button=>{
      const active=button.dataset.nav===name;
      button.classList.toggle('active',active);
      if(active) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
    });
    if(focus) { $('main').focus({preventScroll:true}); $('panel-'+name).scrollIntoView({block:'start',behavior:'instant'}); }
  }
  document.querySelectorAll('[data-nav]').forEach(button=>button.addEventListener('click',()=>{location.hash=button.dataset.nav;switchPage(button.dataset.nav,true);}));
  document.querySelectorAll('[data-jump]').forEach(link=>link.addEventListener('click',()=>switchPage(link.dataset.jump,true)));
  window.addEventListener('hashchange',()=>switchPage(location.hash.slice(1)));
  switchPage(location.hash.slice(1));

  function renderDayTabs() {
    $('day-tabs').innerHTML=data.dates.map(day=>`<button class="day-tab ${state.day===day.id?'active':''}" role="tab" aria-selected="${state.day===day.id}" aria-controls="day-view" id="tab-${day.id}" tabindex="${state.day===day.id?'0':'-1'}" data-day="${day.id}"><strong>${day.date}</strong><span>${day.weekday} · ${day.tag}</span></button>`).join('');
    $('day-tabs').querySelectorAll('[data-day]').forEach(button=>button.addEventListener('click',()=>{state.day=button.dataset.day;save();renderDayTabs();renderDay();}));
  }
  $('day-tabs').addEventListener('keydown',event=>{
    const index=data.dates.findIndex(day=>day.id===state.day);
    let next=index;
    if(event.key==='ArrowRight')next=(index+1)%4;else if(event.key==='ArrowLeft')next=(index+3)%4;else if(event.key==='Home')next=0;else if(event.key==='End')next=3;else return;
    event.preventDefault();state.day=data.dates[next].id;save();renderDayTabs();renderDay();$('tab-'+state.day).focus();
  });
  function renderDay() {
    const day=currentDay(data.dates.find(d=>d.id===state.day));
    $('day-view').setAttribute('aria-labelledby','tab-'+day.id);
    $('day-view').innerHTML=`<article class="day-card"><div class="day-heading"><h3>${escape(day.title)}</h3><div class="day-meta"><span>${escape(day.drive)}</span><span>${escape(day.overnight)}</span></div></div>${day.warning?`<div class="warning">${escape(day.warning)}</div>`:''}<div class="timeline">${day.items.map(item=>`<div class="timeline-item" data-kind="${escape(item[3])}"><time class="timeline-time">${escape(item[0])}</time><span class="timeline-track" aria-hidden="true"><span class="timeline-dot"></span></span><div class="timeline-content"><h4>${escape(item[1])}</h4><p>${escape(item[2])}</p>${item[4]?`<a class="map-link" href="${map(item[4])}" target="_blank" rel="noopener">地图导航</a>`:''}</div></div>`).join('')}</div>${day.fallback?`<p class="fallback"><strong>天气备选：</strong>${escape(day.fallback)}</p>`:''}</article>`;
    $('print-itinerary').innerHTML=data.dates.map(raw=>{const d=currentDay(raw);return `<article class="print-day"><h3>${escape(d.date+' '+d.title)}</h3><p>${escape(d.drive+'；'+d.overnight)}</p>${d.warning?`<p>${escape(d.warning)}</p>`:''}<ul>${d.items.map(i=>`<li><strong>${escape(i[0]+' '+i[1])}</strong>${escape(i[2])}</li>`).join('')}</ul>${d.fallback?`<p>${escape(d.fallback)}</p>`:''}</article>`;}).join('');
  }
  function renderRoute() {
    document.querySelectorAll('[data-route]').forEach(button=>{const active=button.dataset.route===state.route;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
    $('overview-route').textContent=state.route==='a'?(state.temple?'西宁还车 · 可选塔尔寺':'西宁还车 · 3号少开车'):'兰州还车 · 雪地胎备选';
    $('route-end-label').textContent=state.route==='a'?'西宁机场':'兰州机场';
    $('rental-return-time').textContent=state.route==='a'?'1月3日 17:00':'1月3日 15:00';
    $('rental-return-store').textContent=state.route==='a'?'西宁曹家堡机场店':'兰州中川机场原店';
    $('rental-duration-hours').textContent=state.route==='a'?'70.5小时':'68.5小时';
    document.querySelectorAll('[data-temple-toggle]').forEach(input=>{input.checked=state.route==='a'&&Boolean(state.temple);input.disabled=state.route==='b';});
    $('temple-mode-help').textContent=state.route==='b'?'仅A西宁方案可选；B跨城还车不安排塔尔寺。':state.temple?'已加入：当天约90–110 km，道路1.5–2.5小时，不含参观；预算与时间线同步更新。':'默认关闭：3号休息，午前退房寄存行李，仅开约40 km去机场。';
    $('sofitel-checkout-info').textContent=state.route==='a'&&!state.temple?'1月3日11:30–12:00前办理退房并寄存行李，贵重物品随身；下午取行李去机场，不默认延迟退房。':state.route==='a'?'选择塔尔寺后，1月3日09:00前退房装车，证件与贵重物品随身。':'兰州还车备选：1月3日09:00出发前完成退房装车，留出跨城道路时间。';
    renderDay();renderDrivingOverview();renderBudget();renderExecution();renderFood();renderVisuals();
  }
  function renderVisuals(){
    const routeImage=state.route==='b'?'assets/visuals/route-b.svg':'assets/visuals/route-a.svg';
    $('route-visual-image').src=routeImage;$('route-visual-link').href=routeImage;
    $('route-visual-image').alt=state.route==='b'?'B方案路线示意：兰州机场取车，武山婚礼，西宁及青海湖，3号自驾回兰州机场原店还车后飞长沙。示意图非导航、非实景。':'A主线路线示意：兰州机场取车，武山婚礼，西宁及青海湖，3号在西宁机场还车后飞长沙。示意图非导航、非实景。';
    $('route-visual-summary').textContent=state.route==='b'?'B备选 · 兰州原店还车，3号跨城返程':state.temple?'A主线 · 西宁还车，已选塔尔寺':'A主线 · 西宁还车，3号留作休息';
    const routeNotes=[`图示为${state.route==='b'?'B兰州返程':'A西宁返程'}的城市与路段骨架，点击图片可打开大图；不是导航地图。`];
    if(state.route==='a'&&state.temple)routeNotes.push('你已选择塔尔寺，3号的额外支线和时间以动态执行清单为准。');
    if(state.lakeMode==='city')routeNotes.push('你已选择2号市区备选，图中的青海湖段是原计划，当天不执行该支线。');
    $('route-visual-caption').textContent=routeNotes.join('');
    const dayNotes=['图展示四日主题与A/B返程对照，不是当前动态时间表；准确时段见下方文字。'];
    if(state.route==='b')dayNotes.push('你当前选择B，3号需跨城去兰州机场，按下方B时间线执行。');
    if(state.route==='a'&&state.temple)dayNotes.push('你已加塔尔寺，按A可选寺院时间线执行。');
    if(state.lakeMode==='city')dayNotes.push('当前执行清单已改西宁市区，本图1月2日湖边仍为原计划参考。');
    $('days-visual-caption').textContent=dayNotes.join('');
    $('stays-visual-caption').textContent=state.hotel==='jinmao'?'图示默认美豪一晚、索菲特两晚；你已选择首晚金茂，当前住宿以金茂两间真实订单为准。此图不是房间实景。':'默认美豪一晚、索菲特两晚，两人各住一间；此图不是房间实景，房型、早餐与退改见下方酒店卡。';
    $('rental-visual-caption').textContent=state.route==='b'?'当前B方案按“兰州原店15:00还车”一块执行，不能套用A的17:00；实际入口和会合位置以门店当天指引为准。':'当前A方案按“西宁17:00还车”一块执行，不能套用B的原店15:00；实际入口和会合位置以门店当天指引为准。';
    renderLakePlay();
  }
  function renderLakePlay(){
    const city=state.lakeMode==='city';
    $('lake-play-card').classList.toggle('is-reference',city);
    $('lake-play-title').textContent=lakePlayData.title||'1月2日：青海湖自驾怎么玩';
    $('lake-play-mode').textContent=city?'1月2日执行市区备选 · 以下仅为湖区原计划参考':'湖区自驾原计划 · 出发前确认当日道路与开放';
    $('lake-play-intro').textContent=lakePlayData.intro||'';
    $('lake-play-city-notice').hidden=!city;$('lake-play-city-notice').textContent=city?(lakePlayData.cityNote||'已选市区备选，以下湖区玩法仅为原计划参考。'):'';
    $('lake-play-visual-caption').textContent=city?'你已选市区备选，本图湖区玩法当天不执行，仅作原计划参考；不是导航地图。':'三段体验的自驾玩法示意，点击可看大图。图中不表示当年项目已开放，具体按官方答复与当日条件执行。';
    $('lake-play-route').textContent=lakePlayData.route||'';$('lake-play-route-note').textContent=lakePlayData.routeNote||'';
    $('lake-play-experiences').innerHTML=(lakePlayData.experiences||[]).map((experience,index)=>`<article><span class="lake-experience-label">体验 ${index+1}</span><h4>${escape(experience.title)}</h4><p>${escape(experience.text)}</p></article>`).join('');
    $('lake-play-times').innerHTML=`<ol>${(lakePlayData.times||[]).map(item=>`<li><time>${escape(item[0])}</time><div><strong>${escape(item[1])}</strong><p>${escape(item[2])}</p></div></li>`).join('')}</ol>`;
    const optional=lakePlayData.optionalProject||{};
    $('lake-play-optional').innerHTML=`<h4>${escape(optional.title||'')}</h4><p>${escape(optional.text||'')}</p>${optional.budget?`<p class="lake-optional-budget">${escape(optional.budget)}</p>`:''}`;
    const contact=lakePlayData.contact||{};
    $('lake-play-contact').innerHTML=`<p class="lake-contact-line"><strong>${escape(contact.label||'官方咨询')}</strong>${contact.phone?`<a class="button primary" href="tel:${escape(contact.phone.replace(/[^\d+]/g,''))}">${escape(contact.phone)}</a>`:''}</p>${contact.script?`<pre class="execution-script">${escape(contact.script)}</pre><button type="button" class="button" id="copy-lake-script">复制咨询话术</button>`:''}${contact.sourceUrl?`<p class="lake-contact-source"><a href="${escape(contact.sourceUrl)}" target="_blank" rel="noopener">${escape(contact.sourceTitle||'咨询电话来源')}</a></p>`:''}`;
    $('lake-play-stay-note').textContent=lakePlayData.stayNote||'';
  }
  $('lake-play-contact').addEventListener('click',async event=>{if(event.target.id!=='copy-lake-script'||!lakePlayData.contact||!lakePlayData.contact.script)return;try{await navigator.clipboard.writeText(lakePlayData.contact.script);showToast('咨询话术已复制，请确认后自行联系');}catch(_){showToast('复制未成功，可长按上方话术选择复制');}});
  document.querySelectorAll('[data-route]').forEach(button=>button.addEventListener('click',()=>{const previous=state.route;state.route=button.dataset.route;if(state.route==='b')state.temple=false;if(previous!==state.route)invalidateExecution('route');save();renderRoute();}));
  document.querySelectorAll('[data-temple-toggle]').forEach(input=>input.addEventListener('change',()=>{if(state.route!=='a')return;const previous=state.temple;state.temple=input.checked;if(previous!==state.temple)invalidateExecution('temple');save();renderRoute();}));
  document.querySelectorAll('[data-map]').forEach(link=>{link.href=map(link.dataset.map);link.target='_blank';link.rel='noopener';});

  function renderDrivingOverview(){
    const last=state.route==='b'?['01/03','约223 km','3.5–4.5小时，含休息','早落地备选：09:00跨城去兰州机场']:state.temple?['01/03','约90–110 km','1.5–2.5小时，不含参观','可选塔尔寺：早退房，下午去西宁机场']:['01/03','约40 km','1–1.5小时','主线休息：不去远处，15:00起去机场'];
    const rows=[['12/31','约300 km','4–5小时，含休息','17:10落地后夜间高速，机场先吃饭'],['01/01','约450 km','6–7小时，含休息','超过4–5小时偏好；16:00、18:00停车'],['01/02','往返约300 km','冬季车程5–6小时','08:30出发，16:30回西宁，午饭看湖另留时间'],last];
    $('driving-overview-rows').innerHTML=rows.map((row,index)=>`<tr${index===1?' class="driving-heavy"':''}>${row.map((cell,i)=>i===0?`<th scope="row">${escape(cell)}</th>`:`<td>${escape(cell)}</td>`).join('')}</tr>`).join('');
    const km=state.route==='b'?1280:state.temple?1150:1100;
    $('driving-plan-description').textContent=`按你为主要驾驶员安排，不默认两人能轮换。当前方案全程按约${km} km筹备；时间与里程均为冬季规划预留，不是实时导航实测。1号和2号开车较久，无法都压到每天4–5小时，所以主线把3号留作休息。`;
  }

  function executionSteps(){
    return (executionData.steps||[]).map((source,index)=>{
      const variants=source.variants||{};
      let step={...source,number:index+1,...(variants[state.route]||{})};
      if(state.route==='a')step={...step,...(state.temple?(variants.temple||variants.aTemple||{}):(variants.rest||variants.aRest||{}))};
      if(state.lakeMode==='city')step={...step,...(variants.city||{})};
      step={...step,...(variants[state.hotel]||{})};
      if(state.route==='b'&&source.bScript)step.script=source.bScript;
      if(step.routes&&!step.routes.includes(state.route))return null;
      if(step.onlyRoute&&step.onlyRoute!==state.route)return null;
      if(step.onlyTemple&&!(state.route==='a'&&state.temple))return null;
      return step;
    }).filter(Boolean);
  }
  function invalidateExecution(kind){
    let cleared=0;
    for(const step of executionData.steps||[]){
      const sensitive=kind==='route'?step.routeSensitive:kind==='temple'?step.templeSensitive:kind==='lake'?(step.id==='lake-go'||Boolean(step.variants&&step.variants.city)):step.hotelSensitive;
      if(sensitive&&state.executionChecks[step.id]){delete state.executionChecks[step.id];cleared++;}
    }
    const change=kind==='route'?'返程方案':kind==='temple'?'塔尔寺选项':kind==='lake'?'2号湖边 / 市区执行分支':'武山住宿选择';
    state.executionNotice=`${change}已改变。${cleared?`已清除${cleared}项相关完成勾选，请按新方案复核。`:'相关办理与当天步骤请按新方案复核。'}这只更新本机执行清单，不会更改、取消或重新预订任何真实订单。`;
  }
  function executionListHTML(value,ordered=false){
    if(!value)return '';
    const items=Array.isArray(value)?value:[value];
    const tag=ordered?'ol':'ul';
    return `<${tag}>${items.map(item=>`<li>${escape(typeof item==='string'?item:JSON.stringify(item))}</li>`).join('')}</${tag}>`;
  }
  function executionParameters(step){
    if(step.parameters)return executionListHTML(step.parameters);
    if(!step.routeSensitive)return '';
    const params=(executionData.routeParams||{})[state.route];
    if(!params)return '';
    let keys=['car','pickup','return','carFee'];
    if(['book-flight','airport-home'].includes(step.id))keys=['flight','flightPerPerson','flightTotal'];
    if(['fuel-airport','car-return'].includes(step.id))keys=['return','returnAddress','returnPhone','returnDeadline'];
    if(['return-checkout','return-luggage','archive'].includes(step.id))keys=['name','return','flight'];
    const labels={name:'当前方案',car:'车型',pickup:'取车填写',return:'还车填写',carFee:'已查费用',flight:'返程填写',flightPerPerson:'每人页面价',flightTotal:'两人页面价',returnAddress:'还车位置',returnPhone:'门店电话',returnDeadline:'预约还车完成时间'};
    return `<ul>${keys.filter(key=>params[key]!==undefined).map(key=>`<li><strong>${escape(labels[key]||key)}：</strong>${escape(params[key])}${key==='flightTotal'||key==='flightPerPerson'?'元':''}</li>`).join('')}</ul>`;
  }
  function executionField(title,value,className=''){
    if(!value)return '';
    return `<section class="execution-task-section ${className}"><h4>${escape(title)}</h4>${Array.isArray(value)?executionListHTML(value):`<p>${escape(value)}</p>`}</section>`;
  }
  function executionLinks(step,print=false){
    return (step.links||[]).filter(link=>/^(https?:|tel:)/i.test(link.url||'')).filter(link=>!(/^[AB]\s/.test(link.label||''))||link.label[0].toLowerCase()===state.route).map(link=>`<a ${print?'':'class="button" '}href="${escape(link.url)}"${link.url.startsWith('tel:')?'':' target="_blank" rel="noopener"'}>${escape(link.label)}${print?`（${escape(link.url)}）`:''}</a>`).join(print?' · ':'');
  }
  function executionDependencies(step,steps){
    const required=(step.depends||[]).map(id=>steps.find(item=>item.id===id)).filter(Boolean);
    return required.length?`<p class="execution-dependencies">先完成：${required.map(item=>`${escape(item.title)}（${state.executionChecks[item.id]?'已标记完成':'未勾选'}）`).join('；')}</p>`:'';
  }
  function executionDetailHTML(step,steps,print=false){
    const params=executionParameters(step);
    return `${executionDependencies(step,steps)}${params?`<section class="execution-task-section execution-parameters"><h4>填写参数 · 当前方案</h4>${params}</section>`:''}<section class="execution-task-section"><h4>按顺序操作</h4>${executionListHTML(step.actions,true)}</section>${executionField('核对这些条件',step.verify)}${executionField('做到什么才算完成',step.proof,'execution-proof')}${executionField('如果没办成',step.failure,'execution-fallback')}${step.script?`<section class="execution-task-section"><h4>可直接复制的沟通话术</h4><pre class="execution-script">${escape(step.script)}</pre>${print?'':`<div class="execution-script-actions"><button class="button" type="button" data-copy-script="${escape(step.id)}">复制话术</button><span class="fineprint">按你的实际情况确认后使用</span></div>`}</section>`:''}`;
  }
  function renderExecution(){
    const steps=executionSteps(),phases=executionData.phases||[],completed=steps.filter(step=>state.executionChecks[step.id]).length;
    if(state.executionStage!=='all'&&!phases.some(phase=>phase.id===state.executionStage))state.executionStage='all';
    const next=steps.find(step=>!state.executionChecks[step.id]);
    $('execution-count').textContent=`${completed} / ${steps.length} 项完成`;
    const percent=steps.length?Math.round(completed/steps.length*100):0;
    $('execution-progress-fill').style.width=percent+'%';$('execution-progress-track').setAttribute('aria-valuenow',String(percent));
    $('execution-next-title').textContent=next?`${String(next.number).padStart(2,'0')} · ${next.title}`:steps.length?'当前清单已全部标记完成':'执行内容尚未载入';
    $('execution-next-when').textContent=next?next.when||'':steps.length?'出发前仍按你的实际订单和当日情况核对。':'';
    $('execution-next-button').disabled=!next;
    $('execution-current-mode').textContent=`当前：${state.route==='a'?'A西宁还车 · '+(state.temple?'已选塔尔寺':'3号休息'):'B兰州原店还车 · 不含塔尔寺'} · 2号${state.lakeMode==='city'?'市区备选':'湖边计划'}`;
    $('execution-lake-mode').value=state.lakeMode;
    $('execution-review-note').hidden=!state.executionNotice;$('execution-review-note').textContent=state.executionNotice||'';
    $('execution-global-notes').innerHTML=(executionData.globalNotes||[]).length?`<details class="execution-master-notes"><summary>办理顺序与使用说明</summary>${executionListHTML(executionData.globalNotes)}</details>`:'';
    const timing=(executionData.steps||[]).map(step=>step.verify||'').find(value=>typeof value==='string'&&value.includes('特别注意：'));
    $('execution-timing-note').hidden=!timing;$('execution-timing-note').textContent=timing?timing.split('特别注意：').slice(1).join('特别注意：'):'';
    const tabs=[{id:'all',title:'全部'},...phases];
    $('execution-stage-tabs').innerHTML=tabs.map(phase=>{const members=phase.id==='all'?steps:steps.filter(step=>step.phase===phase.id),done=members.filter(step=>state.executionChecks[step.id]).length;return `<button type="button" role="tab" aria-selected="${state.executionStage===phase.id}" class="execution-stage-tab ${state.executionStage===phase.id?'active':''}" data-execution-phase="${escape(phase.id)}">${escape(phase.title)}<small>${done}/${members.length}</small></button>`;}).join('');
    $('execution-only-pending').checked=Boolean(state.executionOnlyPending);
    const visible=steps.filter(step=>(state.executionStage==='all'||step.phase===state.executionStage)&&(!state.executionOnlyPending||!state.executionChecks[step.id]));
    $('execution-list').innerHTML=visible.length?visible.map(step=>{const done=Boolean(state.executionChecks[step.id]);return `<article class="execution-card ${done?'done':''}" id="execution-task-${escape(step.id)}" tabindex="-1"><div class="execution-card-top"><span class="execution-number">${String(step.number).padStart(2,'0')}</span><div><h3 class="execution-task-title">${escape(step.title)}</h3><p class="execution-task-when">${escape(step.when||'')}</p></div><label class="execution-complete-label"><input type="checkbox" data-execution-check="${escape(step.id)}" ${done?'checked':''}><span>${done?'已标记完成':'标记完成'}</span></label></div>${step.actions&&step.actions[0]?`<p class="execution-task-summary">${escape(step.actions[0])}</p>`:''}<details class="execution-card-details" ${next&&next.id===step.id?'open':''}><summary>查看完整步骤、核对条件和完成凭证</summary><div class="execution-task-details">${executionDetailHTML(step,steps)}</div></details>${step.links&&step.links.length?`<div class="execution-task-links">${executionLinks(step)}</div>`:''}</article>`;}).join(''):'<p class="execution-empty">当前筛选下没有未完成任务；可切换阶段或取消“只看未完成”。</p>';
    $('print-execution').innerHTML=`<div class="execution-print-summary">当前${escape(state.route==='a'?'A西宁还车，'+(state.temple?'选塔尔寺':'3号休息'):'B兰州原店还车')}；2号${state.lakeMode==='city'?'执行市区备选（原预算保留，返后按实付结清）':'湖边计划，先核当日天气路况'}；${completed}/${steps.length}项由你标记完成。去程已出票，未作为清单任务预先勾选。完成状态只在本机保存，手机电脑不自动同步。以下打印包含当前方案所有任务，不受页面阶段和未完成筛选影响。${state.executionNotice?`<p>${escape(state.executionNotice)}</p>`:''}</div>${phases.map(phase=>`<h3 class="execution-print-stage">${escape(phase.title)}</h3>${steps.filter(step=>step.phase===phase.id).map(step=>`<article class="execution-print-task"><h3>${String(step.number).padStart(2,'0')} · ${escape(step.title)}</h3><p class="execution-print-status">${state.executionChecks[step.id]?'☑ 已标记完成':'☐ 待完成'} · ${escape(step.when||'')}</p>${executionDetailHTML(step,steps,true)}${step.links&&step.links.length?`<p class="execution-print-links">${executionLinks(step,true)}</p>`:''}</article>`).join('')}`).join('')}`;
  }
  $('execution-only-pending').addEventListener('change',()=>{state.executionOnlyPending=$('execution-only-pending').checked;save();renderExecution();});
  $('execution-lake-mode').addEventListener('change',()=>{const selected=$('execution-lake-mode').value;if(!['lake','city'].includes(selected)||selected===state.lakeMode)return;state.lakeMode=selected;invalidateExecution('lake');save();renderExecution();renderFood();renderVisuals();});
  $('execution-stage-tabs').addEventListener('click',event=>{const target=event.target.closest('[data-execution-phase]');if(!target)return;state.executionStage=target.dataset.executionPhase;save();renderExecution();});
  $('execution-next-button').addEventListener('click',()=>{const next=executionSteps().find(step=>!state.executionChecks[step.id]);if(!next)return;state.executionStage=next.phase;state.executionOnlyPending=false;save();renderExecution();const card=$('execution-task-'+next.id);if(card){card.scrollIntoView({block:'start',behavior:'smooth'});card.focus({preventScroll:true});}});
  $('execution-list').addEventListener('change',event=>{const target=event.target;if(!target.dataset.executionCheck)return;const id=target.dataset.executionCheck;if(!executionSteps().some(step=>step.id===id))return;state.executionChecks[id]=target.checked;save();renderExecution();});
  $('execution-list').addEventListener('click',async event=>{const button=event.target.closest('[data-copy-script]');if(!button)return;const step=executionSteps().find(item=>item.id===button.dataset.copyScript);if(!step||!step.script)return;try{await navigator.clipboard.writeText(step.script);showToast('话术已复制，请确认后自行联系商家');}catch(_){showToast('复制未成功，可在展开的话术上长按选择复制');}});

  function foodAvailable(item){
    if(item.routes&&!item.routes.includes(state.route))return false;
    if(item.hotels&&!item.hotels.includes(state.hotel))return false;
    const temple=state.route==='a'&&Boolean(state.temple);
    if(item.templeOnly&&!temple)return false;
    if(item.temple===false&&temple)return false;
    if(item.temple===true&&!temple)return false;
    if(item.lakeOnly&&state.lakeMode!=='lake')return false;
    if(item.cityOnly&&state.lakeMode!=='city')return false;
    return true;
  }
  function foodMeals(){
    return (foodData.meals||[]).filter(foodAvailable).map(source=>{
      const variants=source.variants||{};
      let meal={...source,...(variants[state.route]||{})};
      if(state.route==='a'&&state.temple)meal={...meal,...(variants.temple||{})};
      if(state.lakeMode==='city')meal={...meal,...(variants.city||{})};
      meal={...meal,...(variants[state.hotel]||{})};
      return {...meal,options:(meal.options||[]).filter(foodAvailable)};
    });
  }
  function foodEstimate(option){return Math.round((num(option.budgetMin)+num(option.budgetMax,num(option.budgetMin)))/2);}
  function foodPreview(){
    const meals=foodMeals();let total=0,selected=0,remaining=0;
    for(const meal of meals){const option=meal.options.find(item=>item.id===state.foodSelections[meal.id]);if(option){total+=foodEstimate(option);selected++;}else{total+=num(meal.baselineBudget);remaining+=num(meal.baselineBudget);}}
    return {meals,total,selected,remaining};
  }
  function foodSignature(){return JSON.stringify({route:state.route,temple:state.temple,lake:state.lakeMode,hotel:state.hotel,selections:foodMeals().map(meal=>[meal.id,state.foodSelections[meal.id]||''])});}
  function renderFood(){
    const meals=foodMeals(),removed=[];
    for(const [id,optionId]of Object.entries(state.foodSelections)){const meal=meals.find(item=>item.id===id);if(!meal||!meal.options.some(option=>option.id===optionId)){delete state.foodSelections[id];removed.push(id);}}
    if(removed.length){
      const revoked=Boolean(state.foodAppliedSignature);
      if(revoked){state.diningBudget=700;state.foodAppliedSignature='';}
      state.foodNotice=`当前路线、天气备选或住宿条件已变，已清除${removed.length}个不适用餐次选择。${revoked?'原已应用的餐饮预算已撤回，费用页恢复700元预留；':'餐饮仍保留原预留；'}真实订单未变，重新选餐后可主动应用预算。`;
      save();if(revoked)renderBudget();
    }
    const preview=foodPreview();
    $('food-intro').innerHTML=`<p>${escape(foodData.budgetMethod||'默认餐饮预留700元，选餐后由你主动应用预算。')}</p>${foodData.scope?`<p>${escape(foodData.scope)}</p>`:''}${foodData.notes?`<details class="food-notes"><summary>营业、价格和餐次安排说明</summary>${executionListHTML(foodData.notes)}</details>`:''}`;
    $('food-current-budget').textContent=money(num(state.diningBudget,700));$('food-preview-budget').textContent=money(preview.total);$('food-selection-count').textContent=`${preview.selected} / ${preview.meals.length}`;
    $('food-budget-note').textContent=`已选${preview.selected}个餐次；未选餐次仍保留${money(preview.remaining)}，不漏算。选项以两人筹备区间中值计，不是实时菜单价；酒店含早和婚宴不重复计费。`;
    const applied=state.foodAppliedSignature&&state.foodAppliedSignature===foodSignature();
    $('food-apply-status').textContent=applied?`已主动应用本次选餐估算 ${money(num(state.diningBudget))}；实际用餐后按支付记录结清。`:state.foodAppliedSignature?`选项或分支有变化，尚未重新应用；费用页仍保留 ${money(num(state.diningBudget,700))}。`:`当前仍用原餐饮预留 ${money(num(state.diningBudget,700))}；未自动替换费用页。`;
    $('food-apply-status').classList.toggle('food-apply-status-pending',!applied&&Boolean(state.foodAppliedSignature));
    $('food-review-note').hidden=!state.foodNotice;$('food-review-note').textContent=state.foodNotice||'';
    $('apply-food-budget').disabled=!meals.length;
    $('food-list').innerHTML=meals.map(meal=>{const selected=meal.options.find(option=>option.id===state.foodSelections[meal.id]);return `<article class="food-meal"><header class="food-meal-header"><div><span class="food-meal-date">${escape(meal.date||'')}</span><h3>${escape(meal.title)}</h3><p>${escape(meal.selectionNote||'')}</p></div><div><span class="food-baseline">${selected?`已选 · 两人估算${money(foodEstimate(selected))}`:`未选 · 保留原预留${money(num(meal.baselineBudget))}`}</span>${selected?`<button class="food-clear" type="button" data-food-clear="${escape(meal.id)}">清除此餐选择</button>`:''}</div></header><div class="food-options">${meal.options.map((option,index)=>{const chosen=selected&&selected.id===option.id,low=num(option.budgetMin),high=num(option.budgetMax,low);return `<section class="food-option ${chosen?'selected':''}"><label class="food-option-select"><input type="radio" name="food-${escape(meal.id)}" data-food-meal="${escape(meal.id)}" value="${escape(option.id)}" ${chosen?'checked':''}><strong>${String.fromCharCode(65+index)} · ${escape(option.name)}</strong></label><p class="food-option-price">${low===high?money(low):`${money(low)}–${money(high)}`} <span>/ 两人筹备</span></p>${option.budgetLabel?`<p class="food-option-location">${escape(option.budgetLabel)}</p>`:''}${executionListHTML(option.dishes)}${option.why?`<p class="food-option-location">${escape(option.why)}</p>`:''}<p class="food-option-location">${escape(option.address||'')}</p><p class="food-option-status">${escape(option.status||'营业与菜价出发前另核。')}</p><div class="food-option-links">${option.mapKeyword?`<a class="button" href="${map(option.mapKeyword)}" target="_blank" rel="noopener">地图找店</a>`:''}</div>${option.sourceUrls&&option.sourceUrls.length?`<details class="food-option-sources"><summary>查看查询来源</summary>${option.sourceUrls.filter(url=>/^https?:/i.test(url)).map((url,i)=>`<a href="${escape(url)}" target="_blank" rel="noopener">来源 ${i+1}</a>`).join('')}</details>`:''}</section>`;}).join('')}</div></article>`;}).join('');
  }
  $('food-list').addEventListener('change',event=>{const target=event.target;if(!target.dataset.foodMeal)return;const meal=foodMeals().find(item=>item.id===target.dataset.foodMeal);if(!meal||!meal.options.some(option=>option.id===target.value))return;state.foodSelections[meal.id]=target.value;save();renderFood();});
  $('food-list').addEventListener('click',event=>{const button=event.target.closest('[data-food-clear]');if(!button)return;delete state.foodSelections[button.dataset.foodClear];save();renderFood();});
  $('apply-food-budget').addEventListener('click',()=>{const preview=foodPreview();state.diningBudget=preview.total;state.foodAppliedSignature=foodSignature();save();renderBudget();renderFood();showToast(`餐饮预留已更新为${money(preview.total)}，未选餐次仍有预留`);});

  const inputs={hotel:'hotel-choice',hotelPrice:'hotel-price',mehoodTotal:'mehood-total',sofitelTotal:'sofitel-total',rentalA:'rental-a',rentalB:'rental-b',fuelConsumption:'fuel-consumption',fuelPrice:'fuel-price',outbound:'outbound',airport:'airport-transport'};
  function fillInputs(){Object.entries(inputs).forEach(([key,id])=>{$(id).value=state[key];});$('hotel-price').disabled=state.hotel==='mehood';$('mehood-total').disabled=state.hotel!=='mehood';}
  function renderBudget(){
    const mehoodTotal=num(state.mehoodTotal),sofitelTotal=num(state.sofitelTotal);
    const wushan=state.hotel==='mehood'?mehoodTotal:num(state.hotelPrice)*2;
    const mehoodQuoted=mehoodTotal===1204,sofitelQuoted=sofitelTotal===2364;
    $('mehood-total-status').textContent=mehoodQuoted?'已查含税总额 · 未锁价':'用户自填 · 两间一晚含税总额';
    $('sofitel-total-status').textContent=sofitelQuoted?'已查含税总额 · 未锁价':'用户自填 · 两间两晚含税总额';
    $('mehood-total-status').classList.toggle('user-edited',!mehoodQuoted);$('sofitel-total-status').classList.toggle('user-edited',!sofitelQuoted);
    const outbound=num(state.outbound),airport=num(state.airport),extra=outbound+airport;
    const rentalA=num(state.rentalA),rentalB=num(state.rentalB);
    const fuelConsumption=num(state.fuelConsumption),fuelPrice=num(state.fuelPrice);
    const templeActive=state.route==='a'&&Boolean(state.temple),mileageA=templeActive?1150:1100;
    const fuelA=Math.round(mileageA/100*fuelConsumption*fuelPrice),fuelB=Math.round(1280/100*fuelConsumption*fuelPrice);
    const sum=rows=>rows.reduce((n,row)=>n+row[1],0);
    const dining=num(state.diningBudget,700);
    const costsA=data.costs.a.map(row=>row[0].startsWith('油费')?[row[0],fuelA,`估算 · A ${mileageA} / B 1280 km × ${fuelConsumption} L/百公里 × ${fuelPrice}元/L`]:row[0]==='景区'?[row[0],templeActive?300:160,templeActive?'A含可选塔尔寺；B仅青海湖，均为两人预留非现价':'两方案仅青海湖与区间交通的两人预留，非现价']:row[0].startsWith('西宁酒店')?[row[0],sofitelTotal,sofitelQuoted?'已查含税总额 · 两间两晚':'用户自填含税总额 · 两间两晚']:row[0]==='两人餐饮'?[row[0],dining,state.foodAppliedSignature?'主动应用所选餐次与未选餐预留 · 筹备估算':'原餐饮预留 · 尚未按选餐更新']:row);
    const costsB=data.costs.b.map(row=>row[0].startsWith('油费')?[row[0],fuelB,row[2]]:row[0].startsWith('西宁酒店')?[row[0],sofitelTotal,row[2]]:row[0]==='两人餐饮'?[row[0],dining,row[2]]:row);
    const localA=sum(costsA)+wushan+rentalA,localB=sum(costsB)+wushan+rentalB;
    const totalA=localA+extra,totalB=localB+extra;
    $('total-a').textContent=money(localA);$('total-b').textContent=money(localB);
    $('full-total-a').textContent=money(totalA);$('full-total-b').textContent=money(totalB);
    $('overview-total').textContent=money(state.route==='a'?totalA:totalB);
    $('overview-cost-label').textContent=extra>0?'两人合计 · 含已补填项目':'两人当地+返程筹备预算';
    const diff=totalA-totalB;
    $('savings-text').textContent=diff>0?`按当前参数，B兰州备选少 ${money(diff)}，但3号开车更久`:diff<0?`按当前参数，B兰州备选比A${templeActive?'含寺':'休息主线'}多 ${money(-diff)}，3号也需跨城开车`:'按当前参数，两方案总预算相同；A西宁还车在3号开车更少';
    $('a-plan-label').textContent=templeActive?'A 西宁还车 · 已加塔尔寺':'A 西宁还车 · 3号休息主线';
    $('temple-budget-note').textContent=state.route==='b'?'B不含塔尔寺；下表A按3号休息主线比较。切回A后才可添加寺院。':templeActive?'A已含可选塔尔寺：全程约1150 km，景区预留300元。默认参数总9274元。':'A不去塔尔寺：全程约1100 km，景区只预留青海湖160元。默认参数总9089元。';
    const quotedA=!state.rentalAEdited&&rentalA===1667,quotedB=!state.rentalBEdited&&rentalB===1771;
    $('rental-a-status').textContent=quotedA?'已查确认页全包价 · 未锁价':'用户自填比价金额 · 非已查报价';
    $('rental-b-status').textContent=quotedB?'已查确认页全包价 · 未锁价':'用户自填比价金额 · 非已查报价';
    $('rental-a-status').classList.toggle('user-edited',!quotedA);$('rental-b-status').classList.toggle('user-edited',!quotedB);
    $('fuel-estimate-result').textContent=`油费联动估算：A ${mileageA} km / ${money(fuelA)}；B 1280 km / ${money(fuelB)}。12 L/百公里是初始冬季筹备参数，非实测油耗；平台详情9.86 L/百公里不代表冬季保证。`;
    $('budget-scope').textContent=`去程票款${outbound>0?'已计 '+money(outbound):'尚未计入'}；长沙机场往返交通${airport>0?'已计 '+money(airport):'尚未计入'}。未知金额留空或填0不代表免费；另留1000元机动，未含随礼、押金和个人购物。`;
    const rows=[
      [state.hotel==='mehood'?'武山美豪 · 两间一晚':'武山金茂 · 两间一晚',wushan,wushan,state.hotel==='mehood'?(mehoodQuoted?'已查含税总额 · 1204元':'用户自填含税总额 · 两间一晚'):'可编辑预算 · 每间H×2，实价待核'],
      ...costsA.map((row,index)=>[row[0].includes('返程')?'两人返程机票':row[0].startsWith('油费')?'油费':row[0],row[1],costsB[index][1],row[2]]),
      ['坦克300租车全包 · 3天',rentalA,rentalB,`西宁${quotedA?'确认页报价':'用户自填'}；兰州${quotedB?'雪地胎确认页报价':'用户自填'}；报价未锁定`],
      ['已购去程 · 两人合计',outbound,outbound,outbound>0?'按你填写的金额':'未知且尚未计入，不是免费'],
      ['长沙机场往返交通 · 两人',airport,airport,airport>0?'按你填写的金额':'未知且尚未计入，不是免费']
    ];
    $('cost-rows').innerHTML=rows.map(row=>`<tr><th scope="row">${escape(row[0])}</th><td>${money(row[1])}${row[0]==='两人返程机票'?'<small style="display:block;white-space:normal">20 kg托运方案</small>':''}</td><td>${money(row[2])}${row[0]==='两人返程机票'?'<small style="display:block;white-space:normal">20 kg托运已核</small>':''}</td><td>${escape(row[3])}</td></tr>`).join('');
    $('table-total-a').textContent=money(totalA);$('table-total-b').textContent=money(totalB);
  }
  Object.entries(inputs).forEach(([key,id])=>$(id).addEventListener('input',()=>{const previous=state[key];state[key]=$(id).value;if(key==='rentalA'||key==='rentalB')state[key+'Edited']=true;if(key==='hotel'&&previous!==state.hotel)invalidateExecution('hotel');save();$('hotel-price').disabled=state.hotel==='mehood';$('mehood-total').disabled=state.hotel!=='mehood';renderBudget();if(key==='hotel'){renderDay();renderExecution();renderFood();renderVisuals();}}));
  $('reset-budget').addEventListener('click',()=>{if(state.temple)invalidateExecution('temple');if(state.hotel!==defaults.hotel)invalidateExecution('hotel');Object.keys(inputs).forEach(key=>state[key]=defaults[key]);state.rentalAEdited=false;state.rentalBEdited=false;state.temple=false;state.diningBudget=700;state.foodAppliedSignature='';save();fillInputs();renderRoute();showToast('已恢复已查报价和预算初始参数');});
  function renderChecklist(){
    $('checklist').innerHTML=data.checklist.map(([id,title,description])=>`<label class="check-item"><input type="checkbox" data-check="${id}" ${state.checks[id]?'checked':''}><span><strong>${escape(title)}</strong><small>${escape(description)}</small></span></label>`).join('');
    $('checklist').querySelectorAll('[data-check]').forEach(input=>input.addEventListener('change',()=>{state.checks[input.dataset.check]=input.checked;save();updateChecklistCount();}));
    updateChecklistCount();
  }
  function updateChecklistCount(){$('checklist-count').textContent=`${data.checklist.filter(item=>state.checks[item[0]]).length} / ${data.checklist.length} 项`;}
  let toastTimer;
  function showToast(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2600);}
  $('print-button').addEventListener('click',()=>window.print());
  let routeVisualWasOpen=true;
  window.addEventListener('beforeprint',()=>{routeVisualWasOpen=$('route-visual-disclosure').open;$('route-visual-disclosure').open=true;});
  window.addEventListener('afterprint',()=>{$('route-visual-disclosure').open=routeVisualWasOpen;});
  const hotelsPanel=$('panel-hotels'),mehood=hotelsPanel.querySelector('.alternative-hotel'),jinmao=hotelsPanel.querySelector('.hotel-card');
  hotelsPanel.insertBefore(mehood,jinmao);
  fillInputs();renderDayTabs();renderRoute();renderChecklist();save();
})();
