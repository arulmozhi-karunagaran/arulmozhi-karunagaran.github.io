(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={name:`Arulmozhi Karunagaran`,short:`Arulmozhi`,initials:`AK`,role:`Senior Software Engineer`,roles:[`AI-Augmented Development`,`Backend · Spring Boot & Node.js`,`Full-Stack · Angular`,`Multi-Tenant SaaS Systems`,`Campus-to-Corporate Mentor`,`Content Creator`],tagline:`I build AI-augmented platforms, and help students make the jump from campus to corporate.`,about:`Senior engineer at TrusTrace, a B2B SaaS platform for supply chain transparency. I work across Spring Boot, Node.js, MongoDB and Angular, and over the last year I moved our SDLC to AI-augmented development: a dev agent used by 80 engineers, AI document extraction in production, and multi-tenant architecture that isolates every customer by design.`,location:``,email:`arulmozhi.aka@gmail.com`,linkedin:`https://www.linkedin.com/in/arulmozhi-k`,github:``,instagram:`https://www.instagram.com/growwith.paviarul/`,instagramHandle:`growwith.paviarul`,youtube:``,resume:`arulmozhi-karunagaran.pdf`,photo:`photos/profile.jpg`,availability:`Open to Senior Engineering Roles`},t=[{prefix:``,value:3,suffix:`+`,label:`Years in production`},{prefix:`~`,value:70,suffix:`%`,label:`Shorter feature cycles`},{prefix:``,value:80,suffix:``,label:`Engineers using my AI agent`},{prefix:`Top `,value:5,suffix:`%`,label:`Company-wide rating, FY2025`}],n=[{icon:`cpu`,title:`AI-Augmented SDLC`,text:`Dev agents and LLM pipelines that write, test and review code in production.`},{icon:`server`,title:`Backend Platforms`,text:`Spring Boot and Node.js services, queues and workers built for peak load.`},{icon:`layers`,title:`Multi-Tenant SaaS`,text:`Tenant isolation enforced at the architecture layer, not in each query.`},{icon:`cloud`,title:`Cloud & Data`,text:`AWS S3/SQS, MongoDB Atlas and Elasticsearch for search and reporting.`},{icon:`users`,title:`Engineering Practice`,text:`PR review standards, production RCAs and backend hiring panels.`},{icon:`mic`,title:`Knowledge Sharing`,text:`Conference talks, Angular sessions and AI workflow coaching.`}],r=[`Java`,`TypeScript`,`JavaScript`,`Spring Boot`,`Node.js`,`Angular`,`MongoDB Atlas`,`Elasticsearch`,`OpenAI API`,`Azure Document Intelligence`,`AWS S3 · SQS`,`ETCD`,`Jenkins`,`Git`,`SonarQube`,`ESLint`,`Pendo`],i=[{period:`Apr 2026 - Present`,title:`Senior Software Engineer`,org:`TrusTrace`,points:[`Built a Dev SDLC Agent that turns a Jira story into code, tests and a PR; ~70% shorter feature cycles across 80 engineers`,`Shipped AI document extraction (Azure Document Intelligence + OpenAI) for 1,000+ certificates per cycle; ~85% higher accuracy than rule-based parsing`,`Migrated self-hosted MongoDB to Atlas with Atlas Search; ~50% lower query latency`,`Moved ingestion to queue-backed workers; ~40% fewer bottlenecks at peak load`]},{period:`Jun 2023 - Mar 2026`,title:`Software Engineer`,org:`TrusTrace`,points:[`Designed platform-wide multi-tenancy in Spring Boot + MongoDB, blocking cross-tenant access by default`,`Built fault-tolerant reporting from Elasticsearch to S3 via SQS with dead-letter queues; zero data loss`,`Added config auto-refresh with ETCD and MongoDB change streams; ~70% less deployment downtime`,`Led the Pendo product-analytics rollout, production RCAs and team PR review standards`]},{period:`Aug 2022 - May 2023`,title:`Software Engineer Intern`,org:`TrusTrace`,points:[`Shipped full-stack features alongside senior engineers`,`Worked in Agile Scrum with Git branching and PR-based reviews`]}],a=[`Rated Outstanding: top 5% company-wide, FY2025`,`Promoted to Senior Software Engineer within 3 years of joining as an intern`,`Introduced structured AI-assisted development to the engineering org`,`Sole backend owner of the platform’s customer data migration module`,`Member of the backend hiring panel`],o=[{title:`Dev SDLC Agent`,text:`Reads a Jira story, writes the code and tests, raises the PR and runs SonarQube and ESLint before review. Used by 80 engineers; ~70% shorter feature cycles.`,tags:[`Node.js`,`OpenAI API`,`GitHub API`,`Jira API`],link:``},{title:`AI Document Extraction`,text:`Transaction-certificate PDFs go through Azure Document Intelligence, then OpenAI with prompts built per document type. 1,000+ documents per cycle, ~85% more accurate than rules.`,tags:[`Spring Boot`,`Node.js`,`Azure DI`,`OpenAI`],link:``},{title:`Multi-Tenancy Architecture`,text:`Query interceptors apply a tenant filter to every CRUD operation, so cross-tenant API access is blocked by the architecture rather than by each developer.`,tags:[`Spring Boot`,`MongoDB`,`Query Interceptors`],link:``}],s={title:`Campus to Corporate`,line:`Workshops, webinars and seminars that get final-year students and job seekers ready for their first tech job.`,stats:[{prefix:``,value:20,suffix:`+`,label:`Colleges visited`},{prefix:``,value:40,suffix:`+`,label:`Sessions run`},{prefix:``,value:5,suffix:`K+`,label:`Students reached`},{prefix:``,value:4,suffix:`K+`,label:`Instagram followers`}],topics:[{icon:`briefcase`,title:`Getting job-ready`,text:`What to learn and build in your final year.`},{icon:`server`,title:`Inside a real job`,text:`How day-to-day engineering work actually looks.`},{icon:`target`,title:`Interview prep`,text:`Technical rounds, projects and HR, done right.`},{icon:`chat`,title:`How hiring has changed`,text:`What interviews test today, and why.`},{icon:`spark`,title:`AI and your career`,text:`How AI is reshaping tech roles, and how to keep up.`},{icon:`file`,title:`Resume & profile`,text:`Resumes, LinkedIn and GitHub that get shortlisted.`}],channel:{by:`Pavi & Arul · Growth Mentors`,line:`Campus to corporate, from an engineer who sits on hiring panels.`,gets:[`Honest placement and interview advice`,`A look inside real tech jobs`,`Where AI is taking the industry`,`Answers to your career questions`]},invite:`Invite me to your college`,inviteSubject:`Campus to Corporate session at our college`},c=[{kind:`Workshop`,tile:`big`,title:`Campus to Corporate`,place:`Erode Sengunthar Engineering College`,year:``,photos:[{src:`photos/esec-2.jpg`},{src:`photos/esec-1.jpg`},{src:`photos/esec-3.jpg`},{src:`photos/esec-4.jpg`},{src:`photos/esec-5.jpg`}]},{kind:`Meetup`,tile:`wide`,title:`Mentoring circle`,place:`Coimbatore`,year:``,photos:[{src:`photos/circle-1.jpg`,pos:`30% 70%`},{src:`photos/circle-2.jpg`}]},{kind:`Workshop`,tile:`small`,title:`Student workshop`,place:``,year:``,photos:[{src:`photos/workshop-1.jpg`}]},{kind:`Webinar`,tile:`small`,title:`Campus to Corporate, online`,place:`Google Meet`,year:``,photos:[{src:`photos/webinar-1.jpg`,fit:`contain`}]},{kind:`Conference`,tile:`wide`,title:`ngIndia`,place:`Gurgaon · Technical delegate`,year:`2024`,photos:[{src:`photos/ngindia-2.jpg`},{src:`photos/ngindia-1.jpg`,pos:`50% 30%`}]},{kind:`Conference`,tile:`wide`,title:`Thoughtworks XConf`,place:`Technical delegate`,year:`2024`,photos:[{src:`photos/xconf-1.jpg`,pos:`50% 45%`},{src:`photos/xconf-2.jpg`,pos:`50% 40%`}]}],l=[{period:`2019 - 2023`,title:`B.E. Electronics & Communication · CGPA 8.8, Distinction`,org:`Bannari Amman Institute of Technology`,note:`Graduated First Class with Distinction, 2023`,photos:[{src:`photos/grad-1.jpg`,pos:`35% 50%`},{src:`photos/grad-2.jpg`,pos:`50% 30%`}]}],u=`
attribute vec3 a; attribute vec3 b; attribute float r;
uniform float uK, uT, uAspect, uScale, uDpr, uOff;
uniform vec2 uRot;
varying float vD; varying float vR;
mat3 rotY(float t){float s=sin(t),k=cos(t);return mat3(k,0.,-s, 0.,1.,0., s,0.,k);}
mat3 rotX(float t){float s=sin(t),k=cos(t);return mat3(1.,0.,0., 0.,k,s, 0.,-s,k);}
void main(){
  float k = smoothstep(0., 1., uK);
  vec3 p = mix(a, b, k);
  // points burst outward mid-transition, then settle into the next shape
  p += vec3(sin(r * 91.), cos(r * 53.), sin(r * 27. + 1.)) * sin(3.14159 * k) * .45;
  p += .02 * vec3(sin(uT + r * 40.), cos(uT * 1.3 + r * 30.), sin(uT * .7 + r * 20.));
  p = rotX(uRot.y) * rotY(uRot.x) * p; // spin, then tilt like a camera looking down
  float z = p.z + 3.4;
  gl_Position = vec4((p.x * uScale * 2.2) / uAspect + uOff * z, p.y * uScale * 2.2, 0., z);
  gl_PointSize = (1.4 + r * 2.4) * uDpr * 3.4 / z;
  vD = clamp(1.4 - (z - 2.4) * .6, 0., 1.);
  vR = r;
}`,d=`
precision mediump float;
uniform float uDim;
uniform vec3 uC1, uC2;
varying float vD; varying float vR;
void main(){
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  float k = smoothstep(.5, .0, d) * (.15 + .85 * vD) * uDim;
  gl_FragColor = vec4(mix(uC1, uC2, vR) * k, k); // premultiplied
}`,f={dark:{c1:[.37,.92,.83],c2:[.66,.55,.98],dim:1},light:{c1:[.06,.46,.43],c2:[.49,.23,.93],dim:.8}},p=4e3,m=Math.PI*2,h=(e=1)=>(Math.random()*2-1)*e,g=e=>(Math.random()+Math.random()+Math.random()-1.5)*e*.8,_=(e,t)=>[e[0]+g(t),e[1]+g(t),e[2]+g(t)],v=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],y=e=>{let t=e.reduce((e,[t])=>e+t,0);return()=>{let n=Math.random()*t;for(let[t,r]of e)if((n-=t)<=0)return r();return e[0][1]()}};function b(e,t,n){let r=[],i=0;for(let t of e)for(let e=1;e<t.length;e++){let n=Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]);r.push([t[e-1],t[e],n]),i+=n}return()=>{let e=Math.random()*i,a=r[0];for(a of r)if((e-=a[2])<=0)break;let[o,s]=a,c=Math.random();return[o[0]+(s[0]-o[0])*c+h(t),o[1]+(s[1]-o[1])*c+h(t),h(n)]}}var x=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r};function S(){let e=e=>e.map(([e,t])=>[(e-511)/400,-(t-512)/400]),t=e([[378,185],[524,474],[422,578],[266,578],[228,660],[136,660]]),n=e([[379,355],[308,498],[449,498]]),r=e([[808,220],[200,790],[200,840],[277,840]]),i=e([[768,318],[880,318],[640,574],[886,822],[763,822],[552,610],[552,822],[456,822],[456,645]]),a=.1,o=b([t,n,r,i].map(e=>[...e,e[0]]),.008,a),s=(e,a)=>x(e,a,t)&&!x(e,a,n)||x(e,a,r)||x(e,a,i);return y([[.55,o],[.45,()=>{for(;;){let e=h(.95),t=h(.85);if(s(e,t))return[e,t,Math.random()<.5?-.1:a]}}]])}var C=()=>b([[[-.42,.42],[-.92,0],[-.42,-.42]],[[.16,.62],[-.16,-.62]],[[.42,.42],[.92,0],[.42,-.42]]],.045,.1);function w(){let e=Array.from({length:16},()=>{let e=h(),t=Math.random()*m,n=Math.sqrt(1-e*e),r=.45+Math.random()*.5;return[Math.cos(t)*n*r,e*r*.85,Math.sin(t)*n*r]}),t=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),n=[];return e.forEach((r,i)=>{let a=e.map((e,n)=>[t(r,e),n]).filter(([,e])=>e!==i).sort((e,t)=>e[0]-t[0]);for(let[,t]of a.slice(0,2))n.push([r,e[t]])}),y([[.35,()=>_(e[Math.random()*e.length|0],.05)],[.65,()=>{let[e,t]=n[Math.random()*n.length|0];return _(v(e,t,Math.random()),.01)}]])}function T(){let e=.68,t=(e,t)=>[(e-t)*Math.SQRT1_2,.34,(e+t)*Math.SQRT1_2],n=[t(e,-.68),t(e,e),t(-.68,e),t(-.68,-.68)],r=n[0],i=(e,t)=>{let n=Math.random()*m;return[Math.cos(n)*.48,e+h(t),Math.sin(n)*.48]};return y([[.26,()=>{let n=t(h(e),h(e));return n[1]+=h(.02),n}],[.16,()=>{let e=Math.random()*4|0;return _(v(n[e],n[(e+1)%4],Math.random()),.012)}],[.22,()=>i(-.26+Math.random()*.58,0)],[.08,()=>i(-.26,.012)],[.03,()=>_([0,.37,0],.035)],[.1,()=>_(v([0,.37,0],r,Math.random()),.01)],[.1,()=>_(v(r,[r[0],-.28,0],Math.random()),.01)],[.07,()=>{let e=Math.random(),t=Math.random()*m;return[r[0]+Math.cos(t)*.07*e,-.28-e*.2,Math.sin(t)*.07*e]}]])}function E(){let e=Math.PI*(3-Math.sqrt(5)),t=Array.from({length:28},(t,n)=>{let r=1-2*(n+.5)/28,i=Math.sqrt(1-r*r),a=e*n;return[Math.cos(a)*i*.95,r*.85,Math.sin(a)*i*.95]}),n=()=>t[Math.random()*t.length|0];return y([[.15,()=>_([0,0,0],.14)],[.25,()=>_(n(),.035)],[.45,()=>_(v([0,0,0],n(),Math.random()**.8),.008)],[.15,()=>{let e=n();return _([e[0]*1.15,e[1]*1.15,e[2]*1.15],.2)}]])}var D=[{make:S,flat:1,tilt:.05},{make:C,flat:1,tilt:.05},{make:w,flat:0,tilt:.3},{make:T,flat:0,tilt:-.5},{make:E,flat:0,tilt:.25}];function O(e,t){let n=e.getContext(`webgl`,{antialias:!1,alpha:!0,powerPreference:`low-power`});if(!n)return;let r=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r},i=n.createProgram();if(n.attachShader(i,r(n.VERTEX_SHADER,u)),n.attachShader(i,r(n.FRAGMENT_SHADER,d)),n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))return;n.useProgram(i);let a=e=>{let t=n.createBuffer();return n.bindBuffer(n.ARRAY_BUFFER,t),n.bufferData(n.ARRAY_BUFFER,e,n.STATIC_DRAW),t},o=D.map(({make:e})=>{let t=e(),n=new Float32Array(p*3);for(let e=0;e<p;e++)n.set(t(),e*3);return a(n)}),s=new Float32Array(p);for(let e=0;e<p;e++)s[e]=Math.random();let c=a(s),l=n.getAttribLocation(i,`a`),h=n.getAttribLocation(i,`b`),g=n.getAttribLocation(i,`r`),_=(e,t,r)=>{n.bindBuffer(n.ARRAY_BUFFER,t),n.enableVertexAttribArray(e),n.vertexAttribPointer(e,r,n.FLOAT,!1,0,0)};_(g,c,1);let v=-1,y=e=>n.getUniformLocation(i,e),b={k:y(`uK`),t:y(`uT`),aspect:y(`uAspect`),scale:y(`uScale`),dpr:y(`uDpr`),off:y(`uOff`),rot:y(`uRot`),dim:y(`uDim`),c1:y(`uC1`),c2:y(`uC2`)};n.enable(n.BLEND),n.clearColor(0,0,0,0);let x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=0,C=0,w=1,T=()=>{w=Math.min(devicePixelRatio||1,1.75),S=innerWidth,C=innerHeight,e.width=Math.round(S*w),e.height=Math.round(C*w),n.viewport(0,0,e.width,e.height)};T(),addEventListener(`resize`,T);let E={x:0,y:0},O={x:0,y:.1};addEventListener(`pointermove`,e=>{E.x=(e.clientX/S-.5)*.8,E.y=(e.clientY/C-.5)*.5},{passive:!0});let k=t.map(e=>document.querySelector(e)).filter(e=>!!e),A=()=>{let e=scrollY+C*.6,t=[0,...k.map(e=>e.getBoundingClientRect().top+scrollY)],n=0;for(;n<t.length-1&&e>=t[n+1];)n++;if(n===t.length-1)return n;let r=(e-t[n])/(t[n+1]-t[n]);return n+Math.min(1,Math.max(0,(r-.65)/.35))},j=0,M=0,N=!0,P=performance.now();document.addEventListener(`visibilitychange`,()=>{N=!document.hidden,P=performance.now(),N&&requestAnimationFrame(I)});let F=performance.now();function I(e){if(!N)return;let t=x?0:(e-F)/1e3,r=Math.min(.05,(e-P)/1e3);P=e;let i=Math.min(A(),D.length-1);j=x?i:j+(i-j)*.06;let a=Math.min(Math.floor(j),D.length-2),s=j-a;a!==v&&(_(l,o[a],3),_(h,o[a+1],3),v=a);let c=e=>D[a][e]+(D[a+1][e]-D[a][e])*Math.min(1,s),u=c(`flat`);x||(M+=r*.15*(1-u),M+=(Math.round(M/m)*m-M)*.04*u);let d=x?1:.05;O.x+=(E.x+M+Math.sin(t*.6)*.35*u-O.x)*d,O.y+=(E.y+c(`tilt`)-O.y)*d;let g=S>=1024,y=Math.min(1,scrollY/C),T=document.documentElement.dataset.theme===`light`,k=T?f.light:f.dark;n.clear(n.COLOR_BUFFER_BIT),n.blendFunc(n.ONE,T?n.ONE_MINUS_SRC_ALPHA:n.ONE),n.uniform3fv(b.c1,k.c1),n.uniform3fv(b.c2,k.c2),n.uniform1f(b.k,s),n.uniform1f(b.t,t),n.uniform1f(b.aspect,S/C),n.uniform1f(b.scale,g?1:Math.min(1,S/C*1.25)),n.uniform1f(b.dpr,w),n.uniform1f(b.off,g?.42*(1-y*.4):0),n.uniform2f(b.rot,O.x,O.y),n.uniform1f(b.dim,k.dim*(g?1:.5)*(1-y*.55)),n.drawArrays(n.POINTS,0,p),x||requestAnimationFrame(I)}requestAnimationFrame(I),x&&(addEventListener(`scroll`,()=>requestAnimationFrame(I),{passive:!0}),addEventListener(`themechange`,()=>requestAnimationFrame(I)))}var k={briefcase:`<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>`,target:`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>`,spark:`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>`,chat:`<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>`,file:`<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>`,cap:`<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6"/>`,ig:`<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>`,yt:`<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>`,x:`<path d="M6 6l12 12M18 6 6 18"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,moon:`<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>`,server:`<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>`,cloud:`<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>`,layers:`<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>`,cpu:`<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>`,mic:`<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>`,users:`<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>`,arrow:`<path d="M7 17 17 7M8 7h9v9"/>`,mail:`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,in:`<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>`,gh:`<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.4 6-6.6a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C5.9 1.7 4.8 2 4.8 2a4.7 4.7 0 0 0-.1 3.6A5 5 0 0 0 3.3 9.2c0 5.2 3 6.3 6 6.6a3 3 0 0 0-.9 2.4V21"/>`,pin:`<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>`,doc:`<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>`},A=(e,t=`size-5`)=>`<svg class="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k[e]}</svg>`,j=(e,t)=>`<p class="reveal mb-3 font-mono text-xs tracking-[.25em] text-accent uppercase">${e} / ${t}</p>`,M=e=>`
  <div class="reveal p-6 text-center sm:p-8">
    <p class="font-display text-3xl font-semibold sm:text-4xl"><span class="text-mute">${e.prefix}</span><span data-count="${e.value}">0</span><span class="text-accent">${e.suffix}</span></p>
    <p class="mt-1 text-xs tracking-wide text-mute uppercase">${e.label}</p>
  </div>`,N=[{href:e.linkedin,label:`LinkedIn`,icon:`in`},{href:e.github,label:`GitHub`,icon:`gh`},{href:e.instagram,label:`Instagram`,icon:`ig`},{href:e.youtube,label:`YouTube`,icon:`yt`}].filter(e=>e.href),P=`mailto:${e.email}?subject=${encodeURIComponent(s.inviteSubject)}`,F=e=>`<div class="ph absolute inset-0 grid place-items-center">${A(`mic`,`size-10 text-ink/25`)}<span class="sr-only">${e}</span></div>`,I=(e=`h-8 w-auto`)=>`<svg class="${e}" viewBox="130 180 760 665" fill="currentColor" fill-rule="evenodd" aria-hidden="true">
    <path d="M378 185 524 474 422 578H266l-38 82h-92ZM379 355l-71 143h141Z"/>
    <path d="M808 220 200 790v50h77Z"/>
    <path d="M768 318h112L640 574l246 248H763L552 610v212h-96V645Z"/>
  </svg>`,L=document.querySelector(`#app`);L.innerHTML=`
<canvas id="gl" class="pointer-events-none fixed inset-0 -z-10 size-full" aria-hidden="true"></canvas>
<div class="grain pointer-events-none fixed inset-0 -z-10" aria-hidden="true"></div>

<header id="nav" class="fixed inset-x-0 top-0 z-40 transition-all duration-300">
  <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
    <a href="#top" class="text-ink transition hover:text-accent" aria-label="${e.name}, back to top">${I()}</a>
    <div class="flex items-center gap-3">
      <div class="hidden items-center gap-8 pr-2 text-sm text-mute md:flex">
        <a href="#about" class="link">About</a><a href="#work" class="link">Work</a>
        <a href="#projects" class="link">Projects</a><a href="#talks" class="link">Mentoring</a>
        <a href="#contact" class="btn-ghost">Let's talk</a>
      </div>
      <a href="#contact" class="btn-ghost md:hidden">Contact</a>
      <button id="theme" class="icon-btn size-10" type="button"></button>
    </div>
  </nav>
</header>

<main id="top">
  <section class="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6">
    <p class="reveal mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-ink/[.03] px-3 py-1 text-xs text-mute">
      <span class="relative flex size-2"><span class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60"></span><span class="relative inline-flex size-2 rounded-full bg-accent"></span></span>
      ${e.availability}
    </p>
    <h1 class="reveal font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl">
      ${e.name.split(` `).join(`<br />`)}<span class="text-accent">.</span>
    </h1>
    <p class="reveal mt-4 font-display text-2xl text-mute sm:text-3xl">${e.role}</p>
    <p class="reveal mt-6 h-7 font-mono text-sm text-accent sm:text-base">&gt; <span id="typed"></span><span class="caret">_</span></p>
    <p class="reveal mt-6 max-w-md text-mute">${e.tagline}</p>
    <div class="reveal mt-10 flex flex-wrap gap-3">
      <a href="#work" class="btn">View work ${A(`arrow`,`size-4`)}</a>
      <a href="${e.resume}" class="btn-ghost" download>${A(`doc`,`size-4`)} Resume</a>
    </div>
    <a href="#about" class="scroll-hint absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block" aria-label="Scroll down"><span></span></a>
  </section>

  <section class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="glass grid grid-cols-2 divide-line overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x">
      ${t.map(M).join(``)}
    </div>
  </section>

  <section id="about" class="mx-auto grid max-w-6xl items-center gap-12 px-4 py-28 sm:px-6 md:grid-cols-[1fr_1.2fr]">
    <div class="reveal tilt relative mx-auto aspect-[4/5] w-full max-w-sm" data-tilt>
      <div class="tilt-inner glass relative size-full overflow-hidden rounded-3xl">
        <img src="${e.photo}" alt="${e.name}" class="absolute inset-0 size-full object-cover" loading="lazy" data-fallback="avatar" />
        ${e.location?`<div class="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-xl bg-black/50 px-3 py-2 text-xs backdrop-blur" style="transform:translateZ(40px)">
          ${A(`pin`,`size-4 text-accent`)} ${e.location}
        </div>`:``}
      </div>
    </div>
    <div>
      ${j(`01`,`About`)}
      <h2 class="reveal font-display text-3xl font-semibold tracking-tight sm:text-4xl">Builder. Architect. <span class="text-grad">Mentor.</span></h2>
      <p class="reveal mt-5 leading-relaxed text-mute">${e.about}</p>
      <div class="mt-8 grid gap-3 sm:grid-cols-2">
        ${n.map(e=>`
          <div class="reveal tilt" data-tilt><div class="tilt-inner glass flex gap-3 rounded-xl p-4">
            <span class="text-accent">${A(e.icon)}</span>
            <div><p class="text-sm font-medium">${e.title}</p><p class="mt-0.5 text-xs text-mute">${e.text}</p></div>
          </div></div>`).join(``)}
      </div>
    </div>
  </section>

  <section class="overflow-hidden border-y border-line py-6" aria-label="Tech stack">
    <div class="marquee flex w-max gap-10 font-mono text-sm text-mute">
      ${[...r,...r].map(e=>`<span class="flex items-center gap-10">${e}<span class="text-accent">◆</span></span>`).join(``)}
    </div>
  </section>

  <section id="work" class="mx-auto max-w-6xl px-4 py-28 sm:px-6">
    ${j(`02`,`Experience`)}
    <h2 class="reveal mb-14 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Where I've built.</h2>
    <ol class="relative ml-2 border-l border-line">
      ${i.map(e=>`
        <li class="reveal relative pb-12 pl-8 last:pb-0">
          <span class="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-accent shadow-[0_0_16px] shadow-accent"></span>
          <p class="font-mono text-xs text-mute">${e.period}</p>
          <h3 class="mt-1 text-xl font-medium">${e.title} <span class="text-mute">· ${e.org}</span></h3>
          <ul class="mt-3 space-y-1 text-sm text-mute">${e.points.map(e=>`<li>- ${e}</li>`).join(``)}</ul>
        </li>`).join(``)}
    </ol>
    <div class="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      ${a.map(e=>`
        <div class="reveal glass flex items-start gap-3 rounded-xl px-4 py-3 text-sm">
          <span class="mt-0.5 text-accent">◆</span><span>${e}</span>
        </div>`).join(``)}
    </div>
    ${l.map(e=>`
      <div class="reveal glass mt-14 grid items-center gap-6 overflow-hidden rounded-2xl p-4 sm:grid-cols-[1fr_1.4fr] sm:p-5">
        <div class="grid grid-cols-[1.6fr_1fr] gap-3">
          ${e.photos.map(t=>`
            <button type="button" class="group relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-xl border border-line first:aspect-auto" data-view="${t.src}" aria-label="View photo larger">
              <img src="${t.src}" alt="Graduation, ${e.org}" loading="lazy" draggable="false" class="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" style="object-position:${t.pos??`50% 50%`}" data-fallback="talk" />
            </button>`).join(``)}
        </div>
        <div class="sm:pr-4">
          <p class="font-mono text-xs tracking-[.2em] text-accent uppercase">Education · ${e.period}</p>
          <h3 class="mt-3 text-lg font-medium">${e.title}</h3>
          <p class="mt-1 text-sm text-mute">${e.org}</p>
          <p class="mt-4 flex items-center gap-2 text-sm">${A(`cap`,`size-4 text-accent`)} ${e.note}</p>
        </div>
      </div>`).join(``)}
  </section>

  <section id="projects" class="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
    ${j(`03`,`Projects`)}
    <h2 class="reveal mb-14 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Selected work.</h2>
    <div class="grid gap-5 md:grid-cols-3">
      ${o.map((e,t)=>`
        <div class="reveal tilt" data-tilt style="transition-delay:${t*80}ms">
          <${e.link?`a href="${e.link}" target="_blank" rel="noopener"`:`div`} class="tilt-inner glass card-glow group flex h-full flex-col rounded-2xl p-6">
            <div class="flex items-center justify-between" style="transform:translateZ(30px)">
              <span class="font-mono text-xs text-mute">0${t+1}</span>
              ${e.link?`<span class="text-mute transition group-hover:text-accent">${A(`arrow`,`size-4`)}</span>`:``}
            </div>
            <h3 class="mt-10 text-lg font-medium" style="transform:translateZ(40px)">${e.title}</h3>
            <p class="mt-2 flex-1 text-sm text-mute">${e.text}</p>
            <div class="mt-6 flex flex-wrap gap-2">${e.tags.map(e=>`<span class="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-mute">${e}</span>`).join(``)}</div>
          </${e.link?`a`:`div`}>
        </div>`).join(``)}
    </div>
  </section>

  <section id="talks" class="overflow-hidden py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      ${j(`04`,`Mentoring`)}
      <h2 class="reveal font-display text-3xl font-semibold tracking-tight sm:text-4xl">Campus to <span class="text-grad">corporate.</span></h2>
      <p class="reveal mt-3 max-w-lg text-mute">${s.line}</p>

      <div class="glass mt-12 grid grid-cols-2 divide-line overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x">
        ${s.stats.map(M).join(``)}
      </div>

      <div class="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div class="grid gap-3 sm:grid-cols-2">
          ${s.topics.map(e=>`
            <div class="reveal tilt" data-tilt><div class="tilt-inner glass flex h-full gap-3 rounded-xl p-4">
              <span class="text-accent">${A(e.icon)}</span>
              <div><p class="text-sm font-medium">${e.title}</p><p class="mt-0.5 text-xs text-mute">${e.text}</p></div>
            </div></div>`).join(``)}
        </div>
        <div class="reveal glass relative flex flex-col overflow-hidden rounded-2xl p-6">
          <div class="glow pointer-events-none absolute -top-24 -right-16 size-56 rounded-full"></div>
          <p class="relative font-mono text-xs tracking-[.2em] text-accent uppercase">Follow along</p>
          ${e.instagram?`<a href="${e.instagram}" target="_blank" rel="noopener" class="relative mt-3 flex w-fit items-center gap-2 text-sm text-ink transition hover:text-accent">${A(`ig`,`size-4 text-accent`)} @${e.instagramHandle}<span class="text-mute">· ${s.channel.by}</span></a>`:``}
          <p class="relative mt-3 font-display text-xl font-semibold">${s.channel.line}</p>
          <ul class="relative mt-4 flex-1 space-y-2 text-sm text-mute">
            ${s.channel.gets.map(e=>`<li class="flex gap-2"><span class="text-accent">◆</span>${e}</li>`).join(``)}
          </ul>
          <div class="relative mt-6 flex flex-wrap gap-3">
            <a href="${P}" class="btn">${A(`cap`,`size-4`)} ${s.invite}</a>
            ${e.instagram?`<a href="${e.instagram}" target="_blank" rel="noopener" class="btn-ghost">${A(`ig`,`size-4`)} Follow on Instagram</a>`:``}
            ${e.youtube?`<a href="${e.youtube}" target="_blank" rel="noopener" class="btn-ghost">${A(`yt`,`size-4`)} YouTube</a>`:``}
          </div>
        </div>
      </div>

      <p class="reveal mt-20 font-display text-xl font-semibold">Events</p>
      <p class="reveal mt-1 text-sm text-mute">Sessions I've run and conferences I've joined.</p>
      <div class="bento mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        ${c.map((e,t)=>`
          <article class="ev-tile reveal ${e.tile===`big`?`col-span-2 row-span-2`:e.tile===`wide`?`col-span-2`:``}" style="transition-delay:${t%4*70}ms">
            <div class="ev-photos ${e.tile===`big`&&e.photos.length>2?`ev-photos-feature`:``}">
              ${e.photos.map(t=>`
                <div class="ev-photo ${t.fit===`contain`?`ev-photo-contain`:``}"><img src="${t.src}" alt="${e.title}${e.place?`, ${e.place}`:``}" loading="lazy" draggable="false" style="object-position:${t.pos??`50% 50%`}" data-fallback="talk" /></div>`).join(``)}
            </div>
            <div class="ev-cap">
              <span class="font-mono text-[10px] tracking-[.18em] text-white/70 uppercase">${e.kind}${e.year?` · ${e.year}`:``}</span>
              <h3 class="mt-1 font-medium text-white ${e.tile===`big`?`text-lg sm:text-xl`:`text-sm sm:text-base`}">${e.title}</h3>
              ${e.place?`<p class="text-xs text-white/70">${e.place}</p>`:``}
            </div>
          </article>`).join(``)}
      </div>
    </div>
  </section>

  <section id="contact" class="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
    <!-- no blur here, so the mentor-hub particles show faintly behind the card -->
    <div class="reveal glass relative overflow-hidden rounded-3xl px-6 py-16 text-center backdrop-blur-none sm:px-12 sm:py-24">
      <div class="glow pointer-events-none absolute -top-32 left-1/2 size-80 -translate-x-1/2 rounded-full"></div>
      ${j(`05`,`Contact`)}
      <h2 class="relative font-display text-4xl font-semibold tracking-tight sm:text-6xl">Let's build <span class="text-grad">something.</span></h2>
      <p class="relative mx-auto mt-4 max-w-md text-mute">Senior roles, a session at your college, or a chat about AI-augmented engineering. My inbox is open.</p>
      <a href="mailto:${e.email}" class="btn relative mt-10">${A(`mail`,`size-4`)} ${e.email}</a>
      <div class="relative mt-8 flex justify-center gap-3">
        ${N.map(e=>`<a href="${e.href}" target="_blank" rel="noopener" class="icon-btn" aria-label="${e.label}">${A(e.icon)}</a>`).join(``)}
        <a href="${e.resume}" download class="icon-btn" aria-label="Resume">${A(`doc`)}</a>
      </div>
    </div>
  </section>
</main>

<footer class="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 pb-10 text-xs text-mute sm:px-6">
  <span>© ${new Date().getFullYear()} ${e.name}</span>
  <a href="#top" class="link">Back to top ↑</a>
</footer>

<dialog id="photo-view" class="photo-view">
  <button type="button" class="icon-btn absolute top-4 right-4 border-white/20 text-white/80" data-close aria-label="Close">${A(`x`)}</button>
  <img src="" alt="" class="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain" />
</dialog>
`,O(document.querySelector(`#gl`),[`#work`,`#projects`,`#talks`,`#contact`]);var R=matchMedia(`(prefers-reduced-motion: reduce)`).matches;document.querySelectorAll(`img[data-fallback]`).forEach(t=>{let n=()=>{t.outerHTML=t.dataset.fallback===`avatar`?`<div class="ph absolute inset-0 grid place-items-center font-display text-7xl font-semibold text-ink/20">${e.initials}</div>`:F(t.alt)};t.complete&&!t.naturalWidth?n():t.addEventListener(`error`,n,{once:!0})});var z=document.querySelector(`#theme`),B=document.querySelector(`meta[name="theme-color"]`),V=e=>{e?document.documentElement.dataset.theme=`light`:delete document.documentElement.dataset.theme,z.innerHTML=A(e?`moon`:`sun`,`size-[18px]`),z.setAttribute(`aria-label`,`Switch to ${e?`dark`:`light`} theme`),B.content=e?`#f5f6fa`:`#06070b`};V(document.documentElement.dataset.theme===`light`),z.addEventListener(`click`,()=>{let e=document.documentElement.dataset.theme!==`light`;V(e);try{localStorage.setItem(`theme`,e?`light`:`dark`)}catch{}dispatchEvent(new Event(`themechange`))});var H=document.querySelector(`#nav`),U=()=>H.classList.toggle(`nav-solid`,scrollY>20);addEventListener(`scroll`,U,{passive:!0}),U();var W=document.querySelector(`#typed`);if(R)W.textContent=e.roles[0];else{let t=0,n=0,r=!1,i=()=>{let a=e.roles[t];n+=r?-1:1,W.textContent=a.slice(0,n);let o=r?35:70;!r&&n===a.length?(r=!0,o=1600):r&&n===0&&(r=!1,t=(t+1)%e.roles.length,o=300),setTimeout(i,o)};i()}var G=e=>{let t=Number(e.dataset.count),n=performance.now(),r=i=>{let a=Math.min(1,(i-n)/1400),o=1-(1-a)**3;e.textContent=Math.round(t*o).toLocaleString(),a<1&&requestAnimationFrame(r)};R?e.textContent=t.toLocaleString():requestAnimationFrame(r)},K=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t.target.classList.add(`in`),t.target.querySelectorAll(`[data-count]`).forEach(G),K.unobserve(t.target))},{threshold:.15,rootMargin:`0px 0px -40px 0px`});document.querySelectorAll(`.reveal`).forEach(e=>K.observe(e)),!R&&matchMedia(`(hover: hover)`).matches&&document.querySelectorAll(`[data-tilt]`).forEach(e=>{let t=e.querySelector(`.tilt-inner`);e.addEventListener(`pointermove`,n=>{let r=e.getBoundingClientRect(),i=(n.clientX-r.left)/r.width-.5,a=(n.clientY-r.top)/r.height-.5;t.style.transform=`rotateY(${i*14}deg) rotateX(${-a*14}deg)`,t.style.setProperty(`--mx`,`${(i+.5)*100}%`),t.style.setProperty(`--my`,`${(a+.5)*100}%`)}),e.addEventListener(`pointerleave`,()=>{t.style.transform=``})});var q=document.querySelector(`#photo-view`),J=q.querySelector(`img`);document.querySelectorAll(`[data-view]`).forEach(e=>e.addEventListener(`click`,()=>{J.src=e.dataset.view,J.alt=e.querySelector(`img`)?.alt??``,q.showModal()})),q.addEventListener(`click`,e=>{(e.target===q||e.target.closest(`[data-close]`))&&q.close()});