const app=document.querySelector("#app");
const count=document.querySelector("#count");
document.querySelector("#year").textContent=new Date().getFullYear();
const submissions=[];
const routes={home:home,register:register,submissions:showSubmissions};

function go(route){if(!routes[route])route="home";history.pushState({route},"",`#/`+route);render(route)}
function render(route){route=route||location.hash.replace("#/","")||"home";(routes[route]||home)();document.querySelectorAll("[data-route]").forEach(a=>a.classList.toggle("active",a.dataset.route===route));count.textContent=submissions.length;window.scrollTo(0,0)}
window.addEventListener("popstate",()=>render());
window.addEventListener("hashchange",()=>render());
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#/"]');if(a){e.preventDefault();go(a.getAttribute("href").slice(2))}const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});

function home(){app.innerHTML=`
<section class="hero"><div><span class="eyebrow">LEVEL 2 · TASK 4</span><h1>Smarter forms.<br><em>Smoother experiences.</em></h1><p>Explore complex form validation, live password feedback, dynamic DOM updates and lightweight client-side routing in one responsive application.</p><button class="btn" data-go="register">Start registration →</button></div><div class="art"><span class="tick">✓</span><div class="line"></div><div class="line"></div><div class="line"></div><div class="line"></div></div></section>
<div class="heading" style="margin-top:35px"><span class="eyebrow">PROJECT OBJECTIVES</span><h1>What this application demonstrates</h1><p>Each feature maps to the requirements in the Cognifyz Task 4 brief.</p></div>
<div class="layout"><section class="card"><h2>Task features</h2><div class="checklist"><span class="done">Complex validation rules including password strength</span><span class="done">Live DOM updates based on user input</span><span class="done">Inline error messages and completion feedback</span><span class="done">Client-side routing without full page reloads</span><span class="done">Responsive layout for desktop and mobile</span></div></section><aside class="side"><h3>Get started</h3><p>Complete the registration form and submit valid details to see the confirmation and submissions page.</p><button class="btn" data-go="register">Open form →</button></aside></div>`}

function register(){app.innerHTML=`
<div class="heading"><span class="eyebrow">REGISTRATION</span><h1>Create your account</h1><p>Validation runs as you type. Complete all required fields to submit.</p></div>
<div class="layout"><form class="card" id="form" novalidate>
<section class="section"><h2>Personal information</h2><p class="hint">Enter your contact details.</p><div class="grid">
${field("fullName","Full name","text","e.g. Alex Morgan")}
${field("email","Email address","email","alex@example.com")}
${field("phone","Phone number","tel","10 digit number")}
${field("birthDate","Date of birth","date","")}
</div></section>
<section class="section"><h2>Account security</h2><p class="hint">Use a strong password to protect your account.</p>
<div class="field full"><label for="password">Password <b class="req">*</b></label><div class="passwrap"><input id="password" name="password" type="password" placeholder="Create a strong password"><button type="button" class="toggle" data-toggle="password">Show</button></div><div class="bars"><i></i><i></i><i></i><i></i><i></i></div><small id="strengthLabel" class="strength-label">Password strength: not entered</small><div class="rules"><span id="rLength">At least 8 characters</span><span id="rUpper">One uppercase letter</span><span id="rLower">One lowercase letter</span><span id="rNumber">One number</span><span id="rSpecial">One special character</span></div><small class="error" id="passwordError"></small></div>
<div class="field full"><label for="confirmPassword">Confirm password <b class="req">*</b></label><div class="passwrap"><input id="confirmPassword" type="password" placeholder="Re-enter your password"><button type="button" class="toggle" data-toggle="confirmPassword">Show</button></div><small class="error" id="confirmPasswordError"></small></div>
</section>
<section class="section"><h2>Preferences</h2><p class="hint">Choose the options that best describe you.</p><div class="grid">
<div class="field"><label for="role">Primary role <b class="req">*</b></label><select id="role"><option value="">Select role</option><option>Student</option><option>Frontend Developer</option><option>Backend Developer</option><option>UI/UX Designer</option><option>Other</option></select><small class="error" id="roleError"></small></div>
<div class="field"><label for="experience">Experience <b class="req">*</b></label><select id="experience"><option value="">Select experience</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><small class="error" id="experienceError"></small></div></div>
<label class="terms"><input id="terms" type="checkbox"><span>I confirm that the information provided is accurate and agree to the terms. <b class="req">*</b></span></label><small class="error" id="termsError"></small></section>
<div class="actions"><button class="btn" type="submit">Create account →</button><button class="btn secondary" type="reset">Clear form</button></div><div id="formMessage" class="message" role="status" aria-live="polite"></div>
</form>
<aside class="side"><h3>Form completion</h3><p>Complete the required fields to prepare your registration.</p><div class="track"><div class="fill" id="fill"></div></div><span class="percent" id="percent">0% complete</span><div class="checklist"><span id="cPersonal">Personal details</span><span id="cEmail">Valid email</span><span id="cPassword">Strong password</span><span id="cConfirm">Password confirmed</span><span id="cPrefs">Preferences selected</span><span id="cTerms">Terms accepted</span></div></aside></div>`;
setupForm()}

function field(id,label,type,placeholder){return `<div class="field"><label for="${id}">${label} <b class="req">*</b></label><input id="${id}" type="${type}" placeholder="${placeholder}"><small class="error" id="${id}Error"></small></div>`}

function setupForm(){
const $=id=>document.getElementById(id);
const ids=["fullName","email","phone","birthDate","password","confirmPassword","role","experience"];
const rules=p=>({length:p.length>=8,upper:/[A-Z]/.test(p),lower:/[a-z]/.test(p),number:/\d/.test(p),special:/[^A-Za-z0-9]/.test(p)});
function validate(){
const v={fullName:$("fullName").value.trim(),email:$("email").value.trim(),phone:$("phone").value.trim(),birthDate:$("birthDate").value,password:$("password").value,confirmPassword:$("confirmPassword").value,role:$("role").value,experience:$("experience").value};
const birth=v.birthDate?new Date(v.birthDate+"T00:00:00"):null;let age=-1;if(birth&&!isNaN(birth)){age=new Date().getFullYear()-birth.getFullYear();if(new Date().getMonth()<birth.getMonth()||(new Date().getMonth()===birth.getMonth()&&new Date().getDate()<birth.getDate()))age--}
const pr=rules(v.password);
return {v,pr,e:{fullName:v.fullName.length>=2&&v.fullName.length<=60?"":"Name must contain 2 to 60 characters.",email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)?"":"Enter a valid email address.",phone:/^\d{10}$/.test(v.phone)?"":"Enter a 10-digit phone number.",birthDate:birth&&birth<=new Date()&&age>=13?"":"You must be at least 13 years old and enter a valid date.",password:Object.values(pr).every(Boolean)?"":"Password must meet all five strength rules.",confirmPassword:v.confirmPassword&&v.confirmPassword===v.password?"":"Passwords must match.",role:v.role?"":"Select your primary role.",experience:v.experience?"":"Select your experience level.",terms:$("terms").checked?"":"Accept the terms to continue."}};
}
function error(id,msg){const el=$(id),out=$(id+"Error");if(!el||!out)return;out.textContent=msg;el.classList.toggle("invalid",!!msg);el.classList.toggle("valid",!msg&&!!el.value)}
function update(){
const x=validate(),pr=x.pr;
const ruleIds={length:"rLength",upper:"rUpper",lower:"rLower",number:"rNumber",special:"rSpecial"};
Object.entries(ruleIds).forEach(([k,id])=>$(id).classList.toggle("met",pr[k]));
const score=Object.values(pr).filter(Boolean).length,labels=["not entered","very weak","weak","fair","good","strong"];
document.querySelectorAll(".bars i").forEach((bar,i)=>bar.style.background=i<score?(score<=2?"#d66a73":score<=4?"#d6a04d":"#55a779"):"#e8eaf0");
$("strengthLabel").textContent="Password strength: "+labels[score];
const checks=[["cPersonal",!x.e.fullName&&!x.e.phone&&!x.e.birthDate],["cEmail",!x.e.email],["cPassword",!x.e.password],["cConfirm",!x.e.confirmPassword],["cPrefs",!x.e.role&&!x.e.experience],["cTerms",!x.e.terms]];
let n=0;checks.forEach(([id,ok])=>{$(id).classList.toggle("done",ok);if(ok)n++});
$("fill").style.width=(n/checks.length*100)+"%";$("percent").textContent=Math.round(n/checks.length*100)+"% complete";
return x;
}
ids.forEach(id=>{[ "input","change" ].forEach(evt=>$(id).addEventListener(evt,()=>{const x=update();error(id,x.e[id])}))});
$("terms").addEventListener("change",()=>{$("termsError").textContent=validate().e.terms;update()});
document.querySelectorAll("[data-toggle]").forEach(btn=>btn.addEventListener("click",()=>{const input=$(btn.dataset.toggle);input.type=input.type==="password"?"text":"password";btn.textContent=input.type==="password"?"Show":"Hide"}));
$("form").addEventListener("reset",()=>setTimeout(()=>{ids.forEach(id=>error(id,""));$("termsError").textContent="";$("formMessage").className="message";$("formMessage").textContent="";update()},0));
$("form").addEventListener("submit",e=>{e.preventDefault();const x=update();Object.entries(x.e).forEach(([id,msg])=>id==="terms"?$("termsError").textContent=msg:error(id,msg));const errors=Object.values(x.e).filter(Boolean),msg=$("formMessage");if(errors.length){msg.textContent=`Please fix ${errors.length} item(s) highlighted above.`;msg.className="message show bad";const first=document.querySelector(".invalid");if(first)first.focus();return}
submissions.push({name:x.v.fullName,email:x.v.email,phone:x.v.phone,role:x.v.role,experience:x.v.experience,submitted:new Date().toLocaleString()});count.textContent=submissions.length;msg.textContent=`Registration successful, ${x.v.fullName}. Your record is available on the Submissions page for this session.`;msg.className="message show good";$("form").reset();update()});
update();
}

function showSubmissions(){
if(!submissions.length){app.innerHTML=`<div class="heading"><span class="eyebrow">YOUR ACTIVITY</span><h1>Submitted registrations</h1><p>Successful submissions appear here during this browser session.</p></div><section class="empty"><h2>No submissions yet</h2><p>Complete the registration form to see a record here.</p><button class="btn" data-go="register">Go to registration →</button></section>`;return}
app.innerHTML=`<div class="heading"><span class="eyebrow">YOUR ACTIVITY</span><h1>Submitted registrations</h1><p>${submissions.length} registration(s) completed in this session.</p></div>${submissions.map(s=>`<article class="record"><div><h3>${safe(s.name)}</h3><p>${safe(s.email)} · ${safe(s.phone)}<br>${safe(s.role)} · ${safe(s.experience)}<br>Submitted: ${safe(s.submitted)}</p></div><span class="tag">Validated</span></article>`).join("")}<button class="btn secondary" data-go="register">Add another registration</button>`;
}
function safe(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
render();
