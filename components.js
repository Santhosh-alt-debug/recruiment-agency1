/* ===== ICONS ===== */
const IC={
  users:`<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.7"/><path d="M2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M16 8.2a3 3 0 110 5.9M19 20c0-2.5-1.6-4.4-3.8-5.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  brief:`<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="8" width="20" height="13" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M16 8V6a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" stroke="currentColor" stroke-width="1.7"/></svg>`,
  grid:`<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/></svg>`,
  star:`<svg viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  chart:`<svg viewBox="0 0 24 24" fill="none"><path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  cog:`<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.7"/><path d="M19.4 13.5a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V20a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.9-2.9l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H4a2 2 0 110-4h.1a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.9.3h.1a1.7 1.7 0 001-1.5V4a2 2 0 114 0v.1a1.7 1.7 0 001 1.5h.1a1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.9 2.9l-.1.1a1.7 1.7 0 00-.3 1.9v.1a1.7 1.7 0 001.5 1H20a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" stroke="currentColor" stroke-width="1.5"/></svg>`,
  logout:`<svg viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  list:`<svg viewBox="0 0 24 24" fill="none"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  check:`<svg viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pin:`<svg viewBox="0 0 24 24" fill="none"><path d="M12 22s7-7.4 7-12.5A7 7 0 005 9.5C5 14.6 12 22 12 22z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9.5" r="2.4" stroke="currentColor" stroke-width="1.7"/></svg>`,
  file:`<svg viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="currentColor" stroke-width="1.7"/><path d="M14 2v6h6" stroke="currentColor" stroke-width="1.7"/></svg>`,
  fb:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>`,
  tw:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  li:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>`,
  ig:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>`,
};
function ic(n,size){size=size||18;return `<span style="display:inline-flex;width:${size}px;height:${size}px;">${IC[n]||''}</span>`;}

/* ===== SHIELD LOGO ===== */
const SHIELD=`<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 1.5L2.5 6.8v8.8C2.5 23.6 8.5 30 16 31.5c7.5-1.5 13.5-7.9 13.5-15.9V6.8L16 1.5z" fill="#3A4048" stroke="#3A4048" stroke-width="1.5" stroke-linejoin="round"/><path d="M10.5 16.5l3.4 3.4 7.6-7.7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SHIELD_W=`<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 1.5L2.5 6.8v8.8C2.5 23.6 8.5 30 16 31.5c7.5-1.5 13.5-7.9 13.5-15.9V6.8L16 1.5z" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.5)" stroke-width="1.5" stroke-linejoin="round"/><path d="M10.5 16.5l3.4 3.4 7.6-7.7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ===== NAV ===== */
const NAV=[
  {l:'Home',r:'home'},{l:'About Us',r:'about'},{l:'Services',r:'services'},
  {l:'Jobs',r:'jobs'},{l:'Pricing',r:'pricing'},{l:'Blog',r:'blog'},{l:'Contact',r:'contact'},
];

function headerHTML(active){
  const links=NAV.map(n=>`<a href="#${n.r}" data-route="${n.r}" class="desktop-nav-link${active===n.r?' active':''}">${n.l}</a>`).join('');
  return `<header class="site-header"><div class="header-inner">
    <button class="logo" data-logo-home><span class="logo-shield">${SHIELD}</span>Stackly<span class="dot">.</span></button>
    <nav class="desktop-nav">${links}</nav>
    <div class="header-acts">
      <a class="btn btn-outline btn-sm btn-pill dsk" href="#login" data-route="login">Log In</a>
      <a class="btn btn-dark btn-sm btn-pill dsk" href="#signup" data-route="signup">Get Started</a>
      <button class="mob-toggle" id="mobToggle"><span></span><span></span><span></span></button>
    </div>
  </div></header>`;
}

function drawerHTML(active){
  const links=NAV.map(n=>`<a href="#${n.r}" data-route="${n.r}" class="mob-link${active===n.r?' active':''}">${n.l}</a>`).join('');
  return `<div class="mob-inner">${links}<div class="mob-auth"><a class="btn btn-outline" href="#login" data-route="login" style="flex:1;justify-content:center;">Log In</a><a class="btn btn-dark" href="#signup" data-route="signup" style="flex:1;justify-content:center;">Get Started</a></div></div>`;
}

function footerHTML(){
  return `<footer class="site-footer"><div class="container">
    <div class="footer-top">
      <div>
        <div class="footer-logo-wrap"><span style="width:24px;height:24px;display:block;">${SHIELD_W}</span><span class="f-name">Stackly<span style="opacity:0.4;">.</span></span></div>
        <p class="footer-desc">We connect exceptional talent with India's leading companies — your career, our mission.</p>
        <p class="footer-addr">${ic('pin',13)} Chinna Thirupathi, Salem,<br>Tamil Nadu, India</p>
        <div class="footer-social">
          <button class="f-soc" data-route="404">${IC.fb}</button>
          <button class="f-soc" data-route="404">${IC.tw}</button>
          <button class="f-soc" data-route="404">${IC.li}</button>
          <button class="f-soc" data-route="404">${IC.ig}</button>
        </div>
      </div>
      <div class="footer-col"><h4>Company</h4><ul>
        <li><a data-route="about">About us</a></li>
        <li><button data-route="404">Careers</button></li>
        <li><a data-route="blog">Blog</a></li>
        <li><a data-route="contact">Contact</a></li>
      </ul></div>
      <div class="footer-col"><h4>Services</h4><ul>
        <li><a data-route="services">Executive search</a></li>
        <li><a data-route="services">Mass hiring</a></li>
        <li><a data-route="services">HR consulting</a></li>
        <li><a data-route="jobs">Browse jobs</a></li>
        <li><a data-route="pricing">Pricing</a></li>
      </ul></div>
      <div class="footer-col"><h4>Resources</h4><ul>
        <li><button data-route="404">Resume tips</button></li>
        <li><button data-route="404">Interview guide</button></li>
        <li><button data-route="404">Salary reports</button></li>
        <li><button data-route="404">Support</button></li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Stackly Technologies Pvt. Ltd. All rights reserved.</span>
      <span class="footer-legal"><button data-route="404">Privacy Policy</button><button data-route="404">Terms</button></span>
    </div>
  </div></footer>`;
}
