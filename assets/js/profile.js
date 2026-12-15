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
    if(svg.id==="surface") for (let i=0;i<=u;i+=2) trace(v,y=>point(i/u,y))
    svg.innerHTML = '<path stroke-width="0.55" d="'+lines.join('')+'"/>'
  }
  mesh($('#wave'),140,36,(x,y)=>[800*x,216+115*Math.sin(7*x+.9+y*.9)+y*(52*Math.cos(x*9)-30)])
  const channel=(x,y)=>[
    150+142*x-142*y,
    55+46*(x+y)-48*Math.sin(7*x+.3)*Math.cos(5*y-.4)
  ]
  mesh($('#surface'),48,28,channel)
  for(const [x,y] of [[.23,.08],[.6,.75],[.85,.23]]) {
    const node=document.createElementNS('http://www.w3.org/2000/svg','circle')
    const [cx,cy]=channel(x,y)
    node.setAttribute('cx',cx)
    node.setAttribute('cy',cy)
    node.setAttribute('r',3)
    node.setAttribute('class','nodes')
    $('#surface').append(node)
  }
}
if ($('.filters')) {
  const search = $('input[type=search]')
  search.value=new URLSearchParams(location.search).get('q') || ''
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
  search.oninput=()=>{
    const url=new URL(location.href)
    if(search.value) url.searchParams.set('q',search.value)
    else url.searchParams.delete('q')
    url.hash=''
    history.replaceState(null,'',url)
    filter($('.filters [aria-pressed=true]').dataset.type)
  }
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
