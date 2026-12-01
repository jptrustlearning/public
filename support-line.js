/* =====================================================================
   JPT · ปุ่มติดต่อทีมงาน (Customer Support) → LINE OA @jptrust · A233 (16 ต.ค. 2026)
   ใส่ในหน้า 1 บรรทัดก่อน </body>:
     <script defer src="/support-line.js?v=1"></script>
   ตัวเลือก: data-bottom="78"  ยกปุ่มขึ้น (px) เมื่อหน้ามีปุ่มลอยอื่นอยู่มุมขวาล่าง
   ไม่มีอิโมจิ · ไอคอน SVG หูฟัง + กล่องข้อความ (ตามภาพที่จูนส่ง) สีแบรนด์เลือดหมู/ทอง
   ไม่มี animation วน (หน้าแรกเคยกิน CPU — A132) · z-index 110 = ใต้แถบเมนูบน (120) และ modal (200)
   A362.11 (จูน 1 ธ.ค. 2026 23:44 "Logo customer support ต้องดูมีระดับ"): ปุ่มเป็นเหรียญเลือดหมู ขอบทองสองชั้น + ไอคอนเส้นทองบาง
   (หูฟัง + กล่องข้อความทองมีจุด 3 จุด · แนวคิดไอคอนเดิม) · ของเดิม support-line-backup-v1.js
   ===================================================================== */
(function(){
  if (document.getElementById('jptSupport')) return;
  var me = document.currentScript;
  var lift = me && me.getAttribute('data-bottom');
  var LINE_URL = 'https://line.me/R/ti/p/@jptrust';

  var css = ''
  + '#jptSupport{position:fixed;right:16px;bottom:calc(' + (lift ? (parseInt(lift,10)||16) : 18) + 'px + env(safe-area-inset-bottom,0px));z-index:110;'
  +   'display:block;width:58px;height:58px;text-decoration:none;-webkit-tap-highlight-color:transparent;'
  +   'animation:jptSupIn .45s ease-out .6s both}'
  + '#jptSupport .js-btn{width:58px;height:58px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;'
  +   'background:linear-gradient(180deg,rgba(255,255,255,.11) 0%,rgba(255,255,255,0) 46%),radial-gradient(circle at 32% 24%,#64222f 0%,#3a1520 48%,#1c090e 100%);'
  +   'border:1px solid rgba(232,199,102,.85);'
  +   'box-shadow:inset 0 0 0 3px rgba(26,10,14,.85),inset 0 0 0 4px rgba(232,199,102,.38),0 16px 34px -12px rgba(10,3,6,.75),0 3px 8px rgba(10,3,6,.22);'
  +   'transition:transform .18s ease,box-shadow .18s ease}'
  + '#jptSupport .js-btn svg{width:35px;height:35px;display:block}'
  + '#jptSupport .js-tip{position:absolute;right:calc(100% + 10px);top:50%;background:#2d1018;color:#F4E4BA;border:1px solid rgba(212,175,55,.35);border-radius:14px;'
  +   'padding:8px 13px 8px;font-family:Anuphan,"Noto Sans Thai",system-ui,sans-serif;line-height:1.25;white-space:nowrap;'
  +   'box-shadow:0 10px 24px -10px rgba(26,10,14,.6);opacity:0;transform:translate(8px,-50%);pointer-events:none;transition:opacity .18s ease,transform .18s ease}'
  + '#jptSupport .js-tip b{display:block;font-size:13.5px;font-weight:600;color:#FAF6ED}'
  + '#jptSupport .js-tip span{display:block;font-size:11.5px;font-weight:400;color:#D4AF37;letter-spacing:.2px}'
  + '@media(hover:hover){#jptSupport:hover .js-btn{transform:translateY(-2px);box-shadow:inset 0 0 0 3px rgba(26,10,14,.85),inset 0 0 0 4px rgba(232,199,102,.5),0 20px 40px -12px rgba(10,3,6,.8),0 3px 8px rgba(10,3,6,.24)}'
  +   '#jptSupport:hover .js-tip{opacity:1;transform:translate(0,-50%)}}'
  + '#jptSupport:focus-visible{outline:none}'
  + '#jptSupport:focus-visible .js-btn{outline:2px solid #D4AF37;outline-offset:3px}'
  + '#jptSupport:focus-visible .js-tip{opacity:1;transform:translate(0,-50%)}'
  + '@media(max-width:480px){#jptSupport{right:14px;width:54px;height:54px}#jptSupport .js-btn{width:54px;height:54px}#jptSupport .js-btn svg{width:33px;height:33px}}'
  + '@keyframes jptSupIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'
  + '@media(prefers-reduced-motion:reduce){#jptSupport{animation:none}}'
  + '@media print{#jptSupport{display:none!important}}';

  var ICON = '<svg viewBox="0 3.5 48 48" aria-hidden="true" focusable="false">'
  + '<defs><linearGradient id="jptSupG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E3AE"/><stop offset=".5" stop-color="#E2BF63"/><stop offset="1" stop-color="#B8892A"/></linearGradient></defs>'
  + '<path d="M10.5 26.5A13.5 13.5 0 0 1 37.5 26.5" fill="none" stroke="url(#jptSupG)" stroke-width="2.1" stroke-linecap="round"/>'
  + '<rect x="7.6" y="25.2" width="6.4" height="11" rx="3" fill="rgba(232,199,102,.12)" stroke="url(#jptSupG)" stroke-width="2.1"/>'
  + '<rect x="34" y="25.2" width="6.4" height="11" rx="3" fill="rgba(232,199,102,.12)" stroke="url(#jptSupG)" stroke-width="2.1"/>'
  + '<path d="M37.2 36.2v1.3a4.6 4.6 0 0 1-4.6 4.6h-3.4" fill="none" stroke="url(#jptSupG)" stroke-width="1.7" stroke-linecap="round"/>'
  + '<rect x="17.3" y="24.6" width="13.4" height="10.2" rx="5.1" fill="url(#jptSupG)"/>'
  + '<path d="M20.2 33.6l-1.5 3.6 4.3-2.3z" fill="url(#jptSupG)"/>'
  + '<circle cx="20.9" cy="29.7" r="1.05" fill="#3a1520"/><circle cx="24" cy="29.7" r="1.05" fill="#3a1520"/><circle cx="27.1" cy="29.7" r="1.05" fill="#3a1520"/>'
  + '</svg>';

  function mount(){
    if (document.getElementById('jptSupport')) return;
    var st = document.createElement('style');
    st.id = 'jpt-support-css';
    st.textContent = css;
    document.head.appendChild(st);

    var a = document.createElement('a');
    a.id = 'jptSupport';
    a.href = LINE_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'ติดต่อทีมงาน ทาง LINE @jptrust');
    a.setAttribute('data-track', 'support-line');
    a.innerHTML = '<span class="js-btn">' + ICON + '</span>'
      + '<span class="js-tip" aria-hidden="true"><b>ติดต่อทีมงาน</b><span>LINE @jptrust</span></span>';
    document.body.appendChild(a);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
