// Romfour · Homepage v2 · animații la intrarea în ecran + acțiuni (fără framework).
// Animațiile: fiecare element cu data-anim="…" (și data-delay / data-dur în ms) din index.html.
// Rețetele de mai jos sunt aceleași cu componentele „Motion · …” din Figma (pagina 430:2).

// ---------- Previzualizare mobil (runda 9) ----------
// Linkul paginii cu #mobil la final arată versiunea de mobil într-un telefon de 390 px, pe orice calculator.
// Telefonul conține aceeași pagină (iframe cu #in-telefon), deci lățimea reală e 390 și se vede exact varianta de mobil.
{
  const root = document.documentElement
  if (location.hash === '#in-telefon') root.classList.add('in-telefon')
  const css = `
html.pv-mobil, html.pv-mobil body { overflow: hidden; height: 100%; }
html.pv-mobil body > :not(.pv) { display: none !important; }
.pv { position: fixed; inset: 0; z-index: 9999; display: flex; flex-direction: column; background: radial-gradient(60% 70% at 50% 40%, #4a2775 0%, rgba(74, 39, 117, 0) 70%), #1c0f2e; color: #fff; font: 14px/20px 'Open Sans', system-ui, sans-serif; }
.pv-bar { flex: none; display: flex; align-items: center; gap: 16px; height: 56px; padding: 0 24px; border-bottom: 1px solid rgba(255, 255, 255, .1); }
.pv-bar b { font-weight: 700; }
.pv-bar span { color: rgba(255, 255, 255, .7); }
.pv-bar .vs { margin-left: auto; }
.vs { display: inline-flex; gap: 2px; padding: 4px; border-radius: 999px; background: rgba(28, 15, 46, .92); box-shadow: 0 0 0 1px rgba(255, 255, 255, .14), 0 8px 24px rgba(17, 17, 19, .25); font: 600 13px/18px 'Open Sans', system-ui, sans-serif; }
.vs a { display: inline-flex; align-items: center; height: 32px; padding: 0 14px; border-radius: 999px; color: rgba(255, 255, 255, .78); text-decoration: none; white-space: nowrap; }
.vs a:hover { color: #fff; background: rgba(255, 255, 255, .1); }
.vs a[aria-current] { background: #944ab5; color: #fff; }
.vs-float { position: fixed; left: 16px; bottom: 16px; z-index: 9000; }
html.in-telefon .vs-float, html.pv-mobil .vs-float { display: none; }
@media (max-width: 1023px) { .vs-float { display: none; } }
.pv-stage { position: relative; flex: 1; overflow: hidden; }
.pv-phone { position: absolute; left: 50%; top: 50%; width: 414px; height: 868px; padding: 12px; border-radius: 56px; background: #0b0612; box-shadow: 0 0 0 2px #3b2a52, 0 40px 80px rgba(0, 0, 0, .5); transform: translate(-50%, -50%) scale(var(--pv-s, 1)); }
.pv-phone iframe { display: block; width: 390px; height: 844px; border: 0; border-radius: 44px; background: #fff; }
html.in-telefon { scrollbar-width: none; }
html.in-telefon::-webkit-scrollbar { display: none; }`
  const st = document.createElement('style')
  st.textContent = css
  document.head.appendChild(st)
  let box = null
  const fitPhone = () => box && box.style.setProperty('--pv-s', String(Math.min(1, (window.innerHeight - 56 - 32) / 868)))
  const show = () => {
    if (box || window.innerWidth < 600) return // pe un telefon adevărat pagina e deja varianta de mobil
    root.classList.add('pv-mobil')
    box = document.createElement('div')
    box.className = 'pv'
    box.innerHTML = '<div class="pv-bar"><b>Romfour · Homepage final</b><span>Varianta de mobil, 390 px</span>' + SWITCH + '</div><div class="pv-stage"><div class="pv-phone"><iframe title="Romfour pe mobil, 390 px"></iframe></div></div>'
    box.querySelector('iframe').src = location.href.split('#')[0] + '#in-telefon'
    document.body.appendChild(box)
    fitPhone()
  }
  const hide = () => {
    if (!box) return
    box.remove()
    box = null
    root.classList.remove('pv-mobil')
  }
  // runda 11: un singur link cu ambele variante: Desktop · Mobil (#mobil). Varianta „mai mică” a fost respinsă (runda 12).
  const SWITCH = '<nav class="vs" aria-label="Variante"><a href="#desktop" data-v="desktop">Desktop</a><a href="#mobil" data-v="mobil">Mobil</a></nav>'
  let float = null
  const mark = () => {
    const cur = location.hash === '#mobil' ? 'mobil' : 'desktop'
    document.querySelectorAll('.vs a').forEach((a) => (a.dataset.v === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
  }
  const route = () => {
    location.hash === '#mobil' ? show() : hide()
    if (!float && !root.classList.contains('in-telefon')) {
      float = document.createElement('div')
      float.className = 'vs-float'
      float.innerHTML = SWITCH
      document.body.appendChild(float)
    }
    mark()
  }
  window.addEventListener('hashchange', route)
  window.addEventListener('resize', fitPhone)
  if (document.body) route()
  else document.addEventListener('DOMContentLoaded', route)
}
{
  const W = 1920
  const page = document.getElementById('page')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---------- Pagina de 1920 px se scalează la lățimea ferestrei ----------
  const fit = () => (page.style.zoom = String(window.innerWidth / W))
  fit()
  window.addEventListener('resize', fit)

  // ---------- Rețete de animație (Motion v2) ----------
  const EASE = {
    out: 'cubic-bezier(0.22, 1, 0.36, 1)', // intrări: pornește repede, se așază lin
    inOut: 'cubic-bezier(0.65, 0, 0.35, 1)', // rute și bare: accelerează și frânează
    pop: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // opriri pe rută: ușor peste 100%, apoi revine
  }
  const op = (el) => parseFloat(getComputedStyle(el).opacity) || 1
  const MOTION = {
    // nume: [cadre(el), durată implicită ms, easing]
    rise: [(el) => [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: op(el), transform: 'none' }], 600, EASE.out],
    'rise-lg': [(el) => [{ opacity: 0, transform: 'translateY(48px)' }, { opacity: op(el), transform: 'none' }], 800, EASE.out],
    'fade-down': [(el) => [{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: op(el), transform: 'none' }], 500, EASE.out],
    fade: [(el) => [{ opacity: 0 }, { opacity: op(el) }], 500, EASE.out],
    'slide-left': [(el) => [{ opacity: 0, transform: 'translateX(40px)' }, { opacity: op(el), transform: 'none' }], 700, EASE.out],
    pop: [(el) => [{ opacity: 0, transform: 'scale(0)' }, { opacity: op(el), transform: 'scale(1)' }], 450, EASE.pop],
    'pop-soft': [(el) => [{ opacity: 0, transform: 'translateY(12px) scale(0.92)' }, { opacity: op(el), transform: 'none' }], 500, EASE.out],
    'grow-x': [() => [{ transform: 'scaleX(0)', transformOrigin: 'left center' }, { transform: 'scaleX(1)', transformOrigin: 'left center' }], 400, EASE.inOut],
    'zoom-out': [() => [{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], 1200, EASE.out],
    // bară care se încarcă de la stânga la dreapta (IAȘ → MÜN în aplicație)
    wipe: [() => [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 1000, EASE.inOut],
  }

  const build = (el) => {
    const kind = el.dataset.anim
    const delay = +el.dataset.delay || 0
    if (kind === 'draw') {
      // rutele (SVG inline): linia se desenează de la plecare spre sosire, câte una
      return [...el.querySelectorAll('path[stroke]')].map((p, i) => {
        const len = p.getTotalLength()
        p.style.strokeDasharray = `${len}`
        const a = p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: +el.dataset.dur || 1400, delay: delay + i * 250, easing: EASE.inOut, fill: 'both' })
        a.pause()
        a.onfinish = () => a.cancel() // linia rămâne desenată (dashoffset 0 = starea naturală)
        return { a, delay: delay + i * 250 }
      })
    }
    const m = MOTION[kind]
    if (!m) return []
    const a = el.animate(m[0](el), { duration: +el.dataset.dur || m[1], delay, easing: m[2], fill: 'both' }) // transform; hover-ul folosește translate/scale separat, nu se calcă
    a.pause()
    // la final animația se eliberează: elementul revine la stilurile lui (hover, carusel, opacitate din CSS)
    a.onfinish = () => a.cancel()
    return [{ a, delay }]
  }

  // ---------- Recenzii: pista se construiește din 5 seturi identice (carusel infinit) ----------
  // Recenziile unice sunt primele 3 carduri. Originalele stau în setul din mijloc (pozițiile 6–8);
  // copiile din stânga și din dreapta permit derularea fără capăt. Cardurile vizibile la încărcare (6–9) „intră” din dreapta.
  const SETS = 5
  const MID = 6
  const track = page.querySelector('.reviews-track')
  if (track) {
    const uniq = [...track.children].slice(0, 3)
    ;[...track.children].slice(3).forEach((c) => c.remove())
    const strip = (c) => {
      c.removeAttribute('data-node-id')
      c.querySelectorAll('[data-node-id]').forEach((n) => n.removeAttribute('data-node-id'))
      c.dataset.clone = ''
      return c
    }
    const all = []
    for (let set = 0; set < SETS; set++) uniq.forEach((u) => all.push(set === 2 ? u : strip(u.cloneNode(true))))
    track.replaceChildren(...all)
    all.forEach((c, k) => {
      delete c.dataset.anim
      delete c.dataset.delay
      delete c.dataset.dur
      if (k >= MID && k <= MID + 3) Object.assign(c.dataset, { anim: 'slide-left', delay: String(200 + (k - MID) * 100), dur: '700' })
    })
    // pista e mutată la stânga (setul din mijloc): grupul de animație e rama ei, care chiar intră în ecran
    delete track.dataset.sync
    track.parentElement.dataset.sync = ''
  }

  if (!reduced) {
    // Declanșare: fiecare element pornește când intră în ecran (cu 12 % rezervă jos).
    // Elementele dintr-un grup [data-sync] (rută + opriri, rândul de abonamente, hero) pornesc împreună, când intră grupul.
    // Elementele care intră în același moment își păstrează ordinea; întârzierea pornește de la primul din lot.
    // Elementele cu data-wait așteaptă un punct din secțiunea lor (o santinelă de 1 px):
    //  · "end" (Beneficii): marginea de jos a secțiunii e în ecran, adică secțiunea se vede întreagă;
    //  · "mid" (ruta din Aplicația, ruta + planurile din Abonamente): mijlocul secțiunii a urcat peste 80 % din ecran.
    const groups = new Map() // țintă observată → animații
    const marks = new Map() // secțiune + tip → santinela
    const markOf = (sec, kind) => {
      const key = sec.dataset.sec + ':' + kind
      if (!marks.has(key)) {
        const m = document.createElement('div')
        m.className = 'sec-mark sec-' + kind
        m.setAttribute('aria-hidden', 'true')
        m.style.cssText = `position:absolute;left:0;${kind === 'mid' ? 'top:50%' : 'bottom:0'};width:100%;height:1px;pointer-events:none`
        if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative'
        sec.appendChild(m)
        marks.set(key, m)
      }
      return marks.get(key)
    }
    document.querySelectorAll('#page [data-anim], #page-m [data-anim]').forEach((el) => {
      const sec = el.closest('[data-sec]')
      const target = el.dataset.wait && sec ? markOf(sec, el.dataset.wait) : el.closest('[data-sync]') || el
      if (!groups.has(target)) groups.set(target, [])
      groups.get(target).push(...build(el))
    })
    const io = new IntersectionObserver(
      (entries) => {
        const batch = entries.filter((e) => e.isIntersecting).flatMap((e) => (io.unobserve(e.target), groups.get(e.target) || []))
        if (!batch.length) return
        const min = Math.min(...batch.map((x) => x.delay))
        batch.forEach(({ a, delay }) => {
          a.effect.updateTiming({ delay: delay - min })
          a.play()
        })
      },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    // QR-ul și Sofia sunt fixe (în afara secțiunilor): pornesc la încărcare, cu întârzierile lor
    const go = () =>
      groups.forEach((list, t) => (t.closest('[data-sec]') ? io.observe(t) : list.forEach(({ a }) => a.play())))
    // santinelele: "end" fără rezervă (capătul secțiunii chiar în ecran), "mid" cu rezervă 20 % jos
    const markIO = (margin) => {
      const o = new IntersectionObserver(
        (entries) => {
          const batch = entries.filter((e) => e.isIntersecting).flatMap((e) => (o.unobserve(e.target), groups.get(e.target) || []))
          if (!batch.length) return
          const min = Math.min(...batch.map((x) => x.delay))
          batch.forEach(({ a, delay }) => {
            a.effect.updateTiming({ delay: delay - min })
            a.play()
          })
        },
        { rootMargin: margin },
      )
      return o
    }
    const ioEnd = markIO('0px')
    const ioMid = markIO('0px 0px -20% 0px')
    const observe = io.observe.bind(io)
    io.observe = (t) => (t.classList.contains('sec-end') ? ioEnd.observe(t) : t.classList.contains('sec-mid') ? ioMid.observe(t) : observe(t))
    if (document.fonts?.ready) document.fonts.ready.then(go)
    else go()
  }

  // ---------- Acțiuni ----------
  // linkuri a căror destinație n-o știm încă (href="#"): nu sar la începutul paginii
  document.addEventListener('click', (e) => {
    const a = e.target.closest('#page a[href="#"], #page-m a[href="#"]')
    if (a) e.preventDefault()
  })

  // ===== Căutare: 2 taburi × 2 opțiuni = 4 stări (Wireframe „Stări formular, desktop”) =====
  const initForm = (root, heroId) => {
  const form = root.querySelector('form')
  if (!form) return
  const tabs = [...root.querySelectorAll('[role="tab"]')]
  const radios = [...form.querySelectorAll('[role="radio"]')]
  const panels = [...form.querySelectorAll('[data-panel]')]
  const submitText = form.querySelector('button[type="submit"] p')
  const okLine = form.querySelector('.form-ok')
  const phoneLine = okLine.previousElementSibling
  const RADIO_ON = 'assets/hero-7ab6c.svg'
  const RADIO_OFF = 'assets/hero-f5b4a.svg'
  const STATES = {
    persoane: { radios: [['persoane', 'Rezervare persoane'], ['aeroport', 'Transfer aeroport']] },
    colete: { radios: [['colet', 'Rezervă colet'], ['awb', 'Urmărește AWB']] },
  }
  const BUTTON = { persoane: 'Caută', aeroport: 'Rezervă transfer', colet: 'Rezervă colet', awb: 'Urmărește' }
  let tab = 'persoane'
  let opt = 0
  const render = (animate = true) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === tab)))
    STATES[tab].radios.forEach(([key, label], i) => {
      const r = radios[i]
      r.dataset.radio = key
      r.querySelector('p').textContent = label
      r.setAttribute('aria-checked', String(i === opt))
      r.tabIndex = i === opt ? 0 : -1
      r.querySelector('img').src = i === opt ? RADIO_ON : RADIO_OFF
    })
    const key = STATES[tab].radios[opt][0]
    panels.forEach((p) => {
      const on = p.dataset.panel === key
      const was = !p.hidden
      p.hidden = !on
      // câmpurile din panourile ascunse nu se trimit și nu se validează
      p.querySelectorAll('input, select').forEach((c) => (c.disabled = !on))
      if (on && !was && animate && !reduced) p.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 250, easing: EASE.out })
    })
    submitText.textContent = BUTTON[key]
    okLine.hidden = true
    phoneLine.hidden = false
  }
  const selectTab = (k) => {
    if (k !== tab) (tab = k), (opt = 0)
    render()
  }
  const selectOpt = (i) => ((opt = i), render())
  tabs.forEach((t) => t.addEventListener('click', () => selectTab(t.dataset.tab)))
  radios.forEach((r, i) => r.addEventListener('click', () => selectOpt(i)))
  // tastatură: săgeți stânga/dreapta pe taburi și pe opțiuni
  const arrows = (list, pick) =>
    list.forEach((el, i) =>
      el.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
        const n = (i + (e.key === 'ArrowRight' ? 1 : list.length - 1)) % list.length
        pick(n)
        list[n].focus()
        e.preventDefault()
      }),
    )
  arrows(tabs, (n) => selectTab(tabs[n].dataset.tab))
  arrows(radios, selectOpt)

  // Inversează (Plecare ⇄ Sosire, Ridicare ⇄ Livrare): schimbă cele două câmpuri din același rând
  form.querySelectorAll('[data-action="swap"]').forEach((b) =>
    b.addEventListener('click', () => {
      const [x, y] = b.closest('.frow').querySelectorAll('input.field-input')
      ;[x.value, y.value] = [y.value, x.value]
      b.classList.toggle('is-swapped')
    }),
  )

  // Dată (zz.ll.aaaa) și Dată și oră (zz.ll.aaaa, hh:mm): mască la scriere + calendarul nativ
  form.querySelectorAll('[data-date]').forEach((inp) => {
    const lab = inp.closest('label')
    const native = lab.querySelector('.date-native')
    const withTime = inp.dataset.date === 'datetime'
    inp.addEventListener('input', () => {
      const d = inp.value.replace(/\D/g, '').slice(0, withTime ? 12 : 8)
      let v = [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)].filter(Boolean).join('.')
      if (withTime && d.length > 8) v += ', ' + [d.slice(8, 10), d.slice(10, 12)].filter(Boolean).join(':')
      inp.value = v
    })
    lab.querySelector('[data-action="calendar"]').addEventListener('click', (e) => {
      e.preventDefault()
      native.disabled = false
      try { native.showPicker() } catch { native.focus() }
    })
    native.addEventListener('change', () => {
      const [date, time] = native.value.split('T')
      const [y, m, d] = date.split('-')
      if (y) inp.value = `${d}.${m}.${y}` + (withTime && time ? `, ${time.slice(0, 5)}` : '')
      inp.dispatchEvent(new Event('input', { bubbles: true }))
    })
  })

  // Liste (Persoane, Aeroport): <select> nativ invizibil peste câmp, valoarea se vede în câmp
  form.querySelectorAll('.select-native').forEach((s) => {
    const shown = s.parentElement.querySelector('[data-value]')
    const sync = () => {
      shown.textContent = s.value || s.options[0].text
      shown.classList.toggle('is-placeholder', !s.value)
    }
    s.addEventListener('change', () => (sync(), s.closest('label').classList.remove('is-invalid')))
    sync()
  })

  // Validare: câmpul gol primește contur roșu, iar mesajul din wireframe apare în câmp
  const showError = (c, on) => {
    const lab = c.closest('label')
    lab.classList.toggle('is-invalid', on)
    if (c.tagName === 'SELECT') {
      const shown = lab.querySelector('[data-value]')
      if (on) shown.textContent = c.dataset.err
      else shown.textContent = c.value || c.options[0].text
    } else c.placeholder = on ? c.dataset.err : c.dataset.ph
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const panel = panels.find((p) => !p.hidden)
    const req = [...panel.querySelectorAll('input.field-input, select[data-err]')].filter((c) => c.dataset.err)
    const empty = req.filter((c) => !c.value.trim())
    req.forEach((c) => showError(c, empty.includes(c)))
    if (empty.length) {
      okLine.hidden = true
      phoneLine.hidden = false
      return empty[0].focus()
    }
    okLine.hidden = false
    phoneLine.hidden = true
    // aici se conectează pasul următor real (API Romfour)
    form.dispatchEvent(new CustomEvent('romfour:search', { bubbles: true, detail: { tip: panel.dataset.panel, ...Object.fromEntries(new FormData(form)) } }))
  })
  form.addEventListener('input', (e) => {
    if (e.target.dataset.err) showError(e.target, false)
    okLine.hidden = true
    phoneLine.hidden = false
  })

  // butoanele de la Servicii duc la căutare, cu tabul și opțiunea potrivite
  root.querySelectorAll('[data-action="book"]').forEach((b) =>
    b.addEventListener('click', () => {
      const k = b.dataset.book
      tab = k === 'colete' ? 'colete' : 'persoane'
      opt = k === 'aeroport' ? 1 : 0
      render()
      setTimeout(() => panels.find((p) => !p.hidden).querySelector('input.field-input').focus({ preventScroll: true }), 600)
    }),
  )
  render(false)

  // Căutarea din antet: Enter duce la servicii
  const search = root.querySelector('.search-input')
  search?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return
    root.dispatchEvent(new CustomEvent('romfour:search-enter', { bubbles: true }))
    document.getElementById(heroId).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  })
  }
  initForm(page, 'servicii')
  const pageM = document.getElementById('page-m')
  if (pageM) initForm(pageM, 'm-servicii')

  // ===== FAQ: o singură întrebare deschisă; secțiunea crește odată cu răspunsul =====
  const setOpen = (item, open) => {
    item.classList.toggle('is-open', open)
    item.querySelector('.faq-q').setAttribute('aria-expanded', String(open))
  }
  ;[page, document.getElementById('page-m')].filter(Boolean).forEach((root) => {
    const faqs = [...root.querySelectorAll('.faq-item')]
    faqs.forEach((item) =>
      item.querySelector('.faq-q').addEventListener('click', () => {
        const open = !item.classList.contains('is-open')
        faqs.forEach((o) => o !== item && setOpen(o, false))
        setOpen(item, open)
      }),
    )
    // runda 14: secțiunea are o singură înălțime: lista își rezervă locul celei mai înalte stări
    // (oricare întrebare deschisă), ca secțiunile de dedesubt să nu urce sau să coboare
    if (!faqs.length) return
    let box = faqs[0].parentElement
    while (box && !faqs.every((f) => box.contains(f))) box = box.parentElement
    box.classList.add('faq-lock')
    const lock = () => {
      if (!box.offsetParent) return // ascuns (varianta cealaltă: desktop / mobil)
      const was = faqs.filter((f) => f.classList.contains('is-open'))
      root.classList.add('faq-measuring')
      box.style.minHeight = ''
      let max = 0
      faqs.forEach((f) => {
        faqs.forEach((o) => setOpen(o, o === f))
        max = Math.max(max, box.offsetHeight)
      })
      faqs.forEach((o) => setOpen(o, was.includes(o)))
      box.style.minHeight = max + 'px'
      void box.offsetHeight
      requestAnimationFrame(() => root.classList.remove('faq-measuring'))
    }
    lock()
    document.fonts?.ready.then(lock)
    let rt
    window.addEventListener('resize', () => (clearTimeout(rt), (rt = setTimeout(lock, 150))))
  })

  // ===== Recenzii: carusel cu săgeți, puncte și tragere (mouse / deget) =====
  const car = page.querySelector('[data-carousel]')
  if (car && track) {
    const cards = [...track.children]
    const dots = [...car.querySelectorAll('[data-dot]')]
    const prev = car.querySelector('[data-action="prev"]')
    const next = car.querySelector('[data-action="next"]')
    const STEP = 408 // card 384 + spațiu 24
    const N = 3 // recenzii unice
    const mod = (n) => ((n % N) + N) % N
    let i = MID
    let settle = 0
    const place = (n, animate) => {
      i = n
      track.classList.toggle('no-anim', !animate)
      track.style.translate = `${-i * STEP}px 0`
      cards.forEach((c, k) => {
        c.classList.toggle('is-before', k < i)
        c.inert = k < i || k > i + 2
      })
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === mod(i - MID))))
      if (!animate) void track.offsetWidth, track.classList.remove('no-anim')
    }
    // după pas: dacă am ieșit din setul din mijloc, sărim în poziția identică din mijloc (conținut identic, fără mișcare)
    const recentre = () => {
      clearTimeout(settle)
      if (i < MID || i >= MID + N) place(MID + mod(i - MID), false)
    }
    const show = (n) => {
      clearTimeout(settle)
      place(Math.max(1, Math.min(SETS * N - 4, n)), !reduced)
      settle = setTimeout(recentre, reduced ? 0 : 520)
    }
    prev.addEventListener('click', () => show(i - 1))
    next.addEventListener('click', () => show(i + 1))
    dots.forEach((d, k) => d.addEventListener('click', () => show(i + (k - mod(i - MID)))))
    car.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(i + 1)
      if (e.key === 'ArrowLeft') show(i - 1)
    })
    // tragere: cardurile urmează mâna, fără capete; la eliberare se așază pe cea mai apropiată poziție
    const zoom = () => parseFloat(page.style.zoom) || 1
    let start = null
    let dx = 0
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return
      recentre()
      start = e.clientX
      dx = 0
      track.classList.add('is-dragging')
      track.setPointerCapture(e.pointerId)
    })
    track.addEventListener('pointermove', (e) => {
      if (start === null) return
      dx = (e.clientX - start) / zoom()
      track.style.translate = `${-i * STEP + dx}px 0`
      // cardurile din stânga apar în timpul tragerii spre dreapta
      cards.forEach((c, k) => c.classList.toggle('is-before', k < i - (dx > 0 ? Math.ceil(dx / STEP) : 0)))
    })
    const end = () => {
      if (start === null) return
      start = null
      track.classList.remove('is-dragging')
      const n = Math.abs(dx) > 60 ? i - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / STEP)) : i
      show(n)
    }
    track.addEventListener('pointerup', end)
    track.addEventListener('pointercancel', end)
    // după o tragere, click-ul nu deschide nimic din card
    track.addEventListener('click', (e) => Math.abs(dx) > 5 && (e.preventDefault(), e.stopPropagation()), true)
    track.addEventListener('dragstart', (e) => e.preventDefault())
    place(MID, false)
  }

  // ===== Antet compact: când antetul iese din ecran, rândul de sus (logo, căutare, telefon, cont) rămâne fix, mai mic =====
  const hdr = page.querySelector('header[data-sec="antet"]')
  const top = page.querySelector('.hdr-top')
  if (hdr && top) {
    const spacer = document.createElement('div')
    spacer.className = 'hdr-spacer'
    spacer.setAttribute('aria-hidden', 'true')
    top.before(spacer) // ține locul rândului cât e fix, ca bara mov de dedesubt să nu sară
    new IntersectionObserver(([e]) => {
      const compact = !e.isIntersecting
      top.classList.toggle('is-compact', compact)
      spacer.classList.toggle('is-on', compact)
    }).observe(hdr)
  }

  // ===== Descarcă aplicația: pastila deschide / închide cele două coduri QR =====
  const qr = page.querySelector('.qr-widget')
  if (qr) {
    const pill = qr.querySelector('.qr-pill')
    const setQr = (open) => {
      qr.classList.toggle('is-open', open)
      pill.setAttribute('aria-expanded', String(open))
    }
    pill.addEventListener('click', () => setQr(!qr.classList.contains('is-open')))
    document.addEventListener('click', (e) => !qr.contains(e.target) && setQr(false))
    document.addEventListener('keydown', (e) => e.key === 'Escape' && qr.classList.contains('is-open') && (setQr(false), pill.focus()))
  }

  // Sofia: „Întreab-o pe Sofia” arată butonul fix; butonul fix deschide chatul (de legat la widgetul Sofia)
  ;[page, document.getElementById('page-m')].filter(Boolean).forEach((root) => {
    const sofia = root.querySelector('[data-action="sofia-open"]')
    root.querySelector('[data-action="sofia"]')?.addEventListener('click', () => {
      sofia.classList.remove('is-ping')
      void sofia.offsetWidth
      sofia.classList.add('is-ping')
      sofia.focus({ preventScroll: true })
    })
    sofia?.addEventListener('click', () => document.dispatchEvent(new CustomEvent('romfour:sofia')))
  })

  // ===== Meniuri derulante (runda 11): hover și focus le deschid din CSS; săgeata le deschide la click/atingere, Esc le închide =====
  page.querySelectorAll('.dd').forEach((dd) => {
    const t = dd.querySelector('.dd-toggle')
    const set = (open) => {
      dd.classList.toggle('is-open', open)
      dd.classList.toggle('is-closed', !open && dd.matches(':hover, :focus-within'))
      t.setAttribute('aria-expanded', String(open))
    }
    t.addEventListener('click', (e) => (e.preventDefault(), set(!dd.classList.contains('is-open'))))
    dd.addEventListener('mouseleave', () => dd.classList.remove('is-closed'))
    dd.addEventListener('focusout', (e) => !dd.contains(e.relatedTarget) && (dd.classList.remove('is-closed'), set(false)))
    dd.addEventListener('keydown', (e) => e.key === 'Escape' && (set(false), dd.querySelector('a').focus(), dd.classList.add('is-closed')))
    dd.querySelectorAll('.dd-menu a').forEach((a) => a.addEventListener('click', () => (set(false), dd.classList.add('is-closed'))))
  })
  document.addEventListener('click', (e) => page.querySelectorAll('.dd.is-open').forEach((dd) => !dd.contains(e.target) && dd.classList.remove('is-open')))

  // ===== MOBIL (#page-m, sub 1024 px) =====
  const pm = document.getElementById('page-m')
  if (pm) {
    // meniul: butonul ☰ deschide lista de linkuri (și căutarea); un link sau Esc îl închide
    const hdrM = pm.querySelector('.m-hdr')
    const btn = pm.querySelector('[data-action="m-menu"]')
    const menu = pm.querySelector('#m-menu')
    const setMenu = (open) => {
      menu.hidden = !open
      btn.setAttribute('aria-expanded', String(open))
      document.body.classList.toggle('m-menu-open', open)
    }
    btn.addEventListener('click', () => setMenu(menu.hidden))
    menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false))
    // runda 11: săgeata de lângă Transport persoane / Companie desface subpaginile
    menu.querySelectorAll('.m-sub-btn').forEach((b) => b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true'
      b.setAttribute('aria-expanded', String(open))
      document.getElementById(b.getAttribute('aria-controls')).hidden = !open
    }))
    pm.addEventListener('romfour:search-enter', () => setMenu(false))
    document.addEventListener('keydown', (e) => e.key === 'Escape' && !menu.hidden && (setMenu(false), btn.focus()))
    // antetul primește umbră după ce pagina a pornit la vale
    // runda 9: butonul Sofia apare abia după formularul din hero (nu mai acoperă „Caută” și telefonul)
    const sofiaM = pm.querySelector('.m-sofia')
    const heroM = pm.querySelector('.m-hero')
    const onScroll = () => {
      hdrM.classList.toggle('is-scrolled', window.scrollY > 8)
      if (sofiaM && heroM) sofiaM.classList.toggle('is-shown', window.scrollY > heroM.offsetTop + heroM.offsetHeight - 160)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    // recenzii: glisare nativă (scroll-snap); punctele arată cardul din stânga
    const rv = pm.querySelector('.m-reviews')
    const dots = [...pm.querySelectorAll('.m-dots i')]
    if (rv) {
      const cards = [...rv.children]
      const sync = () => {
        const x = rv.scrollLeft
        let k = 0
        cards.forEach((c, i) => Math.abs(c.offsetLeft - rv.offsetLeft - x - 20) < Math.abs(cards[k].offsetLeft - rv.offsetLeft - x - 20) && (k = i))
        if (rv.scrollLeft + rv.clientWidth >= rv.scrollWidth - 4) k = cards.length - 1
        dots.forEach((d, i) => d.classList.toggle('is-on', i === k))
      }
      rv.addEventListener('scroll', sync, { passive: true })
      // runda 14: tragere și cu mouse-ul (pe telefon merge deja cu degetul); la eliberare se așază pe cel mai apropiat card
      let sx = 0, sl = 0, moved = false, pid = null
      rv.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return
        pid = e.pointerId; sx = e.clientX; sl = rv.scrollLeft; moved = false
      })
      rv.addEventListener('pointermove', (e) => {
        if (e.pointerId !== pid) return
        const dx = e.clientX - sx
        if (!moved && Math.abs(dx) > 4) { moved = true; rv.classList.add('is-dragging'); rv.setPointerCapture(pid) }
        if (moved) rv.scrollLeft = sl - dx
      })
      const end = (e) => {
        if (e.pointerId !== pid) return
        pid = null
        if (!moved) return
        const x = rv.scrollLeft
        const target = cards.reduce((b, c) => (Math.abs(c.offsetLeft - cards[0].offsetLeft - x) < Math.abs(b.offsetLeft - cards[0].offsetLeft - x) ? c : b), cards[0])
        rv.classList.remove('is-dragging')
        rv.scrollTo({ left: target.offsetLeft - cards[0].offsetLeft, behavior: reduced ? 'auto' : 'smooth' })
      }
      rv.addEventListener('pointerup', end)
      rv.addEventListener('pointercancel', end)
      rv.addEventListener('dragstart', (e) => e.preventDefault())
    }
  }
}
