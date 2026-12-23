/* PrepMaster shared logic: theme, accounts (salted hash only), data, helpers */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('pm_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('pm_'+k,JSON.stringify(v))}};
const taka=n=>'৳'+Number(n).toLocaleString('en-IN');
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}
/* theme */
function applyTheme(){document.documentElement.dataset.theme=store.get('theme','light')}
applyTheme();
function toggleTheme(){store.set('theme',store.get('theme','light')==='dark'?'light':'dark');applyTheme();toast(store.get('theme')==='dark'?'Dark theme on':'Light theme on')}
/* password hashing: salted SHA-256 via WebCrypto, plaintext never stored or sent */
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+'::'+pw);const buf=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const users=()=>store.get('users',[]), session=()=>store.get('session',null);
function currentUser(){const s=session();return s?users().find(u=>u.email===s)||null:null}
function requireLogin(){if(!currentUser()){toast('Please log in first');setTimeout(()=>location.href='login.html',700);return false}return true}
function logout(){store.set('session',null);toast('Logged out. See you soon!');setTimeout(()=>location.href='index.html',600)}
/* header/footer injection */
const NAV=[['index.html','Home'],['exams.html','Exam Tracks'],['mock.html','Mock Test'],['planner.html','Study Planner'],['mentors.html','Mentors'],['pricing.html','Pricing']];
function chrome(){
  const page=location.pathname.split('/').pop()||'index.html';const u=currentUser();
  const h=document.createElement('header');h.className='site';
  h.innerHTML=`<div class="wrap nav"><a class="logo" href="index.html">Prep<span>Master</span><small>Exam Preparation</small></a>
  <nav>${NAV.map(([f,l])=>`<a href="${f}" class="${f===page?'active':''}">${l}</a>`).join('')}</nav>
  <button class="icon-btn" onclick="toggleTheme()" title="Toggle theme" aria-label="Toggle theme">◐</button>
  ${u?`<a class="btn small" href="dashboard.html">Dashboard</a><button class="btn small ghost" onclick="logout()">Log out</button>`
     :`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small amber" href="signup.html">Start free</a>`}</div>`;
  document.body.prepend(h);
  const f=document.createElement('footer');f.className='site';
  f.innerHTML=`<div class="wrap"><div class="foot-grid">
  <div><a class="logo" style="color:#fff" href="index.html">Prep<span>Master</span></a>
  <p>Bangladesh's focused exam-preparation platform — structured tracks, timed mock tests and score analytics that show exactly what to study next.</p>
  <p>House 12, Road 5, Dhanmondi, Dhaka 1205<br>+880 1700-000000 · hello@prepmaster.example</p></div>
  <div><h4>Prepare</h4><ul><li><a href="exams.html">Exam tracks</a></li><li><a href="mock.html">Mock test</a></li><li><a href="planner.html">Study planner</a></li><li><a href="mentors.html">Mentors</a></li></ul></div>
  <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="pricing.html">Pricing</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  <div><h4>Account</h4><ul><li><a href="signup.html">Create account</a></li><li><a href="login.html">Log in</a></li><li><a href="forgot.html">Forgot password</a></li><li><a href="dashboard.html">Dashboard</a></li></ul></div>
  </div><hr style="border-color:#2b3058"><p>© 2026 PrepMaster Education Ltd. All rights reserved.</p></div>`;
  document.body.appendChild(f);
}
document.addEventListener('DOMContentLoaded',chrome);
/* ---------- data ---------- */
const TRACKS=[
{id:'bcs',name:'BCS Preliminary + Written',cat:'Government Jobs',level:'Advanced',price:4500,old:6500,rating:4.9,learners:28400,weeks:24,img:'images/library.jpg',desc:'Complete 47th BCS preparation: Bangla, English, Math, GK, Science and Mental Ability with weekly model tests and written answer practice.',syllabus:['Bangla language & literature','English grammar & comprehension','Bangladesh & international affairs','Mathematics & mental ability','General science & ICT','Written answer writing labs']},
{id:'bank',name:'Bank Job (BB & State Banks)',cat:'Government Jobs',level:'Intermediate',price:3200,old:4800,rating:4.8,learners:19600,weeks:16,img:'images/notes-calculator.jpg',desc:'Bangladesh Bank AD, Senior Officer and Officer (Cash) preparation with speed-math drills and 60 full model tests.',syllabus:['English & vocabulary','Quantitative aptitude','Analytical reasoning','Banking & finance GK','Computer knowledge','Focus writing practice']},
{id:'ssc',name:'SSC Board Exam 2027',cat:'School & College',level:'Foundation',price:1800,old:2600,rating:4.8,learners:41200,weeks:36,img:'images/writing-exam.jpg',desc:'Class 9–10 full syllabus for Science, Humanities and Business Studies groups with chapter tests and board-question solving.',syllabus:['Bangla 1st & 2nd paper','English grammar & writing','General & higher mathematics','Physics, Chemistry, Biology','ICT','Board question marathons']},
{id:'hsc',name:'HSC Board Exam 2027',cat:'School & College',level:'Intermediate',price:2200,old:3200,rating:4.7,learners:35800,weeks:36,img:'images/student-laptop.jpg',desc:'Class 11–12 preparation with CQ + MCQ mastery, practical guidance and admission-linked foundation building.',syllabus:['Bangla & English','Physics & Chemistry','Higher mathematics','Biology / Accounting','ICT','CQ writing technique']},
{id:'varsity',name:'University Admission (DU, RU, CU, JU)',cat:'Admission',level:'Advanced',price:2800,old:4200,rating:4.9,learners:22100,weeks:14,img:'images/graduation.jpg',desc:'Unit-wise admission preparation for Dhaka, Rajshahi, Chittagong and Jahangirnagar universities with previous-year question banks.',syllabus:['Bangla & English','General knowledge','Subject-wise core chapters','Previous year questions (10 yrs)','Unit-wise model tests','Time-management strategy']},
{id:'ielts',name:'IELTS Academic Band 7+',cat:'Language & Abroad',level:'Intermediate',price:6500,old:9500,rating:4.9,learners:15700,weeks:10,img:'images/online-class.jpg',desc:'Listening, Reading, Writing and Speaking with examiner-style feedback on every writing task and weekly speaking mocks.',syllabus:['Listening strategies','Reading speed & accuracy','Writing Task 1 & 2','Speaking fluency labs','Vocabulary for Band 7+','Full mock tests with feedback']},
{id:'gre',name:'GRE General Test',cat:'Language & Abroad',level:'Advanced',price:8500,old:12000,rating:4.8,learners:6400,weeks:12,img:'images/focus-study.jpg',desc:'Quant, Verbal and AWA preparation targeting 320+ with adaptive practice sets and vocabulary system of 1,200 words.',syllabus:['Quantitative reasoning','Verbal reasoning','Analytical writing','Vocabulary system','Adaptive mock tests','Score strategy sessions']},
{id:'gmat',name:'GMAT Focus Edition',cat:'Language & Abroad',level:'Advanced',price:9200,old:13500,rating:4.7,learners:4100,weeks:12,img:'images/books-desk.jpg',desc:'Quantitative, Verbal and Data Insights preparation for MBA aspirants targeting 645+ on the Focus Edition.',syllabus:['Quantitative reasoning','Verbal reasoning','Data Insights','Error-log method','Official-style mocks','MBA application guidance']},
{id:'ntrca',name:'NTRCA Teacher Registration',cat:'Government Jobs',level:'Intermediate',price:2400,old:3600,rating:4.7,learners:11800,weeks:12,img:'images/mentor-class.jpg',desc:'School and college level NTRCA preliminary + written + viva preparation with subject-wise special classes.',syllabus:['Bangla & English','Mathematics & GK','Subject specialisation','Written exam technique','Viva preparation','Model test series']},
{id:'primary',name:'Primary Assistant Teacher',cat:'Government Jobs',level:'Foundation',price:1600,old:2400,rating:4.8,learners:17300,weeks:10,img:'images/group-study.jpg',desc:'Primary school assistant teacher recruitment preparation with daily MCQ practice and district-wise merit analysis.',syllabus:['Bangla & English','Mathematics','Bangladesh GK','Science & ICT','Daily MCQ drills','Full model tests']},
{id:'medical',name:'Medical Admission (MBBS)',cat:'Admission',level:'Advanced',price:5200,old:7500,rating:4.9,learners:13400,weeks:20,img:'images/mentor-desk.jpg',desc:'MBBS admission preparation focused on Biology, Chemistry and Physics with diagram-based revision and daily tests.',syllabus:['Biology (Botany & Zoology)','Chemistry','Physics','English & GK','Diagram revision system','Daily admission tests']},
{id:'engineering',name:'Engineering Admission (BUET, RUET, CUET)',cat:'Admission',level:'Advanced',price:5600,old:8000,rating:4.8,learners:9800,weeks:20,img:'images/hero-study.jpg',desc:'BUET and engineering university admission preparation with advanced problem-solving labs in Physics, Chemistry and Math.',syllabus:['Physics problem labs','Chemistry','Higher mathematics','Written exam technique','Previous year solutions','Weekly ranking tests']}];
const MENTORS=[
{name:'Dr. Farhana Rahman',role:'BCS Cadre Mentor · Ex-Assistant Commissioner',exp:'9 yrs',rating:4.9,sessions:1240,img:'images/mentor-class.jpg',tags:['BCS','Written'],price:800},
{name:'Tanvir Ahmed',role:'Bank Job Specialist · Ex-Bangladesh Bank AD',exp:'7 yrs',rating:4.9,sessions:980,img:'images/mentor-desk.jpg',tags:['Bank Job','Math'],price:700},
{name:'Sharmin Akter',role:'IELTS Examiner-Trained Instructor',exp:'8 yrs',rating:5.0,sessions:1610,img:'images/online-class.jpg',tags:['IELTS','Speaking'],price:900},
{name:'Engr. Rakibul Hasan',role:'BUET Admission Coach',exp:'6 yrs',rating:4.8,sessions:760,img:'images/focus-study.jpg',tags:['Engineering','Physics'],price:750},
{name:'Dr. Nusrat Jahan',role:'Medical Admission Mentor · MBBS, DMC',exp:'5 yrs',rating:4.9,sessions:690,img:'images/group-study.jpg',tags:['Medical','Biology'],price:800},
{name:'Mahmudul Karim',role:'GRE/GMAT Coach · 332 GRE',exp:'6 yrs',rating:4.8,sessions:540,img:'images/student-laptop.jpg',tags:['GRE','GMAT'],price:1000},
{name:'Ayesha Siddiqua',role:'SSC/HSC Board Exam Expert',exp:'11 yrs',rating:4.9,sessions:1980,img:'images/writing-exam.jpg',tags:['SSC','HSC'],price:500},
{name:'Imran Chowdhury',role:'University Admission Strategist',exp:'7 yrs',rating:4.7,sessions:830,img:'images/library.jpg',tags:['Admission','GK'],price:600}];
const PLANS=[
{id:'starter',name:'Starter',monthly:499,yearly:3990,feats:['1 exam track of your choice','Weekly model tests','Score analytics dashboard','Study planner','Community support']},
{id:'pro',name:'Pro',monthly:999,yearly:7990,pop:true,feats:['Up to 3 exam tracks','Daily mock tests + full review','Weak-topic recommendations','2 mentor counselling sessions / month','Downloadable notes & question banks','Priority support']},
{id:'elite',name:'Elite',monthly:1899,yearly:14990,feats:['All 12 exam tracks unlocked','Unlimited mocks & ranking tests','Weekly 1-to-1 mentor sessions','Personal study plan reviews','Written answer checking','Certificate of completion']}];
const QUESTIONS=[
{sub:'Bangla',q:'"সোনার তরী" কবিতাটি কার রচনা?',opts:['কাজী নজরুল ইসলাম','রবীন্দ্রনাথ ঠাকুর','জসীমউদ্দীন','সুকান্ত ভট্টাচার্য'],a:1,why:'"সোনার তরী" রবীন্দ্রনাথ ঠাকুরের বিখ্যাত কবিতা, ১৮৯৪ সালে প্রকাশিত।'},
{sub:'Bangla',q:'কোনটি তৎসম শব্দ?',opts:['হাত','চন্দ্র','কাজ','গাঁ'],a:1,why:'চন্দ্র সংস্কৃত থেকে অপরিবর্তিতভাবে এসেছে, তাই তৎসম।'},
{sub:'English',q:'Choose the correct sentence:',opts:['He do not like tea.','He does not likes tea.','He does not like tea.','He not like tea.'],a:2,why:'Third person singular takes "does not" + base verb.'},
{sub:'English',q:'Synonym of "Candid" is:',opts:['Deceptive','Frank','Rude','Shy'],a:1,why:'Candid means frank and honest in expression.'},
{sub:'English',q:'He has been reading ___ 2019.',opts:['from','for','since','by'],a:2,why:'"Since" is used with a point in time in perfect continuous tense.'},
{sub:'Math',q:'If x + 1/x = 5, then x² + 1/x² = ?',opts:['23','25','27','21'],a:0,why:'(x+1/x)² = x²+1/x²+2 → 25 = value+2 → 23.'},
{sub:'Math',q:'A train 240 m long passes a pole in 12 seconds. Its speed is:',opts:['60 km/h','72 km/h','80 km/h','90 km/h'],a:1,why:'240/12 = 20 m/s = 20×3.6 = 72 km/h.'},
{sub:'Math',q:'15% of 400 + 25% of 200 = ?',opts:['100','110','120','90'],a:1,why:'60 + 50 = 110.'},
{sub:'Math',q:'Next number: 2, 6, 12, 20, 30, ?',opts:['40','42','44','36'],a:1,why:'Differences increase by 2: +4,+6,+8,+10,+12 → 42.'},
{sub:'GK',q:'বাংলাদেশের সংবিধান কার্যকর হয় কোন তারিখে?',opts:['১৬ ডিসেম্বর ১৯৭২','২৬ মার্চ ১৯৭২','৪ নভেম্বর ১৯৭২','১০ জানুয়ারি ১৯৭৩'],a:0,why:'সংবিধান গৃহীত হয় ৪ নভেম্বর ১৯৭২, কার্যকর ১৬ ডিসেম্বর ১৯৭২।'},
{sub:'GK',q:'Which is the largest river in Bangladesh by discharge?',opts:['Padma','Jamuna','Meghna','Brahmaputra'],a:2,why:'The Meghna carries the combined flow and has the highest discharge.'},
{sub:'GK',q:'UN headquarters is located in:',opts:['Geneva','New York','Paris','Vienna'],a:1,why:'The UN Headquarters is in New York City, USA.'},
{sub:'Science',q:'Chemical symbol of gold is:',opts:['Gd','Go','Au','Ag'],a:2,why:'Au comes from the Latin word "aurum".'},
{sub:'Science',q:'Powerhouse of the cell is:',opts:['Nucleus','Ribosome','Mitochondria','Golgi body'],a:2,why:'Mitochondria produce ATP, the cell\'s energy currency.'},
{sub:'Science',q:'Speed of light in vacuum is approximately:',opts:['3×10⁶ m/s','3×10⁸ m/s','3×10⁵ m/s','3×10¹⁰ m/s'],a:1,why:'c ≈ 299,792 km/s ≈ 3×10⁸ m/s.'},
{sub:'ICT',q:'Which of these is an output device?',opts:['Scanner','Monitor','Keyboard','Mouse'],a:1,why:'A monitor displays output; the others are input devices.'},
{sub:'ICT',q:'1 kilobyte (KB) equals:',opts:['1000 bytes','1024 bytes','512 bytes','2048 bytes'],a:1,why:'In binary units, 1 KB = 2¹⁰ = 1024 bytes.'},
{sub:'Bangla',q:'"অগ্নিবীণা" কাব্যগ্রন্থের রচয়িতা কে?',opts:['রবীন্দ্রনাথ ঠাকুর','কাজী নজরুল ইসলাম','মাইকেল মধুসূদন','জীবনানন্দ দাশ'],a:1,why:'অগ্নিবীণা (১৯২২) কাজী নজরুল ইসলামের প্রথম কাব্যগ্রন্থ।'},
{sub:'English',q:'Antonym of "Expand" is:',opts:['Extend','Contract','Enlarge','Spread'],a:1,why:'Contract means to become smaller — opposite of expand.'},
{sub:'Math',q:'Average of 10, 20, 30, 40, 50 is:',opts:['25','30','35','40'],a:1,why:'Sum 150 ÷ 5 = 30.'},
{sub:'GK',q:'বাংলাদেশের জাতীয় সংসদ ভবনের স্থপতি কে?',opts:['লুই আই কান','মাজহারুল ইসলাম','এফ আর খান','শামসুল ওয়ারেস'],a:0,why:'মার্কিন স্থপতি লুই আই কান জাতীয় সংসদ ভবনের নকশা করেন।'},
{sub:'Science',q:'pH of a neutral solution at 25°C is:',opts:['0','1','7','14'],a:2,why:'Neutral solutions have pH 7 at 25°C.'},
{sub:'ICT',q:'HTML stands for:',opts:['HyperText Markup Language','HighText Machine Language','Hyperlink Text Mode Language','Home Tool Markup Language'],a:0,why:'HTML = HyperText Markup Language.'},
{sub:'Math',q:'If 5 workers finish a job in 12 days, 10 workers finish it in:',opts:['24 days','6 days','10 days','8 days'],a:1,why:'Double the workers → half the time: 6 days.'}];
function star(r){return '★'.repeat(Math.round(r))+' '+r.toFixed(1)}
function enrol(id){if(!requireLogin())return;const e=store.get('enrolled',[]);if(e.includes(id)){toast('Already enrolled in this track');return}e.push(id);store.set('enrolled',e);const t=TRACKS.find(x=>x.id===id);toast('Enrolled in '+t.name+' 🎯')}
