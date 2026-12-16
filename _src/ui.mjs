// HTML shared across the static pages. Run node _src/build.mjs after editing.
export const domain = 'https://mirelpartners.com/'
export const email = 'delora@mirelpartners.com'
export const calendar = 'https://calendar.app.google/eU28RAAvTRFeEeJw7'
export const social = {
  LinkedIn:'https://www.linkedin.com/company/mirelmarketing/',
  Instagram:'https://www.instagram.com/mirelpartners/',
  YouTube:'https://www.youtube.com/@mirelpartners'
}
export const esc = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const paths = {
  arrow: '<path d="M3.5 12h17m-7-7 7 7-7 7"/>',
  diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3.5v17m-7-7 7 7 7-7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M2 7h20M2 17h20"/>',
  close: '<path d="m4 4 16 16M20 4 4 20"/>',
  check: '<path d="m4 12 5.5 5.5L20 6.5"/>',
  circlecheck: '<circle cx="12" cy="12" r="9.7"/><path d="m7.7 12.2 3 3 5.9-6.3"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.3"/><path d="m2.5 6 8 6.2q1.5 1.2 3 0l8-6.2"/>',
  chart: '<path d="M3 20h18M5 16v-4m6.7 4V8M18.5 16V4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.4"/><path d="M3 10h18M7 3v4m10-4v4m-9 8.5 2.5 2.4L16 13"/>',
  orders: '<path d="M3 10a9 9 0 0 1 15-4.5L21 9m0-6v6h-6m6 5a9 9 0 0 1-15 4.5L3 15m0 6v-6h6"/>',
  sales: '<path d="M21.8 3 3 10.2l8 3.5 3.3 7.5L21.8 3ZM11 13.7 21.8 3"/>',
  clients:'<circle cx="9" cy="8" r="4"/><path d="M1.8 21v-2.2c0-5.5 14.4-5.5 14.4 0V21M16 4.2c4.3 1.3 4.3 6.3 0 7.6M18.8 15c2.1.5 3.4 2 3.4 3.8V21"/>',
  stock:'<path d="M3 6.8 12 2l9 4.8v10.4L12 22l-9-4.8V6.8Zm0 0 9 5 9-5m-9 5V22m-4.5-17.6 9 5v3.5"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  clock:'<circle cx="12" cy="12" r="9.6"/><path d="M12 6.5v5.8l3.6 2.2"/>',
  search:'<circle cx="10" cy="10" r="7.5"/><path d="m15.5 15.5 6 6"/>',
  report:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M8 17v-2m4 2v-6m4 6v-4"/>',
  shield: '<path d="M12 2c3.5 2.2 5.5 2.7 8.5 3.5 0 8.2-1 13.2-8.5 16.5C4.5 18.7 3.5 13.7 3.5 5.5 6.5 4.7 8.5 4.2 12 2Z"/><path d="m8 12 2.7 2.7 5.3-5.5"/>',
  copy:'<rect x="8" y="8" width="13" height="14" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h.4"/>',
  download:'<path d="M12 2v13m-5-5 5 5 5-5M3 15v4c0 1 .7 2 2 2h14c1.3 0 2-1 2-2v-4"/>'
}
export const icon = name => `<svg class="icon i-${name}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
export const anchor = id => `<span id="${id}" class="target"></span>`
export const tag = label => `<p class="eyebrow">${label}</p>`
export function pdfLink(text,href,style='text-link',label=text) {
  return `<a class="${style}" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label)} (opens in a new tab)">${esc(text)} ${icon('diagonal')}</a>`
}
export function link(text,href,mark='arrow',style='text-link') {
  return `<a class="${style}" href="${esc(href)}">${text}${mark ? icon(mark) : ''}</a>`
}
export const book = (text='Book a free review') => link(text,'book.html','diagonal','button')
export const reserve = () => link('Choose a time on Google Calendar',calendar,'diagonal','button')
export const pair = (label,url) => `<div class="actions">${book()}${label?link(label,url,url.startsWith('#')?'down':'arrow'):''}</div>`
export const letter = (subject,body='') => 'mailto:'+email+'?subject='+encodeURIComponent(subject)+(body?'&body='+encodeURIComponent(body):'')
export const socialLinks = () => Object.entries(social).map(([label,url])=>link(label,url,'diagonal','social')).join('')
export const portrait = (priority=false) => {
  const [file,width,height] = priority ? ['irem-delora.webp',1134,1387] : ['irem-delora-profile.webp',256,313]
  return `<img src="images/${file}" width="${width}" height="${height}" alt="Irem Delora, founder of Mirèl Partners" ${priority?'fetchpriority="high"':'loading="lazy"'}>`
}
export const founder = () => `<a class="byline" href="about.html#founder">${portrait()}<span><strong>Irem Delora</strong>Founder, Mirèl Partners</span></a>`
export const photo = (asset,alt,priority=false) => {
  const legacy = asset.startsWith('mirel-')
  const name='images/'+asset
  const [width,height] = legacy ? [1600,900] : asset==='commerce' ? [1402,1122] : [1400,933]
  return `<img src="${name}${legacy?'-1600':''}.webp" srcset="${name}${legacy?'-800':'-sm'}.webp ${legacy?800:760}w, ${name}${legacy?'-1600':''}.webp ${width}w" sizes="(max-width: 820px) 100vw, 46vw" alt="${alt}" width="${width}" height="${height}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`
}
export const desk = (priority=false) => photo('studio','Reviewing inventory alongside skincare products and a laptop',priority)
export const imgHero = (label,title,lead,media,second,href,custom) => `<section class="intro"><div class="wrap duo">
  <div>${tag(label)}<h1 id="page-title">${title}</h1><p class="lead">${lead}</p>${custom??pair(second,href)}</div>
  <div class="intro-media">${media}</div></div></section>`
export const title = (label,heading,desc='') => `<div class="head">${tag(label)}<h2>${heading}</h2>${desc?`<p>${desc}</p>`:''}</div>`
export const steps = items => `<ol class="steps">${items.map(([name,body,id])=>`<li${id?` id="${id}"`:''}><div><h3>${name}</h3><p>${body}</p></div></li>`).join('')}</ol>`
export const columns = items => `<div class="columns">${items.map(([mark,name,body,more=''])=>`<article>${icon(mark)}<h3>${name}</h3><p>${body}</p>${more}</article>`).join('')}</div>`
export const list = items => `<ul class="ticks">${items.map(item=>`<li>${icon('check')}<div>${item}</div></li>`).join('')}</ul>`
export const accordions = (items,open=false) => `<div class="accordions">${items.map(([q,a,id],i)=>`
  <details${id?` id="${id}"`:''}${open&&i===0?' open':''}><summary>${q}</summary><div>${a}</div></details>`).join('')}</div>`
export const faq = (questions,heading='Before we talk') => `<section class="block" id="faq"><div class="wrap split">${title('Common questions',heading)}${accordions(questions)}</div></section>`
export const closing = (heading='Where are you losing time or sales?',copy='Bring one example to a free Strategy Review with Irem Delora. Together, you’ll identify what to check first and how to measure progress.') => `
  <section class="closing" id="next-step"><div class="wrap duo"><div>${tag('Free strategy review')}<h2>${heading}</h2></div>
    <div><p>${copy}</p><div class="actions">${book()}${link('Email Irem','mailto:'+email,'diagonal')}</div></div>
  </div></section>`
export const reviewTime = '30 minutes'
export const reviewNote = 'Google Calendar reserves 45 minutes for the 30-minute review.'
