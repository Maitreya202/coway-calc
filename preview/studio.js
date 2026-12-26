/* 직원 화면을 D안 목업과 같은 모양으로 바꾸는 덧씌움 코드 (미리보기 전용).
   계산은 베타의 함수를 그대로 쓰고, 화면 배치와 모양만 바꾼다. */
(function(){
var css = `
html { overflow-x:hidden; overflow-y:auto; height:auto; }
body, body.has-bbar { height:auto !important; overflow:visible !important; background:#d8d8d5 !important; padding-bottom:0 !important; }
#app { max-width:480px; margin:0 auto; background:linear-gradient(180deg,#fafaf9,#ecece9); min-height:100dvh; padding-bottom:110px; }
/* 상단: 로고 + 탭 */
.qd-head { position:sticky; top:0; z-index:30; padding:12px 15px 0 !important; background:#fff !important; box-shadow:0 4px 14px #00000014; }
.qd-head small { display:none; }
.qd-head .main-tabbar { display:flex !important; max-width:none !important; margin:6px 0 0 !important; padding:0 !important; gap:18px !important; }
.qd-head .main-tabbar button { flex:none !important; background:none !important; box-shadow:none !important; border-radius:0 !important; color:var(--sub) !important; font-size:13px !important; padding:11px 0 9px !important; border-bottom:2px solid transparent !important; transform:none !important; }
.qd-head .main-tabbar button.on { color:#111 !important; border-bottom-color:#111 !important; }
.qd-head #consoleLaunch { font-size:12px; font-weight:700; padding:9px 11px; border-radius:9px; color:#141414; background:linear-gradient(180deg,#fff,#eeeeeb); border:1px solid #d9d9d5; box-shadow:0 3px 0 #c4c4c0,0 5px 9px #0000001f; min-height:40px; }
.console-dock { display:none; }
#consolePanel { bottom:96px; }
/* 견적안 알약 */
#planBar .pl { display:flex; gap:6px; align-items:center; padding:14px 14px 10px; }
#planBar .pl button { font:inherit; font-size:13px; font-weight:700; min-height:40px; min-width:46px; padding:7px 15px; border-radius:20px; border:1px solid #d9d9d5; background:linear-gradient(180deg,#fff,#eeeeeb); box-shadow:0 3px 0 #c4c4c0,0 5px 9px #0000001f; color:#141414; cursor:pointer; }
#planBar .pl button.on { color:#fff; border-color:#000; background:linear-gradient(180deg,#3a3a3a,#111); box-shadow:0 3px 0 #000,0 6px 11px #00000040; }
#planBar .pl .txt { border:0; background:none; box-shadow:none; min-width:0; padding:7px 4px; }
#planBar .pl .sp { flex:1; }
.studio-hero { margin:0 14px !important; }
/* 제품 목록 */
#masterCheckBar { display:flex; flex-wrap:nowrap !important; padding:20px 14px 8px !important; }
#masterChkTitle { font-size:17px; font-weight:800; white-space:nowrap; min-width:0; }
#masterChkTitle .n { font-size:11px; background:#e9e9e6; border-radius:6px; padding:3px 7px; margin-left:4px; vertical-align:2px; }
#masterChkTitle small { display:block; font-size:11px; font-weight:500; }
#benBtn { display:none; }
#selModeBtn, #masterCheckBar .qd-btn { min-height:40px; font-weight:700; font-size:13px; }
#masterCheckBar .st-add { color:#fff; border-color:#000; background:linear-gradient(180deg,#3a3a3a,#111); box-shadow:0 3px 0 #000,0 6px 11px #00000040; }
#masterChkWrap { padding:4px 16px 10px !important; }
#bulkBar { margin:0 14px 10px !important; border-radius:12px !important; position:sticky; top:104px; z-index:20; }
#bulkBar button { min-height:40px; font-size:12px !important; }
.cart-list { margin:0 14px !important; background:#fff !important; border-radius:12px !important; }
.st-head { display:flex; justify-content:space-between; background:#f4f4f2; font-size:11px; font-weight:700; color:#6b6b6b; padding:8px 12px; border-bottom:1px solid var(--line); }
.cart-card { padding:0 !important; }
.it { min-height:64px !important; padding:12px !important; }
.it-name, .it-price { font-size:15px !important; font-weight:700; }
.it-price { font-size:16px !important; }
.it-desc { font-size:12px !important; }
.cart-list > p { padding:34px 16px !important; border:0 !important; }
/* 혜택 설계 */
.studio-ben { padding:20px 14px 0 !important; }
.studio-ben .sw { flex:none; width:48px; height:27px; border-radius:30px; background:#c4c4c0; position:relative; box-shadow:inset 0 3px 6px #00000040; }
.studio-ben .sw:after { content:""; position:absolute; width:21px; height:21px; border-radius:50%; top:3px; left:3px; background:radial-gradient(circle at 35% 30%,#fff 0,#fff 35%,#d8d8d5 100%); box-shadow:0 2px 5px #0006; transition:left .15s; }
.studio-ben .sw.on { background:#111; }
.studio-ben .sw.on:after { left:24px; }
/* 합계 타일 */
#totalBar .tiles { display:grid; grid-template-columns:1fr 1fr; gap:9px; padding:14px 14px 0; }
#totalBar .tile { background:#fff; border-radius:12px; padding:11px 12px; box-shadow:0 1px 0 #d2d2ce,0 4px 0 -1px #dcdcd8,0 14px 24px -8px #00000030; }
#totalBar .tile small { display:block; font-size:12px; color:#6b6b6b; }
#totalBar .tile b { display:block; font-size:17px; margin-top:3px; }
#totalBar .more { padding:10px 18px 0; font-size:11px; color:#6b6b6b; }
#totalBar .more summary { font-size:12px; padding:6px 0; cursor:pointer; }
#totalBar .more .box { background:#222; color:#fff; border-radius:12px; padding:10px 12px; margin:4px 0 8px; }
#updateBtn { width:calc(100% - 28px) !important; margin:6px 14px 0; }
/* 하단 고정 바 */
body .bbar { display:none !important; }
body.has-bbar:not(.tab-other) .bbar { display:flex !important; gap:8px; z-index:40; border:0; border-radius:20px 20px 0 0; padding:10px 14px max(12px,env(safe-area-inset-bottom)); background:linear-gradient(180deg,#fff,#f6f6f4); box-shadow:0 -10px 28px #00000024; }
.bbar .sum b { font-size:20px; color:#111; white-space:nowrap; }
.bbar button { font-size:13px !important; padding:11px 13px !important; border-radius:9px !important; white-space:nowrap; min-height:44px; }
.bbar .st-send { background:linear-gradient(180deg,#fff,#eeeeeb) !important; color:#141414 !important; border:1px solid #d9d9d5; box-shadow:0 3px 0 #c4c4c0,0 5px 9px #0000001f !important; }
.bbar button:active, #planBar button:active { transform:translateY(3px); box-shadow:none !important; }
.bflash { bottom:104px !important; }
#undoToast { bottom:104px !important; }
.terms strong { font-size:13px !important; letter-spacing:-.3px; white-space:nowrap; }
.terms strong small { display:block; font-size:10px !important; }
.terms button { padding-left:2px !important; padding-right:2px !important; min-width:0; }
.it-name { word-break:keep-all; white-space:normal !important; }
.terms .sdw, .terms .sdw * { font-size:9px !important; white-space:nowrap; letter-spacing:-.3px; }
.st-ribbon { font-size:11px; text-align:center; padding:6px; background:#fff3c4; color:#6b5300; }
@media (max-width:370px){ .bbar .sum b{font-size:17px} .bbar button{padding:10px 9px !important;font-size:12px !important} }
`;
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

function $(id){ return document.getElementById(id); }
var head = document.querySelector('.qd-head'), tabs = document.querySelector('.main-tabbar');
head.appendChild(tabs);
var launch = $('consoleLaunch'); head.querySelector('.in').appendChild(launch); launch.textContent = '⌘ 명령';
var rib = document.createElement('div'); rib.className = 'st-ribbon'; rib.textContent = '미리보기 화면 · 베타에는 아직 적용 전';
$('app').insertBefore(rib, $('app').firstChild);
/* 일괄 작업 버튼은 목록 바로 위에 있어야 보인다 */
$('cartArea').parentNode.insertBefore($('bulkBar'), $('cartArea'));

var add = document.querySelector('#masterCheckBar [onclick*="openSearchModal"]');
if (add) { add.textContent = '＋ 추가'; add.className = 'qd-btn st-add'; }

var bar = $('bBar'), quoteBtn = bar.querySelector('button'); quoteBtn.textContent = '견적서';
var send = document.createElement('button'); send.type = 'button'; send.className = 'st-send'; send.textContent = '고객 화면에 보내기';
send.onclick = function(){ benFlash('태블릿 연결은 직원 앱 정리 후에 넣습니다'); };
bar.insertBefore(send, quoteBtn);

window.renderPlanBar = function(){
  var el = $('planBar'); if (!el) return; syncActivePlan();
  var h = '<div class="pl">' + plans.map(function(p,i){ return '<button type="button" class="'+(i===activePlan?'on':'')+'" onclick="switchPlan('+i+')">'+esc(p.name)+'</button>'; }).join('');
  if (plans.length < 5) h += '<button type="button" aria-label="견적안 복제" onclick="clonePlan()">＋</button>';
  h += '<span class="sp"></span>';
  if (plans.length > 1) h += '<button type="button" class="txt" onclick="deletePlan()">이 안 삭제</button><button type="button" class="txt" onclick="footCompare()">차이 비교 ›</button>';
  el.innerHTML = h + '</div>'; el.style.display = 'block';
};

var chk0 = updateMasterChk;
window.updateMasterChk = function(){
  chk0.apply(this, arguments);
  var t = $('masterChkTitle'), sel = Object.keys(cartSel).filter(function(k){ return cart[k]; }).length;
  var mix = t.querySelector('small');
  t.innerHTML = '제품 목록<span class="n">' + cart.length + '</span>' + (selectMode ? '<small>' + sel + '개 선택</small>' : (mix ? '<small>' + mix.textContent + '</small>' : ''));
};

var cart0 = renderCart;
window.renderCart = function(){
  cart0.apply(this, arguments);
  var list = document.querySelector('#cartArea .cart-list');
  if (list && cart.length && !list.querySelector('.st-head')) list.insertAdjacentHTML('afterbegin', '<div class="st-head"><span>제품 / 관리 / 약정</span><span>월 렌탈료</span></div>');
};

window.renderStudioHero = function(){
  var el = $('studioHero'); if (!el) return;
  var tl = cart.length ? calcTotals().timeline : [];
  if (!tl.length) { el.style.display = 'none'; return; }
  el.innerHTML = '<div class="studio-hero"><small>첫 달 월 렌탈료</small><div class="big">' + won(tl[0].total) + '<em> /월</em></div>'
    + tl.map(function(s){ return '<div class="l"><span>' + tlLabel(s) + '</span><b>' + won(s.total) + '/월</b></div>'; }).join('') + '</div>';
  el.style.display = 'block';
};

var ROWS = [
  ['disc','동시구매 · 결합 할인','결합 · 동시구매 · 페스타 · 재렌탈 · 일시불'],
  ['card','제휴카드','월 실적 충족 조건부 혜택'],
  ['sun','선납 할인','선납 · 분산 선납 설정'],
  ['per','특정 기간 할인','퍼센트 · 금액 할인 · 금액으로 청구'],
  ['kor','라이프솔루션 (코라솔)','코웨이 라이프솔루션 연동'],
  ['jiro','납부 방법','자동납부']
];
window.renderStudioBen = function(){
  var el = $('studioBen'); if (!el) return;
  if (!cart.length) { el.style.display = 'none'; return; }
  el.innerHTML = '<div class="studio-ben"><h2>혜택 설계</h2><div class="box">' + ROWS.map(function(r){
    var on = benStatus(r[0]).c === 'ok';
    var right = r[0] === 'disc' ? '<span class="sw' + (on ? ' on' : '') + '"></span>' : '<span class="go">' + (on ? '변경' : '선택') + ' ›</span>';
    return '<button type="button" onclick="openStudioBen(\'' + r[0] + '\')"><span class="t"><b>' + r[1] + '</b><small class="' + (on ? 'ok' : '') + '">' + esc(on ? benSummaryLine(r[0]) : r[2]) + '</small></span>' + right + '</button>';
  }).join('') + '</div></div>';
  el.style.display = 'block';
};

var total0 = updateTotalBar;
window.updateTotalBar = function(){
  var tb = $('totalBar'), wasOpen = !!(tb.querySelector('details') || {}).open;
  total0.apply(this, arguments);
  if (!cart.length) return;
  var S = betaSummary(calcTotals()), d = tb.querySelector('details');
  if (d) d.querySelector('summary').remove();
  tb.innerHTML = '<div class="tiles"><div class="tile"><small>약정 전체 금액</small><b>' + won(S.total) + '</b></div><div class="tile"><small>초기 납부액</small><b>' + won(S.init) + '</b></div></div>'
    + '<div class="more"><details' + (wasOpen ? ' open' : '') + '><summary>합산 상세 보기</summary><div class="box">' + (d ? d.innerHTML : '') + '</div></details>품목별 약정기간 합계 · 약정 종료 후 비용과 예상 카드 혜택은 미포함</div>';
  $('bbSub').textContent = plans[activePlan].name + ' · 첫 달';
};

/* 탭 이름의 그림문자 제거 (목업과 동일) */
tabs.querySelectorAll('button').forEach(function(b){ b.textContent = b.textContent.replace(/^[^가-힣]+/, ''); });

/* 조건 화면의 항목 이름을 혜택 설계 카드와 맞춤 */
ROWS.forEach(function(r){ BEN_DEF[r[0]].t = r[1]; });

/* 혜택 설계에서 들어오면: 적용 가능한 제품을 미리 체크하고, 적용하면 바로 견적으로 돌아옴 */
var fromCard = false;
window.openStudioBen = function(kind){
  fromCard = true;
  openBenefitsFromBar();
  if (benS.open !== kind) benOpen(kind);
};
var pre0 = benPre;
window.benPre = function(kind){
  pre0.apply(this, arguments);
  var picked = Object.keys(benS.pick || {}).some(function(i){ return benS.pick[i] && cart[i]; });
  if (fromCard && !picked && !benRel(kind)) cart.forEach(function(it, i){ if (!benElig(kind, it)) benS[kind].sel[i] = true; });
};
var close0 = closeBenefits;
window.closeBenefits = function(){ fromCard = false; close0.apply(this, arguments); renderStudioBen(); };
var apply0 = benApply;
window.benApply = function(kind){
  var had = Object.keys(benS[kind].sel).length && !(kind === 'per' && benPerErr()) && !(kind === 'sun' && benSunErr());
  apply0.apply(this, arguments);
  if (fromCard && had) closeBenefits();
};
var card0 = benCard;
window.benCard = function(){ card0.apply(this, arguments); if (fromCard) closeBenefits(); };

/* 삭제·복사 뒤에도 요약이 따라오도록 첫 화면을 다시 그림 */
renderPlanBar(); renderCart();
})();
