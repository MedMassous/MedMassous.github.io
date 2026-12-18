(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const boot=$('#boot');
if(boot){if(reduced)boot.classList.add('done');else setTimeout(()=>boot.classList.add('done'),280);}
$('#year') && ($('#year').textContent=String(new Date().getFullYear()));

const themeButton=$('#theme'), systemTheme=matchMedia('(prefers-color-scheme: dark)');
function setTheme(value,save=true){
 const theme=value==='dark'?'dark':'light';document.documentElement.dataset.theme=theme;
 if(themeButton){const dark=theme==='dark';themeButton.textContent=dark?'☼':'◐';themeButton.setAttribute('aria-pressed',String(dark));themeButton.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');themeButton.title=dark?'Switch to light theme':'Switch to dark theme';}
 if(save)try{localStorage.setItem('mm-theme',theme)}catch(_){}
}
let savedTheme=null;try{savedTheme=localStorage.getItem('mm-theme')}catch(_){}
setTheme(savedTheme||(systemTheme.matches?'dark':'light'),Boolean(savedTheme));
themeButton?.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
systemTheme.addEventListener?.('change',e=>{let saved=null;try{saved=localStorage.getItem('mm-theme')}catch(_){}if(!saved)setTheme(e.matches?'dark':'light',false)});

const toast=$('#toast');let toastTimer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);}

const translations={
fr:{
'nav.about':'À propos','nav.work':'Projets','nav.stack':'Compétences','nav.journey':'Parcours','nav.credentials':'Certifications','nav.contact':'Me contacter',
'hero.eyebrow':'GESTION DES INFRASTRUCTURES CLOUD · TEK-UP','hero.title':'Je construis les<br><em>fondations</em><br>qui font avancer la tech.','hero.lead':'Linux d’abord. Esprit infrastructure. Je m’intéresse aux systèmes fiables, automatisés et compréhensibles.','hero.primary':'Voir mes projets','hero.secondary':'À propos de moi','hero.based':'SITUÉ À','hero.focus':'FOCUS ACTUEL',
'about.kicker':'DERRIÈRE LE TERMINAL','about.title':'Curieux de nature.<br><em>L’infrastructure</em> par choix.','about.body':'Je suis Mohamed, étudiant en gestion des infrastructures cloud à TEK-UP en Tunisie. Je m’intéresse aux couches invisibles : systèmes, réseaux, calcul et automatisation.','about.body2':'Mon parcours est centré sur Linux, avec un intérêt croissant pour le cloud et l’automatisation. J’aime comprendre les systèmes, diagnostiquer les problèmes et documenter mes apprentissages.','about.fact1':'Apprendre en construisant','about.fact1s':'Labs, expériences et outils réels','about.fact2':'Penser en systèmes','about.fact2s':'D’un hôte unique jusqu’au cloud','about.fact3':'Privilégier la fiabilité','about.fact3s':'Répétable, observable, clair',
'work.kicker':'CONSTRUIRE, TESTER, DOCUMENTER','work.title':'Des projets<br><em>concrets.</em>','work.aside':'Une sélection de travaux pratiques autour de l’infrastructure, de l’automatisation et de leurs outils.',
'stack.kicker':'MES OUTILS','stack.title':'Une boîte à<br><em>outils pratique.</em>','stack.aside':'Des technologies explorées à travers les cours, les certifications et les travaux pratiques.',
'lab.kicker':'UN PEU DE PRATIQUE','lab.title':'Entrez dans le<br><em>terminal.</em>','lab.description':'Un petit shell simulé. Essayez quelques commandes pour explorer ce portfolio — aucun accès à un vrai système.',
'journey.kicker':'MON PARCOURS','journey.title':'Apprendre par<br><em>la pratique.</em>','journey.aside':'Un aperçu de mon parcours académique et de mes premières expériences pratiques.','journey.education':'FORMATION','journey.experience':'EXPÉRIENCE',
'credentials.kicker':'APPRENTISSAGE VALIDÉ','credentials.title':'La preuve du<br><em>progrès.</em>','credentials.aside':'Des certifications qui reflètent mon engagement envers l’administration Linux, l’automatisation et le cloud.','credentials.note':'Vérifiez chaque certification via son badge public Credly.',
'contact.kicker':'PRÊT POUR LA SUITE','contact.title':'Construisons<br>quelque chose de <em>solide.</em>','contact.copy':'Linux, infrastructure cloud ou automatisation vous intéressent ? Je suis ouvert aux échanges et aux opportunités de stage.','contact.availability':'Ouvert aux opportunités de stage','footer.tagline':'CONÇU ET DÉVELOPPÉ AVEC CURIOSITÉ.',
'work.cloudopsCopy':'Un tableau de bord d’opérations cloud qui réunit les ressources d’infrastructure, la supervision et le contrôle d’accès. Projet d’apprentissage orienté plateforme.',
'work.douraCopy':'Une plateforme de tickets serverless basée sur AWS Lambda, DynamoDB, API Gateway et Cognito, avec un simulateur Python/Boto3 pour tester les pics de charge de trois agences.',
'stack.linuxCopy':'Administration système : utilisateurs, permissions, services, stockage, réseau et dépannage.',
'stack.automationCopy':'Configuration reproductible et automatisation des tâches avec les pratiques Infrastructure as Code.',
'stack.cloudCopy':'Fondamentaux du cloud, calcul, stockage, réseau et environnements de laboratoire virtuels.',
'stack.containerCopy':'Flux de travail conteneurisés et bases de l’orchestration de services.',
'journey.tekupDegree':'Diplôme d’ingénierie · Gestion des infrastructures cloud',
'journey.isigkDegree':'Licence · Business Intelligence',
'journey.internTitle':'Stage en développement d’applications mobiles',
'journey.intern1':'Mise en place de l’environnement de développement Flutter.',
'journey.intern2':'Collaboration au sein d’une équipe Agile sur le développement et les tests d’une application mobile.',
'journey.intern3':'Débogage et réalisation de tests fonctionnels.'

},
ar:{
'nav.about':'نبذة','nav.work':'المشاريع','nav.stack':'المهارات','nav.journey':'المسار','nav.credentials':'الشهادات','nav.contact':'تواصل معي',
'hero.eyebrow':'إدارة البنية التحتية السحابية · TEK-UP','hero.title':'أبني<br><em>الأساسات</em><br>التي تحرّك التقنية.','hero.lead':'لينكس أولاً. عقلية البنية التحتية. أركز على أنظمة موثوقة وآلية وسهلة الفهم.','hero.primary':'اكتشف أعمالي','hero.secondary':'نبذة عني','hero.based':'الموقع','hero.focus':'التركيز الحالي',
'about.kicker':'الشخص خلف الطرفية','about.title':'فضولي بطبعي.<br><em>البنية التحتية</em> باختياري.','about.body':'أنا محمد، طالب إدارة البنية التحتية السحابية في جامعة TEK-UP بتونس. أهتم بالطبقات التي لا يراها معظم الناس: أنظمة التشغيل والشبكات والحوسبة والأتمتة.','about.body2':'مساري يركز على لينكس، مع اهتمام متزايد بالمنصات السحابية وأتمتة البنية التحتية. أستمتع بفهم الأنظمة واستكشاف الأعطال وتوثيق ما أتعلمه.','about.fact1':'التعلم بالتطبيق','about.fact1s':'مختبرات وتجارب وأدوات حقيقية','about.fact2':'التفكير بمنظومة متكاملة','about.fact2s':'من جهاز واحد إلى السحابة','about.fact3':'التركيز على الاعتمادية','about.fact3s':'قابل للتكرار والمراقبة وواضح',
'work.kicker':'بناء وتجربة وتوثيق','work.title':'مشاريع<br><em>عملية.</em>','work.aside':'مجموعة من الأعمال التطبيقية التي تستكشف البنية التحتية والأتمتة والأدوات المرتبطة بها.',
'stack.kicker':'أدوات أستخدمها','stack.title':'مجموعة أدوات<br><em>عملية.</em>','stack.aside':'تقنيات أتعرف عليها من خلال الدراسة والشهادات والمختبرات العملية.',
'lab.kicker':'تجربة عملية','lab.title':'ادخل إلى<br><em>الطرفية.</em>','lab.description':'واجهة أوامر تجريبية. جرّب بعض الأوامر لاستكشاف هذا الموقع — لا يوجد وصول إلى نظام حقيقي.',
'journey.kicker':'رحلتي حتى الآن','journey.title':'التعلم من خلال<br><em>التطبيق.</em>','journey.aside':'لمحة عن مساري الأكاديمي وبداياتي في التجربة العملية.','journey.education':'التعليم','journey.experience':'الخبرة',
'credentials.kicker':'تعلم موثّق','credentials.title':'دليل على<br><em>التقدم.</em>','credentials.aside':'شهادات تعكس التزامي بأساسيات إدارة لينكس والأتمتة والحوسبة السحابية.','credentials.note':'يمكن التحقق من كل شهادة عبر شارتها العامة على Credly.',
'contact.kicker':'مستعد للخطوة القادمة','contact.title':'لنبنِ شيئاً<br><em>متيناً.</em>','contact.copy':'هل تهتم بلينكس أو البنية التحتية السحابية أو الأتمتة؟ أنا منفتح للتواصل وفرص التدريب.','contact.availability':'متاح لفرص التدريب','footer.tagline':'صُمم وطُوّر بدافع الفضول.',
'work.cloudopsCopy':'لوحة لإدارة عمليات السحابة تجمع موارد البنية التحتية والمراقبة والتحكم في الوصول. مشروع تعلّمي يركز على هندسة المنصات.',
'work.douraCopy':'منصة لإدارة التذاكر دون خوادم باستخدام AWS Lambda وDynamoDB وAPI Gateway وCognito، مع محاكي Python/Boto3 لاختبار ذروة الطلب في ثلاثة فروع.',
'stack.linuxCopy':'إدارة أنظمة التشغيل والمستخدمين والصلاحيات والخدمات والتخزين والشبكات واستكشاف الأعطال.',
'stack.automationCopy':'إعدادات قابلة للتكرار وأتمتة المهام باستخدام ممارسات البنية التحتية ككود.',
'stack.cloudCopy':'أساسيات السحابة والحوسبة والتخزين والشبكات وبيئات المختبرات الافتراضية.',
'stack.containerCopy':'أساسيات تشغيل الحاويات وتنسيق الخدمات للبنية التحتية الحديثة.',
'journey.tekupDegree':'شهادة هندسة · إدارة البنية التحتية السحابية',
'journey.isigkDegree':'إجازة · ذكاء الأعمال',
'journey.internTitle':'تدريب في تطوير تطبيقات الهاتف المحمول',
'journey.intern1':'إعداد بيئة تطوير Flutter.',
'journey.intern2':'التعاون ضمن فريق Agile في تطوير تطبيق للهاتف المحمول واختباره.',
'journey.intern3':'تصحيح الأخطاء وإجراء الاختبارات الوظيفية.'

}};
const langButton=$('#language'),translated=$$('[data-i18n]');translated.forEach(el=>el.dataset.enHtml=el.innerHTML);
let language='en';
function setLanguage(next,save=true){
 language=['en','fr','ar'].includes(next)?next:'en';document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
 translated.forEach(el=>{const key=el.dataset.i18n;el.innerHTML=language==='en'?el.dataset.enHtml:(translations[language]?.[key]||el.dataset.enHtml);});
 if(langButton){langButton.textContent=language.toUpperCase();langButton.title='Language: '+({en:'English',fr:'Français',ar:'العربية'}[language]);langButton.setAttribute('aria-label','Change language. Current language: '+language);}
 if(save)try{localStorage.setItem('mm-lang',language)}catch(_){}
}
try{setLanguage(localStorage.getItem('mm-lang')||'en',false)}catch(_){setLanguage('en',false)}
langButton?.addEventListener('click',()=>setLanguage(language==='en'?'fr':language==='fr'?'ar':'en'));

const nav=$('#nav'),menu=$('#menu-toggle');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Open menu');if(menu)menu.textContent='☰';}
menu?.addEventListener('click',()=>{const open=!nav?.classList.contains('open');nav?.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'×':'☰';if(open)nav?.querySelector('a')?.focus();});
$$('#nav a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!e.target.closest('#nav,#menu-toggle'))closeMenu();});
$('#back-top')?.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));

const navLinks=new Map($$('#nav a[href^="#"]').map(a=>[a.getAttribute('href').slice(1),a]));
if('IntersectionObserver'in window){
 const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.removeAttribute('aria-current'));navLinks.get(entry.target.id)?.setAttribute('aria-current','location');}}),{rootMargin:'-30% 0px -60% 0px'});
 ['about','work','stack','journey','credentials'].forEach(id=>{const el=document.getElementById(id);if(el)activeObserver.observe(el);});
}

const terminal=$('#terminal-screen'),terminalForm=$('#terminal-form'),terminalInput=$('#terminal-command'),history=[];let historyIndex=0;
function printLine(value,cls=''){if(!terminal)return;const p=document.createElement('p');p.textContent=value;if(cls)p.className=cls;terminal.append(p);while(terminal.children.length>60)terminal.firstElementChild?.remove();terminal.scrollTop=terminal.scrollHeight;}
const commands={
help:()=>['Commands: help, whoami, ls, skills, projects, certs, date, neofetch, clear, exit'],
whoami:()=>['Mohamed Massous','Cloud Infrastructure Management student · TEK-UP University','Focus: Linux · Cloud · Automation','Location: Ariana, Tunisia'],
ls:()=>['about/  projects/  skills/  certifications/  contact/'],
skills:()=>['Linux · RHEL 9 · SSH · systemd · firewalld','Ansible · Playbooks · Roles · Git','AWS fundamentals · VMware · Virtualization','Docker · Podman · Docker Compose'],
projects:()=>['cloudops-manager/','Next.js · NestJS · PostgreSQL · Prisma · Docker Compose','github.com/MedMassous/cloudops-manager'],
certs:()=>['RHCSA — 2026','Red Hat Ansible certifications — 2026','AWS Certified Cloud Practitioner — 2026'],
date:()=>[new Date().toLocaleString()],
neofetch:()=>['MASSOUS / PORTFOLIO','OS: simulated portfolio shell','Role: Cloud Infrastructure student','Focus: Linux / Cloud / Automation','Status: learning & building'],
sudo:()=>['Permission denied: nice try :)','This is a simulated portfolio terminal, not a real shell.']
};
function runCommand(raw){const cmd=raw.trim();if(!cmd)return;printLine('massous@portfolio:~$ '+cmd,'command-echo');history.push(cmd);historyIndex=history.length;const key=cmd.toLowerCase().split(/\s+/)[0];if(key==='clear'){terminal?.replaceChildren();return;}if(key==='exit'){printLine('There is nowhere to exit. You are already home.');return;}if(commands[key])commands[key]().forEach(line=>printLine(line));else printLine('command not found: '+key+' — type help for available commands','terminal-muted');}
terminalForm?.addEventListener('submit',e=>{e.preventDefault();runCommand(terminalInput?.value||'');if(terminalInput)terminalInput.value='';});
terminalInput?.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();historyIndex=Math.max(0,historyIndex-1);terminalInput.value=history[historyIndex]||'';}if(e.key==='ArrowDown'){e.preventDefault();historyIndex=Math.min(history.length,historyIndex+1);terminalInput.value=history[historyIndex]||'';}});
$$('[data-command]').forEach(b=>b.addEventListener('click',()=>{runCommand(b.dataset.command||'');terminalInput?.focus();}));
$('#terminal-clear')?.addEventListener('click',()=>terminal?.replaceChildren());

const overlay=$('#command-overlay'),dialog=$('.command-box',overlay||document),search=$('#command-search'),palette=$$('.command-results [data-jump]'),empty=$('#command-empty');
let priorFocus=null,activeIndex=0;
const visibleItems=()=>palette.filter(b=>!b.hidden);
function refreshPalette(){const items=visibleItems();items.forEach((b,i)=>{b.classList.toggle('is-active',i===activeIndex);b.setAttribute('aria-pressed',String(i===activeIndex));});if(items.length)items[activeIndex]?.scrollIntoView({block:'nearest'});if(empty)empty.hidden=items.length>0;}
function filterPalette(){const q=(search?.value||'').trim().toLowerCase();palette.forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q));activeIndex=0;refreshPalette();}
function openPalette(){if(!overlay)return;priorFocus=document.activeElement;overlay.classList.add('open');document.body.classList.add('palette-open');overlay.setAttribute('aria-hidden','false');if(search){search.value='';filterPalette();search.focus();}}
function closePalette(){if(!overlay)return;overlay.classList.remove('open');document.body.classList.remove('palette-open');overlay.setAttribute('aria-hidden','true');priorFocus?.focus?.();}
search?.addEventListener('input',filterPalette);
search?.addEventListener('keydown',e=>{const items=visibleItems();if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(items.length)activeIndex=(activeIndex+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;refreshPalette();}if(e.key==='Enter'){e.preventDefault();items[activeIndex]?.click();}});
palette.forEach(b=>b.addEventListener('click',()=>{const target=document.querySelector(b.dataset.jump||'');closePalette();target?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});target?.focus?.({preventScroll:true});}));
overlay?.addEventListener('click',e=>{if(e.target===overlay)closePalette();});
dialog?.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const focusable=$$('input:not([disabled]),button:not([disabled])',dialog).filter(el=>!el.hidden);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();overlay?.classList.contains('open')?closePalette():openPalette();}if(e.key==='Escape'){if(overlay?.classList.contains('open'))closePalette();closeMenu();}});

if(!reduced&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});$$('.section,.project-feature,.project-secondary,.stack-card,.credential').forEach(el=>{el.setAttribute('data-reveal','');observer.observe(el);});}

const art=$('.hero-art');if(art&&!reduced&&matchMedia('(pointer: fine)').matches){art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;art.style.transform='perspective(900px) rotateY('+(x*5)+'deg) rotateX('+(-y*5)+'deg)';});art.addEventListener('pointerleave',()=>art.style.transform='');}

const soundButton=$('#sound');let soundOn=false,audio=null;
function chirp(){if(!soundOn)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audio ||= new Audio();if(audio.state==='suspended')audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(620,audio.currentTime);o.frequency.exponentialRampToValueAtTime(880,audio.currentTime+.07);g.gain.setValueAtTime(.03,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.11);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.12);}catch(_){}}
soundButton?.addEventListener('click',()=>{soundOn=!soundOn;soundButton.setAttribute('aria-pressed',String(soundOn));soundButton.setAttribute('aria-label',soundOn?'Disable sound effects':'Enable sound effects');soundButton.title='Sound effects '+(soundOn?'on':'off');notify('Sound effects '+(soundOn?'enabled':'disabled'));chirp();});

let secret='';document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select,[contenteditable="true"]')||e.metaKey||e.ctrlKey||e.altKey||e.key.length!==1)return;secret=(secret+e.key.toLowerCase()).slice(-7);if(secret==='massous'){notify('Easter egg unlocked · Welcome, operator.');secret='';}});
if(!reduced&&!matchMedia('(max-width: 650px)').matches)setTimeout(()=>notify('Tip: press Ctrl/⌘ + K to navigate'),1800);
})();