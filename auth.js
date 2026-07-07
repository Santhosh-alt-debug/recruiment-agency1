function pageLogin(){
  return `<div class="auth-wrap">
    <div class="auth-vis">
      <img src="person-indian.webp" alt="" loading="eager">
      <div class="auth-vis-ov"></div>
      <div class="auth-vis-txt">
        <h2>Your next career move starts here.</h2>
        <p>Access thousands of roles at India's top companies — free for candidates.</p>
      </div>
    </div>
    <div class="auth-form-side">
      <div class="auth-box">
        <div class="auth-logo-txt" data-logo-home>Stackly<span style="opacity:0.4;">.</span></div>
        <h1>Welcome back</h1>
        <p class="auth-sub">Sign in to your account to continue.</p>
        <div class="role-toggle" id="loginRoleToggle">
          <button type="button" class="active" data-role="user">👤 Candidate</button>
          <button type="button" data-role="admin">🏢 Employer</button>
        </div>
        <form id="loginForm" novalidate>
          <div class="field"><label>Full name</label><div class="inp-wrap"><input type="text" id="loginName" maxlength="16" placeholder="Your full name"></div><div class="fhint">Letters only, max 16 characters.</div><div class="ferr">Letters only, max 16 chars.</div></div>
          <div class="field"><label>Phone number</label><div class="inp-wrap has-pfx"><span class="inp-pfx">+91</span><input type="tel" id="loginPhone" maxlength="10" placeholder="10-digit number"></div><div class="fhint">Exactly 10 digits.</div><div class="ferr">Enter a valid 10-digit number.</div></div>
          <div class="field"><label>Password</label><div class="inp-wrap"><input type="password" id="loginPassword" placeholder="Your password"></div><div class="ferr">Min 6 characters required.</div></div>
          <div class="field" style="margin-bottom:8px;"><label class="cb-row"><input type="checkbox" id="loginRemember"><span>Remember me on this device</span></label></div>
          <div class="form-row-sp"><span></span><button type="button" data-route="404" style="font-size:13px;font-weight:600;color:var(--dark);text-decoration:underline;border:none;background:none;cursor:pointer;">Forgot password?</button></div>
          <button type="submit" class="btn btn-dark btn-block">SIGN IN AS <span class="roleWord">CANDIDATE</span></button>
        </form>
        <div class="div-or">or</div>
        <button class="btn btn-outline btn-block" data-fake="g">Continue with Google</button>
        <div class="auth-switch">No account? <a href="#signup" data-route="signup" class="a-link">Sign up</a></div>
      </div>
    </div>
  </div>`;
}

function pageSignup(){
  return `<div class="auth-wrap">
    <div class="auth-vis">
      <img src="person-arms.webp" alt="" loading="eager">
      <div class="auth-vis-ov"></div>
      <div class="auth-vis-txt">
        <h2>Join 2,400+ professionals placed by Stackly.</h2>
        <p>Create your profile and let top companies find you — completely free for candidates.</p>
      </div>
    </div>
    <div class="auth-form-side">
      <div class="auth-box">
        <div class="auth-logo-txt" data-logo-home>Stackly<span style="opacity:0.4;">.</span></div>
        <h1>Create account</h1>
        <p class="auth-sub">Choose your account type to get started.</p>
        <div class="role-toggle" id="signupRoleToggle">
          <button type="button" class="active" data-role="user">👤 Candidate</button>
          <button type="button" data-role="admin">🏢 Employer</button>
        </div>
        <form id="signupForm" novalidate>
          <div class="field"><label>Full name</label><div class="inp-wrap"><input type="text" id="signupName" maxlength="16" placeholder="Your full name"></div><div class="fhint">Letters only, max 16 characters.</div><div class="ferr">Letters only, max 16 chars.</div></div>
          <div class="field"><label>Phone number</label><div class="inp-wrap has-pfx"><span class="inp-pfx">+91</span><input type="tel" id="signupPhone" maxlength="10" placeholder="10-digit number"></div><div class="fhint">Exactly 10 digits.</div><div class="ferr">Enter a valid 10-digit number.</div></div>
          <div class="field"><label>Email address</label><div class="inp-wrap"><input type="email" id="signupEmail" placeholder="you@email.com"></div><div class="ferr">Enter a valid email.</div></div>
          <div class="field"><label>Password</label><div class="inp-wrap"><input type="password" id="signupPassword" placeholder="Min. 6 characters"></div><div class="ferr">Min 6 characters required.</div></div>
          <div class="field" style="margin-bottom:18px;"><label class="cb-row"><input type="checkbox" id="signupTerms"><span>I agree to the <button type="button" data-route="404" style="background:none;border:none;cursor:pointer;font-weight:700;text-decoration:underline;font-family:inherit;font-size:inherit;">Terms</button> &amp; <button type="button" data-route="404" style="background:none;border:none;cursor:pointer;font-weight:700;text-decoration:underline;font-family:inherit;font-size:inherit;">Privacy Policy</button></span></label></div>
          <button type="submit" class="btn btn-dark btn-block">CREATE <span class="roleWord">CANDIDATE</span> ACCOUNT</button>
        </form>
        <div class="auth-switch">Already have an account? <a href="#login" data-route="login" class="a-link">Sign in</a></div>
      </div>
    </div>
  </div>`;
}

const V={
  name(v){return /^[A-Za-z ]{1,16}$/.test(v.trim())&&v.trim().length>0;},
  phone(v){return /^[0-9]{10}$/.test(v.trim());},
  email(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());},
  pw(v){return v.length>=6;}
};
function sanitizeFields(){
  document.querySelectorAll('input[id*="Name"],input[id*="cName"]').forEach(i=>{i.addEventListener('input',()=>{i.value=i.value.replace(/[^A-Za-z ]/g,'').slice(0,16);});});
  document.querySelectorAll('input[id*="Phone"],input[id*="cPhone"]').forEach(i=>{i.addEventListener('input',()=>{i.value=i.value.replace(/[^0-9]/g,'').slice(0,10);});});
}
function setErr(el,has){if(el)el.classList.toggle('has-error',has);}
function roleToggle(tid,fid){
  var t=document.getElementById(tid);if(!t)return()=>'user';
  var role='user';
  t.querySelectorAll('button').forEach(b=>{b.onclick=()=>{t.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');role=b.dataset.role;var w=document.querySelector('#'+fid+' .roleWord');if(w)w.textContent=role==='admin'?'EMPLOYER':'CANDIDATE';};});
  return()=>role;
}
function popup(emoji,title,msg){
  var ex=document.getElementById('popEl');if(ex)ex.remove();
  var ov=document.createElement('div');ov.id='popEl';
  Object.assign(ov.style,{position:'fixed',top:'0',left:'0',right:'0',bottom:'0',zIndex:'99999',background:'rgba(0,0,0,0.42)',display:'flex',alignItems:'center',justifyContent:'center',padding:'20px'});
  var bx=document.createElement('div');Object.assign(bx.style,{background:'#fff',borderRadius:'10px',padding:'38px 30px',maxWidth:'380px',width:'100%',textAlign:'center',boxShadow:'0 24px 60px rgba(0,0,0,0.15)',border:'1px solid #e2e2e2'});
  bx.innerHTML=`<div style="font-size:44px;margin-bottom:12px;">${emoji}</div><h3 style="font-size:18px;font-weight:800;margin-bottom:9px;font-family:Sora,sans-serif;">${title}</h3><p style="font-size:13.5px;color:#555;line-height:1.7;margin-bottom:22px;">${msg}</p><button onclick="document.getElementById('popEl').remove()" style="padding:11px 30px;background:#3A4048;color:#fff;border:none;border-radius:6px;font-weight:700;font-size:12px;cursor:pointer;font-family:Sora,sans-serif;letter-spacing:0.05em;text-transform:uppercase;">Got it</button>`;
  ov.appendChild(bx);document.body.appendChild(ov);
  ov.onclick=(e)=>{if(e.target===ov)ov.remove();};
}
function initLoginPage(){
  sanitizeFields();
  var getRole=roleToggle('loginRoleToggle','loginForm');
  var form=document.getElementById('loginForm');if(!form)return;
  form.onsubmit=function(e){
    e.preventDefault();
    var nf=document.getElementById('loginName'),pf=document.getElementById('loginPhone'),pwf=document.getElementById('loginPassword'),rem=document.getElementById('loginRemember');
    var ok=true;
    [['loginName',V.name],['loginPhone',V.phone],['loginPassword',V.pw]].forEach(([id,fn])=>{var el=document.getElementById(id),fld=el&&el.closest('.field');var v=fn(el.value);setErr(fld,!v);ok=ok&&v;});
    if(!ok)return;
    if(!rem||!rem.checked){popup('🔒','Remember Me Required','Please tick "Remember me" to keep your session secure.');return;}
    var role=getRole();
    showToast('Welcome back, '+nf.value.trim()+'!');
    setTimeout(()=>navigate(role==='admin'?'employer-dashboard':'candidate-dashboard',{name:nf.value.trim(),role}),380);
  };
}
function initSignupPage(){
  sanitizeFields();
  var getRole=roleToggle('signupRoleToggle','signupForm');
  var form=document.getElementById('signupForm');if(!form)return;
  form.onsubmit=function(e){
    e.preventDefault();
    var ok=true;
    [['signupName',V.name],['signupPhone',V.phone],['signupEmail',V.email],['signupPassword',V.pw]].forEach(([id,fn])=>{var el=document.getElementById(id),fld=el&&el.closest('.field');var v=fn(el.value);setErr(fld,!v);ok=ok&&v;});
    if(!ok)return;
    var tc=document.getElementById('signupTerms');
    if(!tc||!tc.checked){popup('📋','Agreement Required','Please agree to our Terms & Privacy Policy before creating your account.');return;}
    showToast('Account created! Please sign in to continue.');
    setTimeout(()=>navigate('login'),380);
  };
}
