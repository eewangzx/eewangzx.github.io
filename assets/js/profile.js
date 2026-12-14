const $ = selector => document.querySelector(selector)
const theme = $('#mode')
function setMode(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  theme.setAttribute('aria-pressed', String(dark))
}
setMode(document.documentElement.dataset.theme === 'dark')
theme.onclick = () => {
  setMode(theme.getAttribute('aria-pressed') !== 'true')
  try { localStorage.theme = document.documentElement.dataset.theme } catch {}
}
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'))
if ($('#print')) $('#print').onclick = () => window.print()
if ($('#more')) {
  $('#more').onclick = () => {
    const open = $('#earlier').classList.toggle('open')
    $('#more').setAttribute('aria-expanded',open)
    $('#more span').textContent = open ? '−' : '+'
  }
  // Draw a family of phase-shifted signals and a sampled channel response.
  function mesh(svg, u, v, point) {
    const lines = []
    const trace = (count, sample) => {
      let d = ''
      for (let i=0;i<=count;i++) d += (i?'L':'M')+sample(i/count).map(x=>x.toFixed(1)).join(',')
      lines.push(d)
    }
    for (let j=0;j<=v;j++) trace(u,x=>point(x,j/v))
    for (let i=0;i<=u;i+=2) trace(v,y=>point(i/u,y))
    svg.innerHTML = '<path stroke-width="0.55" d="'+lines.join('')+'"/>'
  }
  mesh($('#wave'),144,38,(x,y)=>{
    const z = x*4.6*Math.PI + 2.2*y
    return [800*x,208 + 108*(y-.5) + 80*Math.sin(z-2.8)*Math.cos(y*3.7) + 36*Math.sin(z*1.45+y*3.4)]
  })
  mesh($('#surface'),64,32,(x,y)=>{
    const peak=(a,b,k)=>Math.exp(-k*((x-a)**2+(y-b)**2))
    const height=82*peak(.48,.43,40)+35*peak(.25,.73,43)+38*peak(.76,.68,34)+28*peak(.14,.25,60)
    return [142+145*x-125*y,52+44*x+50*y-height]
  })
  const nodes = [[112,64],[112,96],[154,42],[154,80],[154,118],[196,64],[196,96]]
  let edges=''
  for(const [x,y] of nodes) for(const [a,b] of nodes) if(a-x===42) edges+='M'+x+' '+y+'L'+a+' '+b
  $('#network').innerHTML='<path d="'+edges+'"/>'+nodes.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="var(--paper)"/>').join('')
}
if ($('.filters')) {
  const search = $('input[type=search]')
  const tabs = [...document.querySelectorAll('[data-type]')]
  const groups = [...document.querySelectorAll('.papers h2')]
  function filter(type) {
    const words=search.value.toLowerCase().trim().split(/\s+/)
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',tab.dataset.type===type))
    let count=0
    for(const title of groups) {
      const list=title.nextElementSibling
      let visible=0
      for (const li of list.children) {
        const text=li.textContent.toLowerCase()
        li.hidden=(type!=='all' && type!==title.id) || !words.every(w=>text.includes(w))
        if(!li.hidden) visible++
      }
      title.hidden=list.hidden=!visible
      count+=visible
    }
    $('output').textContent=count ? count+' publication'+(count===1?'':'s') : 'No matches. Try a different title, author, or year.'
  }
  search.oninput=()=>filter($('.filters [aria-pressed=true]').dataset.type)
  tabs.forEach(tab=>tab.onclick=()=>filter(tab.dataset.type))
  filter('all')
}
const viewer=$('dialog')
if(viewer) {
  const photos=[...document.querySelectorAll('.photos a')]
  function reveal(picture) {
    const template = picture.querySelector('template')
    if (template) template.replaceWith(template.content)
  }
  const deferred = [...document.querySelectorAll('picture template')].map(t=>t.parentElement)
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) if (entry.isIntersecting) {
        reveal(entry.target)
        observer.unobserve(entry.target)
      }
    }, {rootMargin:'120px 0px'})
    deferred.forEach(p=>observer.observe(p))
  } else deferred.forEach(reveal)
  let index=0
  function show(i) {
    index=(i+photos.length)%photos.length
    const photo=photos[index]
    const img=viewer.querySelector('img')
    reveal(photo.querySelector('picture'))
    const thumb = photo.querySelector('img')
    img.src = thumb.currentSrc || thumb.src
    const large = new Image()
    large.src = photo.href
    large.decode().then(()=>{
      if (viewer.open && photo===photos[index]) img.src = large.src
    }).catch(()=>{})
    img.alt=photo.querySelector('img').alt
    viewer.querySelector('span').textContent=(index+1)+' / '+photos.length+'   ·   '+photo.querySelector('strong').textContent
    if(!viewer.open) viewer.showModal()
  }
  function followHash() {
    const i=photos.findIndex(a=>'#'+a.id===location.hash)
    if(i>=0 && location.hash) show(i)
    else if(viewer.open) viewer.close()
  }
  photos.forEach((photo,i)=>photo.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    show(i)
  })
  $('#close').onclick=()=>viewer.close()
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
  viewer.onclose=()=>{
    if(location.hash)history.replaceState(null,'',location.pathname+location.search)
    photos[index].focus()
  }
  $('#prev').onclick=()=>show(index-1)
  $('#next').onclick=()=>show(index+1)
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight')show(index+1)
    if(e.key==='ArrowLeft')show(index-1)
  }
  let start
  viewer.ontouchstart=e=>{start=e.touches[0].clientX}
  viewer.ontouchend=e=>{
    const dx=e.changedTouches[0].clientX-start
    if(Math.abs(dx)>60)show(index-Math.sign(dx))
  }
  window.addEventListener('hashchange',followHash)
  followHash()
}
