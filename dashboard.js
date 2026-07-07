/* ===== CANDIDATE DASHBOARD ===== */
function pageCandidateDashboard(sub){
  sub=sub||'overview';
  var name=state.userName||'Candidate';
  var ini=name.split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase();
  return `<div class="dash-shell">
    <aside class="dash-sidebar">
      <div class="d-logo" data-logo-home><span class="logo-shield">${SHIELD}</span>Stackly<span class="dot">.</span></div>
      <div class="d-user"><div class="d-av">${ini}</div><div><div class="d-nm">${name}</div><div class="d-rl">Candidate</div></div></div>
      <nav class="d-nav">
        <a data-dash-sub="overview" class="${sub==='overview'?'act':''}">${ic('grid',16)} Overview</a>
        <a data-dash-sub="applications" class="${sub==='applications'?'act':''}">${ic('brief',16)} Applications</a>
        <a data-dash-sub="saved" class="${sub==='saved'?'act':''}">${ic('star',16)} Saved Jobs</a>
        <a data-dash-sub="profile" class="${sub==='profile'?'act':''}">${ic('users',16)} My Profile</a>
        <a data-dash-sub="reports" class="${sub==='reports'?'act':''}">${ic('chart',16)} Reports</a>
        <a data-dash-sub="settings" class="${sub==='settings'?'act':''}">${ic('cog',16)} Settings</a>
        <button class="d-logout" id="logoutBtn">${ic('logout',16)} Log out</button>
      </nav>
    </aside>
    <main class="dash-main">${candSub(sub,name)}</main>
  </div>`;
}

function candSub(sub,name){
  if(sub==='applications') return candApps();
  if(sub==='saved')        return candSaved();
  if(sub==='profile')      return candProfile(name);
  if(sub==='reports')      return candReports();
  if(sub==='settings')     return candSettings(name);
  return candOverview(name);
}

function candOverview(name){
  return `<div class="dash-head">
    <div><h1>Welcome back, ${name.split(' ')[0]}!</h1><p class="dh-sub">Here is your job search summary for today.</p></div>
    <button class="btn btn-dark btn-sm" data-route="jobs">Browse Jobs</button>
  </div>
  <div class="d-cards">
    ${dc('📋','Applications sent','8','+2')}${dc('👁','Profile views','23','+5')}${dc('⭐','Saved jobs','6','')}${dc('📞','Interview calls','2','New')}
  </div>
  <div class="d-panels">
    <div class="d-panel">
      <h3>Recent Activity</h3>
      ${ar('ok','Application reviewed — Senior Dev @ Northgate','1h ago')}
      ${ar('new','New job match: Product Manager @ Velocira','3h ago')}
      ${ar('warn','Interview scheduled — Finance Manager @ Halobank','Yesterday')}
      ${ar('ok','Profile viewed by HR @ Orbix Systems','2 days ago')}
      ${ar('new','New job match: Operations Lead @ Salem','3 days ago')}
    </div>
    <div class="d-panel">
      <h3>Applications This Week</h3>
      <div class="mini-chart">${[40,60,80,55,90,70,85].map((h,i)=>`<div class="mc-bar" style="height:${h}%;animation-delay:${i*0.07}s;"></div>`).join('')}</div>
      <div class="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
    </div>
  </div>
  <div class="d-panel">
    <h3>Recent Applications</h3>
    <table class="d-table">
      <thead><tr><th>Role</th><th>Company</th><th>Applied</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>Senior Software Engineer</td><td>Northgate Technologies</td><td>Jun 30</td><td><span class="badge b-warn">Under Review</span></td></tr>
        <tr><td>Finance Manager</td><td>Halobank</td><td>Jun 28</td><td><span class="badge b-ok">Interview Scheduled</span></td></tr>
        <tr><td>Product Manager</td><td>Velocira</td><td>Jun 25</td><td><span class="badge b-ok">Shortlisted</span></td></tr>
        <tr><td>HR Business Partner</td><td>Orbix Systems</td><td>Jun 20</td><td><span class="badge b-bad">Rejected</span></td></tr>
      </tbody>
    </table>
  </div>`;
}

function candApps(){
  return `<div class="d-sub-head"><h2>My Applications</h2><p>Track every application you've submitted through Stackly.</p></div>
  <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap;">
    ${['All','Active','Shortlisted','Interview','Offered','Closed'].map((f,i)=>`<button class="btn btn-sm ${i===0?'btn-dark':'btn-outline'}">${f}</button>`).join('')}
  </div>
  <div class="post-list">
    ${prow('Senior Software Engineer','Northgate Technologies · Chennai · Full-time · Jun 30, 2026','Interview Scheduled','b-ok')}
    ${prow('Finance Manager','Halobank · Bangalore · Full-time · Jun 28, 2026','Under Review','b-warn')}
    ${prow('Product Manager','Velocira · Hyderabad · Full-time · Jun 25, 2026','Shortlisted','b-ok')}
    ${prow('HR Business Partner','Orbix Systems · Mumbai · Hybrid · Jun 20, 2026','Rejected','b-bad')}
    ${prow('Operations Lead','Stackly Tech · Salem · Full-time · Jun 15, 2026','Applied','b-warn')}
  </div>`;
}
function prow(t,meta,status,bc){return `<div class="post-row"><div><h4>${t}</h4><div class="pm">${meta}</div></div><div class="post-acts"><span class="badge ${bc}">${status}</span><button class="btn btn-outline btn-sm" data-fake="v">View</button></div></div>`;}

function candSaved(){
  return `<div class="d-sub-head"><h2>Saved Jobs</h2><p>Roles you have bookmarked to apply later.</p></div>
  <div class="jobs-grid">
    ${sjb('Digital Marketing Head','PrimeCore','Delhi · Full-time','₹16–22 LPA')}
    ${sjb('Data Scientist','Halobank','Bangalore · Remote','₹20–26 LPA')}
    ${sjb('Business Dev Manager','Velocira','Chennai · Full-time','₹14–20 LPA')}
    ${sjb('Product Designer','Orbix Systems','Mumbai · Hybrid','₹18–24 LPA')}
  </div>`;
}
function sjb(t,co,meta,sal){return `<div class="job-card"><h3>${t}</h3><p class="jdesc">${co} — ${meta}</p><div class="job-footer"><div class="job-salary">${sal}</div><div style="display:flex;gap:8px;"><button class="btn btn-sm btn-outline" data-fake="r">Remove</button><button class="btn btn-sm btn-dark" data-route="jobs">Apply</button></div></div></div>`;}

function candProfile(name){
  return `<div class="d-sub-head"><h2>My Profile</h2><p>Keep your profile updated to attract better opportunities.</p></div>
  <div class="d-profile-grid">
    <div class="d-prof-card">
      <div class="d-prof-av">${(name||'U')[0]}</div>
      <h4 style="font-size:16px;font-weight:700;margin-bottom:3px;">${name}</h4>
      <p style="font-size:13px;color:var(--light);margin-bottom:16px;">Candidate</p>
      <button class="btn btn-outline btn-sm btn-block" data-fake="ph">Update Photo</button>
      <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);">
        <div style="font-size:12px;color:var(--light);margin-bottom:6px;font-family:var(--ui);">PROFILE STRENGTH</div>
        <div style="height:6px;background:var(--cream);border-radius:3px;overflow:hidden;"><div style="height:100%;width:72%;background:var(--dark);border-radius:3px;"></div></div>
        <div style="font-size:12px;color:var(--mid);margin-top:5px;">72% — Add skills to improve</div>
      </div>
    </div>
    <div class="d-panel">
      <h3>Personal Details</h3>
      <div class="form-2col" style="margin-top:16px;">
        ${fi2('Full name',name,'text')}${fi2('Email','candidate@email.com','email')}
        ${fi2('Phone','9876543210','tel')}${fi2('Current role','Software Engineer','text')}
        ${fi2('Experience','5 years','text')}${fi2('Location','Chennai, TN','text')}
      </div>
      <button class="btn btn-dark btn-sm" style="margin-top:18px;" data-fake="save">Save Changes</button>
    </div>
  </div>`;
}
function fi2(l,v,t){return `<div class="field"><label>${l}</label><div class="inp-wrap"><input type="${t}" value="${v}"></div></div>`;}

function candReports(){
  return `<div class="d-sub-head"><h2>Reports</h2><p>Track your job search performance over time.</p></div>
  <div class="rep-cards" style="margin-bottom:20px;">
    ${rc('8','Total Applications')}${rc('3','Shortlisted')}${rc('2','Interviews')}
    ${rc('23','Profile Views')}${rc('67%','Response Rate')}${rc('18 days','Avg. to Response')}
  </div>
  <div class="d-panel">
    <h3>Weekly Application Activity</h3>
    <div class="mini-chart" style="height:120px;">${[30,60,45,80,55,90,70].map((h,i)=>`<div class="mc-bar" style="height:${h}%;animation-delay:${i*0.07}s;"></div>`).join('')}</div>
    <div class="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
  </div>`;
}
function rc(n,l){return `<div class="rep-card"><div class="rb">${n}</div><div class="rl">${l}</div></div>`;}

function candSettings(name){
  return `<div class="d-sub-head"><h2>Settings</h2><p>Manage your account preferences and notifications.</p></div>
  <div class="set-grid">
    <div class="set-card"><h4>Account Details</h4>
      <div class="field"><label>Full name</label><div class="inp-wrap"><input type="text" value="${name}" maxlength="16"></div></div>
      <div class="field"><label>Email</label><div class="inp-wrap"><input type="email" value="candidate@email.com"></div></div>
      <button class="btn btn-dark btn-sm" data-fake="s">Save</button>
    </div>
    <div class="set-card"><h4>Change Password</h4>
      <div class="field"><label>Current password</label><div class="inp-wrap"><input type="password" placeholder="••••••••"></div></div>
      <div class="field"><label>New password</label><div class="inp-wrap"><input type="password" placeholder="••••••••"></div></div>
      <button class="btn btn-dark btn-sm" data-fake="s">Update</button>
    </div>
    <div class="set-card"><h4>Notifications</h4>
      ${tog('New job matches',true)}${tog('Application updates',true)}${tog('Interview reminders',true)}${tog('Newsletter',false)}
    </div>
    <div class="set-card"><h4>Privacy</h4>
      ${tog('Show profile to employers',true)}${tog('Appear in search results',true)}${tog('Share data with partners',false)}
    </div>
  </div>`;
}
function tog(l,on){return `<div class="toggle-row"><span>${l}</span><div class="toggle-sw" style="background:${on?'var(--dark)':'var(--border)'};" onclick="this.style.background=this.style.background.includes('111')||this.style.background.includes('dark')?'var(--border)':'var(--dark)';this.querySelector('span').style.transform=this.style.background.includes('border')?'translateX(2px)':'translateX(20px)';"><span style="transform:translateX(${on?20:2}px);"></span></div></div>`;}

/* ===== EMPLOYER DASHBOARD ===== */
function pageEmployerDashboard(sub){
  sub=sub||'overview';
  var name=state.userName||'Employer';
  var ini=name.split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase();
  return `<div class="dash-shell">
    <aside class="dash-sidebar">
      <div class="d-logo" data-logo-home><span class="logo-shield">${SHIELD}</span>Stackly<span class="dot">.</span></div>
      <div class="d-user"><div class="d-av">${ini}</div><div><div class="d-nm">${name}</div><div class="d-rl">Employer</div></div></div>
      <nav class="d-nav">
        <a data-dash-sub="overview" class="${sub==='overview'?'act':''}">${ic('grid',16)} Overview</a>
        <a data-dash-sub="candidates" class="${sub==='candidates'?'act':''}">${ic('users',16)} Candidates</a>
        <a data-dash-sub="postings" class="${sub==='postings'?'act':''}">${ic('brief',16)} Job Postings</a>
        <a data-dash-sub="shortlist" class="${sub==='shortlist'?'act':''}">${ic('list',16)} My Shortlist</a>
        <a data-dash-sub="reports" class="${sub==='reports'?'act':''}">${ic('chart',16)} Reports</a>
        <a data-dash-sub="settings" class="${sub==='settings'?'act':''}">${ic('cog',16)} Settings</a>
        <button class="d-logout" id="logoutBtn">${ic('logout',16)} Log out</button>
      </nav>
    </aside>
    <main class="dash-main">${empSub(sub,name)}</main>
  </div>`;
}

function empSub(sub,name){
  if(sub==='candidates') return empCandidates();
  if(sub==='postings')   return empPostings();
  if(sub==='shortlist')  return empShortlist();
  if(sub==='reports')    return empReports();
  if(sub==='settings')   return empSettings(name);
  return empOverview(name);
}

function empOverview(name){
  return `<div class="dash-head">
    <div><h1>Employer Console — ${name.split(' ')[0]}</h1><p class="dh-sub">Your hiring pipeline at a glance.</p></div>
    <button class="btn btn-dark btn-sm" data-dash-sub="postings">+ Post a Job</button>
  </div>
  <div class="d-cards">
    ${dc('📋','Open Positions','6','Active')}${dc('👥','Total Applicants','128','+14')}${dc('⭐','Shortlisted','24','')}${dc('✅','Placements Made','8','+3')}
  </div>
  <div class="d-panels">
    <div class="d-panel">
      <h3>Applications This Week</h3>
      <div class="mini-chart">${[55,70,40,85,60,95,75].map((h,i)=>`<div class="mc-bar" style="height:${h}%;animation-delay:${i*0.07}s;"></div>`).join('')}</div>
      <div class="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
    </div>
    <div class="d-panel">
      <h3>Recent Activity</h3>
      ${ar('new','14 new applications — Senior Dev role','2h ago')}
      ${ar('ok','Priya K. shortlisted for Finance Manager','5h ago')}
      ${ar('warn','Interview scheduled — Rohit S.','Yesterday')}
      ${ar('ok','Placement confirmed — Arjun M. joined','2 days ago')}
    </div>
  </div>
  <div class="d-panel">
    <h3>Active Job Postings</h3>
    <table class="d-table">
      <thead><tr><th>Job Title</th><th>Applications</th><th>Shortlisted</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>Senior Software Engineer</td><td>42</td><td>8</td><td><span class="badge b-ok">Active</span></td></tr>
        <tr><td>Finance Manager</td><td>28</td><td>5</td><td><span class="badge b-ok">Active</span></td></tr>
        <tr><td>Product Manager</td><td>35</td><td>7</td><td><span class="badge b-warn">Paused</span></td></tr>
        <tr><td>HR Business Partner</td><td>23</td><td>4</td><td><span class="badge b-ok">Active</span></td></tr>
      </tbody>
    </table>
  </div>`;
}

function empCandidates(){
  var imgs=['person-dark.webp','person-indian.webp','person-beard.webp','person-arms.webp','person-lady.webp','person-dark.webp'];
  var names=['Arjun Mehta','Priya Krishnan','Rohit Sharma','Vikram Nair','Suneetha K','Karthik R'];
  var roles=['Senior Software Eng.','Finance Analyst','Product Manager','HR Business Partner','Operations Lead','Data Scientist'];
  var tags=[['Java','Spring','AWS'],['Finance','Excel','SAP'],['Agile','Analytics','B2C'],['HR','ER','Workday'],['Operations','ERP','Logistics'],['Python','ML','SQL']];
  return `<div class="d-sub-head"><h2>Candidate Pool</h2><p>Pre-screened candidates matched to your open roles.</p></div>
  <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap;">
    ${['All','Technology','Finance','HR','Operations'].map((f,i)=>`<button class="btn btn-sm ${i===0?'btn-dark':'btn-outline'}">${f}</button>`).join('')}
  </div>
  <div class="cand-grid">${names.map((n,i)=>`<div class="cand-card">
    <div class="cand-photo"><img src="${imgs[i]}" alt="${n}" loading="lazy"></div>
    <div class="cand-name">${n}</div><div class="cand-role-lbl">${roles[i]}</div>
    <div class="cand-tags">${tags[i].map(t=>`<span class="c-tag">${t}</span>`).join('')}</div>
    <button class="btn btn-dark btn-sm btn-block" data-fake="v">View Profile</button>
  </div>`).join('')}</div>`;
}

function empPostings(){
  return `<div class="d-sub-head"><h2>Job Postings</h2><p>Manage your active and archived job listings.</p></div>
  <div style="display:flex;justify-content:flex-end;margin-bottom:18px;"><button class="btn btn-dark" data-fake="n">+ New Posting</button></div>
  <div class="post-list">
    ${epost('Senior Software Engineer','42 applicants · 8 shortlisted','Active','b-ok')}
    ${epost('Finance Manager','28 applicants · 5 shortlisted','Active','b-ok')}
    ${epost('Product Manager','35 applicants · 7 shortlisted','Paused','b-warn')}
    ${epost('HR Business Partner','23 applicants · 4 shortlisted','Active','b-ok')}
    ${epost('Operations Lead','18 applicants · 3 shortlisted','Closed','b-bad')}
  </div>`;
}
function epost(t,meta,status,bc){return `<div class="post-row"><div><h4>${t}</h4><div class="pm">${meta}</div></div><div class="post-acts"><span class="badge ${bc}">${status}</span><button class="btn btn-outline btn-sm" data-fake="e">Edit</button><button class="btn btn-dark btn-sm" data-fake="v">View</button></div></div>`;}

function empShortlist(){
  return `<div class="d-sub-head"><h2>My Shortlist</h2><p>Candidates saved across all your open roles.</p></div>
  <div class="sl-wrap">
    <table class="d-table">
      <thead><tr><th>Candidate</th><th>Role</th><th>Experience</th><th>Salary Exp.</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>
        ${slr('Arjun Mehta','Senior Software Eng.','5 yrs','₹28 LPA','Shortlisted','b-ok')}
        ${slr('Priya Krishnan','Finance Manager','7 yrs','₹22 LPA','Interview','b-ok')}
        ${slr('Rohit Sharma','Product Manager','4 yrs','₹26 LPA','Shortlisted','b-ok')}
        ${slr('Vikram Nair','HR Business Partner','6 yrs','₹18 LPA','Reviewing','b-warn')}
        ${slr('Suneetha K','Operations Lead','8 yrs','₹16 LPA','Offered','b-ok')}
      </tbody>
    </table>
  </div>`;
}
function slr(n,r,e,s,st,bc){return `<tr><td style="font-weight:600;">${n}</td><td>${r}</td><td>${e}</td><td>${s}</td><td><span class="badge ${bc}">${st}</span></td><td><button class="btn btn-sm btn-outline" data-fake="v">View</button></td></tr>`;}

function empReports(){
  return `<div class="d-sub-head"><h2>Hiring Reports</h2><p>Metrics and analytics on your recruitment activity.</p></div>
  <div class="rep-cards" style="margin-bottom:20px;">
    ${rc('128','Applications Received')}${rc('24','Shortlisted')}${rc('8','Hires Made')}
    ${rc('18 days','Avg. to Fill')}${rc('6.25%','Hire Rate')}${rc('92%','Offer Acceptance')}
  </div>
  <div class="d-panels">
    <div class="d-panel">
      <h3>Recruitment Pipeline (This Quarter)</h3>
      <div class="mini-chart" style="height:120px;">${[40,60,80,100,75,90,50].map((h,i)=>`<div class="mc-bar" style="height:${h}%;animation-delay:${i*0.07}s;"></div>`).join('')}</div>
      <div class="chart-labels"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span></div>
    </div>
    <div class="d-panel">
      <h3>Hiring Funnel</h3>
      ${funnel('Applications','128','100%')}
      ${funnel('Screened','64','50%')}
      ${funnel('Shortlisted','24','19%')}
      ${funnel('Interviewed','12','9%')}
      ${funnel('Hired','8','6%')}
    </div>
  </div>`;
}
function funnel(l,n,p){return `<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--border);font-size:13px;"><span style="color:var(--mid);">${l}</span><div style="display:flex;align-items:center;gap:12px;"><span style="font-weight:700;">${n}</span><span style="font-size:11.5px;color:var(--light);font-family:var(--ui);">${p}</span></div></div>`;}

function empSettings(name){
  return `<div class="d-sub-head"><h2>Settings</h2><p>Manage your employer account and company profile.</p></div>
  <div class="set-grid">
    <div class="set-card"><h4>Company Profile</h4>
      <div class="field"><label>Company name</label><div class="inp-wrap"><input type="text" value="My Company Ltd."></div></div>
      <div class="field"><label>Industry</label><div class="inp-wrap"><input type="text" value="Technology"></div></div>
      <div class="field"><label>Company size</label><div class="inp-wrap"><input type="text" value="51–200 employees"></div></div>
      <button class="btn btn-dark btn-sm" data-fake="s">Save</button>
    </div>
    <div class="set-card"><h4>Contact Details</h4>
      <div class="field"><label>HR contact name</label><div class="inp-wrap"><input type="text" value="${name}" maxlength="16"></div></div>
      <div class="field"><label>Email</label><div class="inp-wrap"><input type="email" value="hr@company.com"></div></div>
      <div class="field"><label>Phone</label><div class="inp-wrap has-pfx"><span class="inp-pfx">+91</span><input type="tel" value="9876543210" maxlength="10"></div></div>
      <button class="btn btn-dark btn-sm" data-fake="s">Save</button>
    </div>
    <div class="set-card"><h4>Notifications</h4>
      ${tog('New applications',true)}${tog('Candidate messages',true)}${tog('Weekly digest',true)}${tog('Marketing emails',false)}
    </div>
    <div class="set-card"><h4>Billing</h4>
      <p style="font-size:14px;color:var(--mid);margin-bottom:16px;">Current plan: <strong>Growth</strong> — 10% of CTC</p>
      <button class="btn btn-outline btn-sm btn-block" data-route="pricing">View Plans</button>
      <button class="btn btn-dark btn-sm btn-block" style="margin-top:10px;" data-fake="b">Manage Billing</button>
    </div>
  </div>`;
}

/* ===== HELPERS ===== */
function dc(em,lbl,val,trend){return `<div class="d-card"><div class="d-card-top"><div class="d-card-icon">${em}</div>${trend?`<span class="d-card-trend">${trend}</span>`:''}</div><div class="d-card-val">${val}</div><div class="d-card-lbl">${lbl}</div></div>`;}
function ar(cls,txt,time){return `<div class="act-row"><span class="act-dot ${cls}"></span><span class="act-txt">${txt}</span><span class="act-time">${time}</span></div>`;}

/* ===== 404 ===== */
function page404(){
  return `<div class="error-page">
    <div style="text-align:center;">
      <div class="err-bg-num">404</div>
      <div class="err-body">
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist. It may have been moved, removed, or never existed.</p>
        <div class="err-actions">
          <button class="btn btn-dark btn-lg" id="goHomeBtn">Back to Home</button>
        </div>
      </div>
    </div>
  </div>`;
}
