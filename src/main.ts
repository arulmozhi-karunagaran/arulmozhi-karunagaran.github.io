import './style.css'
import { profile, stats, expertise, stack, experience, achievements, projects, mentoring, events, education, type IconName } from './content'
import { startScene } from './scene'

const icons: Record<IconName | 'arrow' | 'mail' | 'in' | 'gh' | 'ig' | 'yt' | 'pin' | 'doc' | 'x' | 'sun' | 'moon', string> = {
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  gh: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.4 6-6.6a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C5.9 1.7 4.8 2 4.8 2a4.7 4.7 0 0 0-.1 3.6A5 5 0 0 0 3.3 9.2c0 5.2 3 6.3 6 6.6a3 3 0 0 0-.9 2.4V21"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
}
const icon = (n: keyof typeof icons, cls = 'size-5') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`

const label = (n: string, t: string) =>
  `<p class="reveal mb-3 font-mono text-xs tracking-[.25em] text-accent uppercase">${n} / ${t}</p>`

const statCell = (s: { prefix: string; value: number; suffix: string; label: string }) => `
  <div class="reveal p-6 text-center sm:p-8">
    <p class="font-display text-3xl font-semibold sm:text-4xl"><span class="text-mute">${s.prefix}</span><span data-count="${s.value}">0</span><span class="text-accent">${s.suffix}</span></p>
    <p class="mt-1 text-xs tracking-wide text-mute uppercase">${s.label}</p>
  </div>`

// social links with an empty URL in content.ts are left out
const socials = [
  { href: profile.linkedin, label: 'LinkedIn', icon: 'in' as const },
  { href: profile.github, label: 'GitHub', icon: 'gh' as const },
  { href: profile.instagram, label: 'Instagram', icon: 'ig' as const },
  { href: profile.youtube, label: 'YouTube', icon: 'yt' as const },
].filter((s) => s.href)

const inviteHref = `mailto:${profile.email}?subject=${encodeURIComponent(mentoring.inviteSubject)}`

const placeholder = (title: string) =>
  `<div class="ph absolute inset-0 grid place-items-center">${icon('mic', 'size-10 text-ink/25')}<span class="sr-only">${title}</span></div>`

// AK monogram, traced from the logo artwork (1024px canvas, cropped to the mark)
const logo = (cls = 'h-8 w-auto') =>
  `<svg class="${cls}" viewBox="130 180 760 665" fill="currentColor" fill-rule="evenodd" aria-hidden="true">
    <path d="M378 185 524 474 422 578H266l-38 82h-92ZM379 355l-71 143h141Z"/>
    <path d="M808 220 200 790v50h77Z"/>
    <path d="M768 318h112L640 574l246 248H763L552 610v212h-96V645Z"/>
  </svg>`

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
<canvas id="gl" class="pointer-events-none fixed inset-0 -z-10 size-full" aria-hidden="true"></canvas>
<div class="grain pointer-events-none fixed inset-0 -z-10" aria-hidden="true"></div>

<header id="nav" class="fixed inset-x-0 top-0 z-40 transition-all duration-300">
  <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
    <a href="#top" class="text-ink transition hover:text-accent" aria-label="${profile.name}, back to top">${logo()}</a>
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
      ${profile.availability}
    </p>
    <h1 class="reveal font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl">
      ${profile.name.split(" ").join("<br />")}<span class="text-accent">.</span>
    </h1>
    <p class="reveal mt-4 font-display text-2xl text-mute sm:text-3xl">${profile.role}</p>
    <p class="reveal mt-6 h-7 font-mono text-sm text-accent sm:text-base">&gt; <span id="typed"></span><span class="caret">_</span></p>
    <p class="reveal mt-6 max-w-md text-mute">${profile.tagline}</p>
    <div class="reveal mt-10 flex flex-wrap gap-3">
      <a href="#work" class="btn">View work ${icon('arrow', 'size-4')}</a>
      <a href="${profile.resume}" class="btn-ghost" download>${icon('doc', 'size-4')} Resume</a>
    </div>
    <a href="#about" class="scroll-hint absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block" aria-label="Scroll down"><span></span></a>
  </section>

  <section class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="glass grid grid-cols-2 divide-line overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x">
      ${stats.map(statCell).join('')}
    </div>
  </section>

  <section id="about" class="mx-auto grid max-w-6xl items-center gap-12 px-4 py-28 sm:px-6 md:grid-cols-[1fr_1.2fr]">
    <div class="reveal tilt relative mx-auto aspect-[4/5] w-full max-w-sm" data-tilt>
      <div class="tilt-inner glass relative size-full overflow-hidden rounded-3xl">
        <img src="${profile.photo}" alt="${profile.name}" class="absolute inset-0 size-full object-cover" loading="lazy" data-fallback="avatar" />
        ${profile.location ? `<div class="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-xl bg-black/50 px-3 py-2 text-xs backdrop-blur" style="transform:translateZ(40px)">
          ${icon('pin', 'size-4 text-accent')} ${profile.location}
        </div>` : ''}
      </div>
    </div>
    <div>
      ${label('01', 'About')}
      <h2 class="reveal font-display text-3xl font-semibold tracking-tight sm:text-4xl">Builder. Architect. <span class="text-grad">Mentor.</span></h2>
      <p class="reveal mt-5 leading-relaxed text-mute">${profile.about}</p>
      <div class="mt-8 grid gap-3 sm:grid-cols-2">
        ${expertise.map((e) => `
          <div class="reveal tilt" data-tilt><div class="tilt-inner glass flex gap-3 rounded-xl p-4">
            <span class="text-accent">${icon(e.icon)}</span>
            <div><p class="text-sm font-medium">${e.title}</p><p class="mt-0.5 text-xs text-mute">${e.text}</p></div>
          </div></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="overflow-hidden border-y border-line py-6" aria-label="Tech stack">
    <div class="marquee flex w-max gap-10 font-mono text-sm text-mute">
      ${[...stack, ...stack].map((s) => `<span class="flex items-center gap-10">${s}<span class="text-accent">◆</span></span>`).join('')}
    </div>
  </section>

  <section id="work" class="mx-auto max-w-6xl px-4 py-28 sm:px-6">
    ${label('02', 'Experience')}
    <h2 class="reveal mb-14 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Where I've built.</h2>
    <ol class="relative ml-2 border-l border-line">
      ${experience.map((x) => `
        <li class="reveal relative pb-12 pl-8 last:pb-0">
          <span class="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-accent shadow-[0_0_16px] shadow-accent"></span>
          <p class="font-mono text-xs text-mute">${x.period}</p>
          <h3 class="mt-1 text-xl font-medium">${x.title} <span class="text-mute">· ${x.org}</span></h3>
          <ul class="mt-3 space-y-1 text-sm text-mute">${x.points.map((p) => `<li>- ${p}</li>`).join('')}</ul>
        </li>`).join('')}
    </ol>
    <div class="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      ${achievements.map((a) => `
        <div class="reveal glass flex items-start gap-3 rounded-xl px-4 py-3 text-sm">
          <span class="mt-0.5 text-accent">◆</span><span>${a}</span>
        </div>`).join('')}
    </div>
    ${education.map((e) => `
      <div class="reveal glass mt-14 grid items-center gap-6 overflow-hidden rounded-2xl p-4 sm:grid-cols-[1fr_1.4fr] sm:p-5">
        <div class="grid grid-cols-[1.6fr_1fr] gap-3">
          ${e.photos.map((ph) => `
            <button type="button" class="group relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-xl border border-line first:aspect-auto" data-view="${ph.src}" aria-label="View photo larger">
              <img src="${ph.src}" alt="Graduation, ${e.org}" loading="lazy" draggable="false" class="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" style="object-position:${ph.pos ?? '50% 50%'}" data-fallback="talk" />
            </button>`).join('')}
        </div>
        <div class="sm:pr-4">
          <p class="font-mono text-xs tracking-[.2em] text-accent uppercase">Education · ${e.period}</p>
          <h3 class="mt-3 text-lg font-medium">${e.title}</h3>
          <p class="mt-1 text-sm text-mute">${e.org}</p>
          <p class="mt-4 flex items-center gap-2 text-sm">${icon('cap', 'size-4 text-accent')} ${e.note}</p>
        </div>
      </div>`).join('')}
  </section>

  <section id="projects" class="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
    ${label('03', 'Projects')}
    <h2 class="reveal mb-14 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Selected work.</h2>
    <div class="grid gap-5 md:grid-cols-3">
      ${projects.map((p, i) => `
        <div class="reveal tilt" data-tilt style="transition-delay:${i * 80}ms">
          <${p.link ? `a href="${p.link}" target="_blank" rel="noopener"` : 'div'} class="tilt-inner glass card-glow group flex h-full flex-col rounded-2xl p-6">
            <div class="flex items-center justify-between" style="transform:translateZ(30px)">
              <span class="font-mono text-xs text-mute">0${i + 1}</span>
              ${p.link ? `<span class="text-mute transition group-hover:text-accent">${icon('arrow', 'size-4')}</span>` : ''}
            </div>
            <h3 class="mt-10 text-lg font-medium" style="transform:translateZ(40px)">${p.title}</h3>
            <p class="mt-2 flex-1 text-sm text-mute">${p.text}</p>
            <div class="mt-6 flex flex-wrap gap-2">${p.tags.map((t) => `<span class="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-mute">${t}</span>`).join('')}</div>
          </${p.link ? 'a' : 'div'}>
        </div>`).join('')}
    </div>
  </section>

  <section id="talks" class="overflow-hidden py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      ${label('04', 'Mentoring')}
      <h2 class="reveal font-display text-3xl font-semibold tracking-tight sm:text-4xl">Campus to <span class="text-grad">corporate.</span></h2>
      <p class="reveal mt-3 max-w-lg text-mute">${mentoring.line}</p>

      <div class="glass mt-12 grid grid-cols-2 divide-line overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x">
        ${mentoring.stats.map(statCell).join('')}
      </div>

      <div class="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div class="grid gap-3 sm:grid-cols-2">
          ${mentoring.topics.map((t) => `
            <div class="reveal tilt" data-tilt><div class="tilt-inner glass flex h-full gap-3 rounded-xl p-4">
              <span class="text-accent">${icon(t.icon)}</span>
              <div><p class="text-sm font-medium">${t.title}</p><p class="mt-0.5 text-xs text-mute">${t.text}</p></div>
            </div></div>`).join('')}
        </div>
        <div class="reveal glass relative flex flex-col overflow-hidden rounded-2xl p-6">
          <div class="glow pointer-events-none absolute -top-24 -right-16 size-56 rounded-full"></div>
          <p class="relative font-mono text-xs tracking-[.2em] text-accent uppercase">Follow along</p>
          ${profile.instagram ? `<a href="${profile.instagram}" target="_blank" rel="noopener" class="relative mt-3 flex w-fit items-center gap-2 text-sm text-ink transition hover:text-accent">${icon('ig', 'size-4 text-accent')} @${profile.instagramHandle}</a>
          <p class="relative mt-0.5 pl-6 text-xs text-mute">${mentoring.channel.by}</p>` : ''}
          <p class="relative mt-3 font-display text-xl font-semibold">${mentoring.channel.line}</p>
          <ul class="relative mt-4 flex-1 space-y-2 text-sm text-mute">
            ${mentoring.channel.gets.map((g) => `<li class="flex gap-2"><span class="text-accent">◆</span>${g}</li>`).join('')}
          </ul>
          <div class="relative mt-6 flex flex-wrap gap-3">
            <a href="${inviteHref}" class="btn">${icon('cap', 'size-4')} ${mentoring.invite}</a>
            ${profile.instagram ? `<a href="${profile.instagram}" target="_blank" rel="noopener" class="btn-ghost">${icon('ig', 'size-4')} Follow on Instagram</a>` : ''}
            ${profile.youtube ? `<a href="${profile.youtube}" target="_blank" rel="noopener" class="btn-ghost">${icon('yt', 'size-4')} YouTube</a>` : ''}
          </div>
        </div>
      </div>

      <p class="reveal mt-20 font-display text-xl font-semibold">Events</p>
      <p class="reveal mt-1 text-sm text-mute">Sessions I've run and conferences I've joined.</p>
      <div class="bento mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        ${events.map((ev, i) => `
          <article class="ev-tile reveal ${ev.tile === 'big' ? 'col-span-2 row-span-2' : ev.tile === 'wide' ? 'col-span-2' : ''}" style="transition-delay:${(i % 4) * 70}ms">
            <div class="ev-photos ${ev.tile === 'big' && ev.photos.length > 2 ? 'ev-photos-feature' : ''}">
              ${ev.photos.map((ph) => `
                <div class="ev-photo ${ph.fit === 'contain' ? 'ev-photo-contain' : ''}"><img src="${ph.src}" alt="${ev.title}${ev.place ? `, ${ev.place}` : ''}" loading="lazy" draggable="false" style="object-position:${ph.pos ?? '50% 50%'}" data-fallback="talk" /></div>`).join('')}
            </div>
            <div class="ev-cap">
              <span class="font-mono text-[10px] tracking-[.18em] text-white/70 uppercase">${ev.kind}${ev.year ? ` · ${ev.year}` : ''}</span>
              <h3 class="mt-1 font-medium text-white ${ev.tile === 'big' ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'}">${ev.title}</h3>
              ${ev.place ? `<p class="text-xs text-white/70">${ev.place}</p>` : ''}
            </div>
          </article>`).join('')}
      </div>
    </div>
  </section>

  <section id="contact" class="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
    <!-- no blur here, so the mentor-hub particles show faintly behind the card -->
    <div class="reveal glass relative overflow-hidden rounded-3xl px-6 py-16 text-center backdrop-blur-none sm:px-12 sm:py-24">
      <div class="glow pointer-events-none absolute -top-32 left-1/2 size-80 -translate-x-1/2 rounded-full"></div>
      ${label('05', 'Contact')}
      <h2 class="relative font-display text-4xl font-semibold tracking-tight sm:text-6xl">Let's build <span class="text-grad">something.</span></h2>
      <p class="relative mx-auto mt-4 max-w-md text-mute">Senior roles, a session at your college, or a chat about AI-augmented engineering. My inbox is open.</p>
      <a href="mailto:${profile.email}" class="btn relative mt-10">${icon('mail', 'size-4')} ${profile.email}</a>
      <div class="relative mt-8 flex justify-center gap-3">
        ${socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener" class="icon-btn" aria-label="${s.label}">${icon(s.icon)}</a>`).join('')}
        <a href="${profile.resume}" download class="icon-btn" aria-label="Resume">${icon('doc')}</a>
      </div>
    </div>
  </section>
</main>

<footer class="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 pb-10 text-xs text-mute sm:px-6">
  <span>© ${new Date().getFullYear()} ${profile.name}</span>
  <a href="#top" class="link">Back to top ↑</a>
</footer>

<dialog id="photo-view" class="photo-view">
  <button type="button" class="icon-btn absolute top-4 right-4 border-white/20 text-white/80" data-close aria-label="Close">${icon('x')}</button>
  <img src="" alt="" class="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain" />
</dialog>
`

// ── 3D background ──
// the shape changes as each of these sections reaches the middle of the screen
startScene(document.querySelector<HTMLCanvasElement>('#gl')!, ['#work', '#projects', '#talks', '#contact'])

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

// ── Image fallbacks (missing photos never break the layout) ──
document.querySelectorAll<HTMLImageElement>('img[data-fallback]').forEach((img) => {
  const swap = () => {
    if (img.dataset.fallback === 'avatar') {
      img.outerHTML = `<div class="ph absolute inset-0 grid place-items-center font-display text-7xl font-semibold text-ink/20">${profile.initials}</div>`
    } else img.outerHTML = placeholder(img.alt)
  }
  if (img.complete && !img.naturalWidth) swap()
  else img.addEventListener('error', swap, { once: true })
})

// ── Theme toggle (index.html applies the saved theme before first paint) ──
const themeBtn = document.querySelector<HTMLButtonElement>('#theme')!
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!
const applyTheme = (light: boolean) => {
  if (light) document.documentElement.dataset.theme = 'light'
  else delete document.documentElement.dataset.theme
  themeBtn.innerHTML = icon(light ? 'moon' : 'sun', 'size-[18px]')
  themeBtn.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`)
  themeColor.content = light ? '#f5f6fa' : '#06070b'
}
applyTheme(document.documentElement.dataset.theme === 'light')
themeBtn.addEventListener('click', () => {
  const light = document.documentElement.dataset.theme !== 'light'
  applyTheme(light)
  try { localStorage.setItem('theme', light ? 'light' : 'dark') } catch {}
  dispatchEvent(new Event('themechange'))
})

// ── Nav background on scroll ──
const nav = document.querySelector('#nav')!
const onScroll = () => nav.classList.toggle('nav-solid', scrollY > 20)
addEventListener('scroll', onScroll, { passive: true })
onScroll()

// ── Typed roles ──
const typed = document.querySelector('#typed')!
if (reduce) typed.textContent = profile.roles[0]
else {
  let ri = 0, ci = 0, del = false
  const tick = () => {
    const word = profile.roles[ri]
    ci += del ? -1 : 1
    typed.textContent = word.slice(0, ci)
    let wait = del ? 35 : 70
    if (!del && ci === word.length) { del = true; wait = 1600 }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % profile.roles.length; wait = 300 }
    setTimeout(tick, wait)
  }
  tick()
}

// ── Reveal + counters ──
const count = (el: HTMLElement) => {
  const end = Number(el.dataset.count), t0 = performance.now(), dur = 1400
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3)
    el.textContent = Math.round(end * e).toLocaleString()
    if (p < 1) requestAnimationFrame(step)
  }
  reduce ? (el.textContent = end.toLocaleString()) : requestAnimationFrame(step)
}
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (!en.isIntersecting) continue
    en.target.classList.add('in')
    en.target.querySelectorAll<HTMLElement>('[data-count]').forEach(count)
    io.unobserve(en.target)
  }
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

// ── 3D tilt cards ──
if (!reduce && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const inner = el.querySelector<HTMLElement>('.tilt-inner')!
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      inner.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`
      inner.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
      inner.style.setProperty('--my', `${(y + 0.5) * 100}%`)
    })
    el.addEventListener('pointerleave', () => { inner.style.transform = '' })
  })
}

// ── Graduation photos: click to view larger (native <dialog> closes on Esc) ──
const viewer = document.querySelector<HTMLDialogElement>('#photo-view')!
const viewerImg = viewer.querySelector('img')!
document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((btn) => btn.addEventListener('click', () => {
  viewerImg.src = btn.dataset.view!
  viewerImg.alt = btn.querySelector('img')?.alt ?? ''
  viewer.showModal()
}))
viewer.addEventListener('click', (e) => { if (e.target === viewer || (e.target as Element).closest('[data-close]')) viewer.close() })
