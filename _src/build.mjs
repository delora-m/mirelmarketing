import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { domain, email, social, esc, icon, link, book, socialLinks } from './ui.mjs'
import { home } from './home.mjs'
import { solutions } from './solutions.mjs'
import { evaluation } from './evaluation.mjs'
import { company } from './company.mjs'

process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const updated = '2026-12-14'
const silverPaint = readFileSync('_src/silver.svg','utf8').trim()
const pages = {index:home,...solutions,...evaluation,...company}
const url = slug => domain + (slug==='index'?'':slug+'.html')
const logo = '<a href="index.html" aria-label="Mirèl Partners home" class="brand">MIRÈL <span>PARTNERS</span></a>'

function header(slug) {
  const item = (page,name,anchor='')=>`<a href="${page}.html${anchor}"${page===slug&&!anchor?' aria-current="page"':''}>${name}</a>`
  return `<a class="skip" href="#main-content">Skip to main content</a>
  <header class="mast"><div class="wrap bar">
    ${logo}
    <details class="mobile" id="mobile"><summary aria-label="Navigation menu" aria-controls="navigation">${icon('menu')}${icon('close')}</summary></details>
    <nav aria-label="Main" id="navigation">
      ${item('services','Services')}
      <details class="audience"><summary>Who we help ${icon('chevron')}</summary>
        <div class="submenu">
          ${item('who-we-help','All industries')}
          ${item('who-we-help','Professional skincare brands','#skincare')}
          ${item('who-we-help','Distributors &amp; med spa suppliers','#wholesale')}
          ${item('who-we-help','Beauty &amp; wellness e-commerce','#online')}
          ${item('ai-for-med-spas','Med spa practices')}
        </div>
      </details>
      ${item('systems','How we work')}
      ${item('resources','Resources')}
      ${item('about','About')}
      <a class="on-small" href="contact.html">Contact</a>
    </nav>
    ${slug==='book'?link('Email Irem','mailto:'+email,'diagonal','button'):book('Book a free review')}
  </div></header>`
}

const footer = `<footer><div class="wrap">
  <div class="footer-links">
    <div>${logo}<p>AI business intelligence &amp; orchestration for beauty, aesthetics and wellness commerce.</p></div>
    <nav aria-label="Work"><h2>Work with us</h2>
      <a href="index.html">Home</a><a href="services.html">Services &amp; fees</a><a href="who-we-help.html">Who we help</a>
      <a href="systems.html">How we work</a><a href="results.html">Measurement &amp; calculator</a>
    </nav>
    <nav aria-label="Company"><h2>Mirèl Partners</h2>
      <a href="about.html">About Mirèl</a><a href="index.html#examples">Workflow examples</a><a href="resources.html">Free resources</a>
      <a href="ai-for-med-spas.html">AI for med spas</a><a href="book.html">Free Strategy Review</a>
    </nav>
    <div><h2><a href="contact.html">Contact</a></h2><a href="mailto:${email}">${email}</a>${socialLinks()}</div>
  </div>
  <div class="legal-links"><span>© 2026 Mirèl Partners</span><a href="privacy-policy.html">Privacy Policy</a><a href="terms-and-conditions.html">Terms &amp; Conditions</a></div>
</div></footer>`

function schema(slug,meta) {
  const ref = id=>({'@id':domain+id})
  return JSON.stringify({'@context':'https://schema.org','@graph':[
    {'@type':'Organization',...ref('#organization'),name:'Mirèl Partners',url:domain,logo:domain+'icon-512.png',email,sameAs:Object.values(social),
      description:home.description,areaServed:'United States',founder:ref('about.html#founder')},
    {'@type':'Person',...ref('about.html#founder'),name:'Irem Delora',jobTitle:'Founder',url:url('about'),worksFor:ref('#organization')},
    {'@type':'WebSite',...ref('#website'),url:domain,name:'Mirèl Partners',publisher:ref('#organization'),inLanguage:'en-US'},
    {'@type':meta.type||'WebPage','@id':url(slug)+'#webpage',name:meta.title,url:url(slug),description:meta.description,isPartOf:ref('#website'),about:ref('#organization'),inLanguage:'en-US',dateModified:updated}
  ]})
}
function render(slug,meta) {
  const noindex=slug==='404'
  const title=esc(meta.title+' | Mirèl Partners')
  const desc=esc(meta.description)
  const html=`<!doctype html>
<html lang="en-US">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="#112854">
  <meta name="robots" content="${noindex?'noindex, follow':'index, follow, max-image-preview:large'}">
  <link rel="icon" href="favicon.svg?v=${updated}" type="image/svg+xml">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <link rel="preload" href="fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/dmsans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css?v=${updated}-silver-2">
  <script defer src="site.js?v=${updated}"></script>${noindex?'':`
  <link rel="canonical" href="${url(slug)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Mirèl Partners">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${url(slug)}">
  <meta property="og:image" content="${domain}images/commerce-share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Mirèl Partners. AI workflows for beauty and wellness.">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${schema(slug,meta)}</script>`}
</head>
<body class="page-${slug}">
  ${header(slug)}${slug!=='index' && meta.body.includes('<svg') ? '\n  '+silverPaint : ''}
  <main id="main-content" tabindex="-1">
    ${meta.body}
  </main>
  ${footer}
</body>
</html>
`
  // GitHub Pages serves 404.html from the missing URL, including nested paths.
  return noindex?html.replaceAll(/(href|src)="(?!#|[a-z]+:|\/)/g,'$1="/'):html
}
for (const [slug,meta] of Object.entries(pages)) writeFileSync(slug+'.html',render(slug,meta).replace(/[ \t]+$/gm,''))
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).filter(slug=>slug!=='404').map(slug=>`  <url><loc>${url(slug)}</loc><lastmod>${updated}</lastmod></url>`).join('\n')}
</urlset>
`)
