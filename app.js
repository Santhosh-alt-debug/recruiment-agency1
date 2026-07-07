var state={current:'home',history:['home'],prevPage:'home',userName:'',userRole:'',dashSub:'overview'};
var PAGE_BUILDERS={
  home:pageHome,about:pageAbout,services:pageServices,jobs:pageJobs,
  pricing:pagePricing,blog:pageBlog,contact:pageContact,
  login:pageLogin,signup:pageSignup,
  'candidate-dashboard':function(){return pageCandidateDashboard(state.dashSub);},
  'employer-dashboard':function(){return pageEmployerDashboard(state.dashSub);},
  '404':page404,
};
var DASH=['candidate-dashboard','employer-dashboard'];
var app=document.getElementById('app');

function unlockScroll(){document.body.style.overflow='';document.documentElement.style.overflow='';}

function initMobDrawer(active){
  var drawer=document.getElementById('mobDrawer'),overlay=document.getElementById('mobOverlay'),toggle=document.getElementById('mobToggle');
  if(!drawer||!toggle)return;
  drawer.innerHTML=drawerHTML(active);
  function close(){drawer.classList.remove('open');overlay&&overlay.classList.remove('open');toggle.classList.remove('open');}
  toggle.onclick=function(){var o=drawer.classList.contains('open');if(o)close();else{drawer.classList.add('open');overlay&&overlay.classList.add('open');toggle.classList.add('open');}};
  overlay&&(overlay.onclick=close);
  drawer.querySelectorAll('a[data-route]').forEach(function(el){el.onclick=function(e){e.preventDefault();close();setTimeout(function(){navigate(el.dataset.route);},60);};});
}

function showLoader(cb){
  var loader=document.getElementById('page-loader');
  if(loader)loader.classList.remove('hidden');
  setTimeout(function(){cb();setTimeout(function(){if(loader)loader.classList.add('hidden');},220);},600);
}

function renderHeaderFooter(route){
  var isDash=DASH.indexOf(route)>=0;
  document.getElementById('headerSlot').innerHTML=isDash?'':headerHTML(route);
  document.getElementById('footerSlot').innerHTML=isDash?'':footerHTML();
  if(!isDash)initMobDrawer(route);
}

function render(route,opts){
  opts=opts||{};unlockScroll();
  var builder=PAGE_BUILDERS[route]||page404;
  var actual=PAGE_BUILDERS[route]?route:'404';
  state.current=actual;
  if(opts.name)state.userName=opts.name;
  if(opts.role)state.userRole=opts.role;
  renderHeaderFooter(actual);
  app.innerHTML='<div class="page">'+builder()+'</div>';
  window.scrollTo({top:0,behavior:'instant' in window?'instant':'auto'});
  bindRoutes();
  pageInit(actual);
  initReveal();
  initAcc();
  initFaq();
}

function navigate(route,opts,push){
  opts=opts||{};if(push===undefined)push=true;
  if(route!==state.current){state.prevPage=state.current;}
  if(route!=='404'&&PAGE_BUILDERS[route]){if(push&&route!==state.current)state.history.push(route);}
  if(DASH.indexOf(route)<0)state.dashSub='overview';
  showLoader(function(){render(route,opts);});
  if(location.hash!=='#'+route)history.pushState({route:route},'','#'+route);
}

function fullReload(){
  unlockScroll();
  var l=document.getElementById('page-loader');
  if(l)l.classList.remove('hidden');
  setTimeout(function(){state.history=['home'];render('home');setTimeout(function(){if(l)l.classList.add('hidden');},300);},900);
}

function showToast(msg){
  var t=document.getElementById('_toast');
  if(!t){t=document.createElement('div');t.id='_toast';t.className='toast';document.body.appendChild(t);}
  t.innerHTML='<span>✓</span><span>'+msg+'</span>';t.classList.add('show');
  clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('show');},2800);
}

function bindRoutes(){
  document.querySelectorAll('[data-logo-home]').forEach(function(el){el.onclick=function(e){e.preventDefault();fullReload();};});
  document.querySelectorAll('[data-route]').forEach(function(el){
    if(el.closest('#mobDrawer'))return;
    el.onclick=function(e){e.preventDefault();navigate(el.dataset.route);};
  });
  document.querySelectorAll('[data-fake]').forEach(function(el){el.onclick=function(e){e.preventDefault();navigate('404');};});
  document.querySelectorAll('[data-dash-sub]').forEach(function(el){
    el.onclick=function(e){
      e.preventDefault();
      state.dashSub=el.dataset.dashSub;
      var r=state.current;
      app.innerHTML='<div class="page">'+PAGE_BUILDERS[r]()+'</div>';
      bindRoutes();pageInit(r);initReveal();initAcc();initFaq();
      window.scrollTo({top:0,behavior:'smooth'});
    };
  });
}

function pageInit(route){
  if(route==='login')initLoginPage();
  if(route==='signup')initSignupPage();
  if(route==='404'){
    var gh=document.getElementById('goHomeBtn');if(gh)gh.onclick=function(){navigate('home');};
  }
  if(DASH.indexOf(route)>=0){
    var lb=document.getElementById('logoutBtn');
    if(lb)lb.onclick=function(){showToast('Logged out successfully');setTimeout(function(){navigate('home');},360);};
  }
  if(route==='contact'){
    sanitizeFields&&sanitizeFields();
    var form=document.getElementById('contactForm');
    if(form){form.onsubmit=function(e){
      e.preventDefault();
      var nf=document.getElementById('cName'),pf=document.getElementById('cPhone'),ef=document.getElementById('cEmail');
      var ok=true;
      [[nf,V.name],[pf,V.phone],[ef,V.email]].forEach(function(p){var v=p[1](p[0].value);p[0].closest('.field').classList.toggle('has-error',!v);ok=ok&&v;});
      if(!ok)return;
      showToast("Message sent — we'll be in touch soon!");form.reset();
    };}
  }
}

function initReveal(){
  var els=document.querySelectorAll('.reveal');
  if(!window.IntersectionObserver){els.forEach(function(e){e.classList.add('in');});return;}
  var obs=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');obs.unobserve(en.target);}});},{threshold:0.06});
  els.forEach(function(el){obs.observe(el);});
}

function initAcc(){
  document.querySelectorAll('.acc').forEach(function(item){
    var q=item.querySelector('.acc-q');if(!q)return;
    q.onclick=function(){
      var was=item.classList.contains('open');
      document.querySelectorAll('.acc').forEach(function(i){i.classList.remove('open');var b=i.querySelector('.acc-body');if(b)b.style.maxHeight=null;});
      if(!was){item.classList.add('open');var b=item.querySelector('.acc-body');if(b)b.style.maxHeight=b.scrollHeight+40+'px';}
    };
  });
}

function initFaq(){
  document.querySelectorAll('.faq-item').forEach(function(item){
    item.onclick=function(){
      var was=item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');var a=i.querySelector('.faq-a');if(a)a.style.maxHeight=null;});
      if(!was){item.classList.add('open');var a=item.querySelector('.faq-a');if(a)a.style.maxHeight=a.scrollHeight+40+'px';}
    };
  });
}

window.addEventListener('popstate',function(){
  var route=(location.hash||'#home').slice(1);unlockScroll();
  render(PAGE_BUILDERS[route]?route:'404');
});

window.addEventListener('DOMContentLoaded',function(){
  unlockScroll();
  var initial=(location.hash||'#home').slice(1);
  var route=PAGE_BUILDERS[initial]?initial:'home';
  state.history=[route];
  var loader=document.getElementById('page-loader');
  setTimeout(function(){render(route);setTimeout(function(){if(loader)loader.classList.add('hidden');},350);},900);
});
