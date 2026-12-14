// Native disclosures and normal anchors keep navigation available without JS.
const mobile = document.querySelector('#mobile')
const audience = document.querySelector('.audience')
const nav = document.querySelector('#navigation')
function dismissOutside(target) {
  if (!audience.contains(target)) audience.open = false
  if (!nav.contains(target) && !mobile.contains(target)) mobile.open = false
}
document.addEventListener('focusin', event => dismissOutside(event.target))
document.addEventListener('click', event => {
  if (event.target.closest('a')) {
    mobile.open = audience.open = false
  } else dismissOutside(event.target)
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  const disclosure = audience.open ? audience : mobile.open ? mobile : null
  if (disclosure) {
    disclosure.open = false
    disclosure.querySelector('summary').focus()
  }
})

// Direct links to a service should reveal its description.
function revealService() {
  const section = document.getElementById(location.hash.slice(1))
  if (section?.matches('.accordions details')) section.open = true
}
revealService()
window.addEventListener('hashchange', revealService)

for (const root of document.querySelectorAll('[data-tabs]')) {
  const menu = root.querySelector('.tab-menu')
  const tabs = Array.from(menu.querySelectorAll('a'))
  const panels = tabs.map(t => document.getElementById(t.hash.slice(1)))
  menu.setAttribute('role', 'tablist')
  function show(index) {
    tabs.forEach((tab,i) => {
      tab.tabIndex = i === index ? 0 : -1
      tab.setAttribute('aria-selected', String(i === index))
      panels[i].hidden = i !== index
    })
  }
  function change(index) {
    show(index)
    if (location.hash !== tabs[index].hash) history.replaceState(null, '', tabs[index].hash)
  }
  tabs.forEach((tab,i) => {
    tab.setAttribute('role', 'tab')
    tab.setAttribute('aria-controls', panels[i].id)
    panels[i].setAttribute('role', 'tabpanel')
    panels[i].setAttribute('aria-labelledby', tab.id)
    panels[i].tabIndex = 0
    tab.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return
      event.preventDefault()
      change(i)
    })
    tab.addEventListener('keydown', event => {
      const pos = {ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:tabs.length-1}[event.key]
      if (pos === undefined) return
      event.preventDefault()
      const j = (pos+tabs.length)%tabs.length
      change(j)
      tabs[j].focus()
    })
    for (const a of document.querySelectorAll(`a[href="${tab.hash}"]:not([role="tab"])`))
      a.addEventListener('click', () => show(i))
  })
  function followHash() {
    const index = tabs.findIndex(t=>t.hash === location.hash)
    if (index !== -1) show(index)
    else if (!location.hash) show(0)
  }
  show(0)
  followHash()
  window.addEventListener('hashchange', followHash)
}

const topics = {
  orders:'Which regular buyers are overdue for a reorder?',
  clients:'Which first-time buyers are ready for a refill?',
  sales:'Where do approved accounts stall before a first order?',
  stock:'Is stock committed to more than one sales channel?',
  chart:'Why do sales reports disagree?',
  impact:'How should we measure the full cost and value of a change?'
}
const topic = new URLSearchParams(location.search).get('topic')
const promptLine = document.querySelector('.topic')
if (promptLine && Object.hasOwn(topics, topic)) {
  promptLine.textContent = 'A question to bring to the call — '+topics[topic]
  promptLine.hidden = false
}

const copy = document.querySelector('[data-copy]')
if (copy && navigator.clipboard) {
  copy.hidden = false
  copy.addEventListener('click',async () => {
    const status = document.querySelector('.copy-status')
    try {
      await navigator.clipboard.writeText(copy.dataset.copy)
      status.textContent = 'Email copied.'
    } catch {
      status.textContent = 'Select the email address above and copy it manually.'
    }
  })
}

const calc = document.querySelector('#calc-controls')
if (calc) {
  calc.disabled = false
  const entries = [...calc.querySelectorAll('input')]
  const result = document.querySelector('#calc-result')
  const explanation = document.querySelector('#calc-costs')
  const money = cents => (cents/100).toLocaleString('en-US',{
    style:'currency', currency:'USD', minimumFractionDigits:cents%100 ? 2 : 0
  })
  function calculate() {
    if (entries.some(i => !i.validity.valid)) {
      result.textContent = '—'
      explanation.textContent = 'Enter a value from 0 to 999,999,999 in every field. Use up to two decimal places.'
      return
    }
    const [sales, ...expenses] = entries.map(i => Math.round(i.valueAsNumber*100))
    const cost = expenses.reduce((a,b) => a+b,0)
    result.textContent = money(sales-cost)
    explanation.textContent = money(sales)+' in sales less '+money(cost)+' in returns and costs.'
  }
  calc.addEventListener('input',calculate)
  document.querySelector('#calc-reset').addEventListener('click',()=>{
    for (const field of entries) field.value = field.defaultValue
    calculate()
  })
  calculate()
}

const sheet = document.querySelector('.worksheet')
if (sheet) {
  document.querySelector('#sheet-actions').hidden = false
  const fields = [...sheet.querySelectorAll('textarea')]
  const status = sheet.querySelector('#plan-status')
  const hasText = () => fields.some(f => f.value.trim())
  sheet.addEventListener('input',()=>{status.textContent=''})
  function loadSheet(example) {
    if (hasText() && !window.confirm(example?'Replace your answers with the example?':'Clear your answers?')) return
    for (const field of fields) field.value = example ? field.placeholder : ''
    status.textContent = example ? 'Example added. Edit the answers before saving.':'Worksheet cleared.'
    fields[0].focus()
  }
  sheet.querySelector('#sample').addEventListener('click',()=>loadSheet(true))
  sheet.querySelector('#clear').addEventListener('click',()=>loadSheet(false))
  sheet.querySelector('#download-plan').addEventListener('click',()=>{
    if (!hasText()) {
      status.textContent = 'Add your own answer or choose “Use example” before saving.'
      return
    }
    const plan = fields.map(f => f.labels[0].textContent+'\n'+(f.value.trim() || 'Open question')).join('\n\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['Mirèl Partners | Commerce workflow plan\n\n'+plan+'\n'],{type:'text/plain;charset=utf-8'}))
    a.download = 'Mirel-workflow-plan.txt'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  })
}
const filters = document.querySelector('#resource-filters')
if (filters) {
  filters.hidden = false
  const books = [...document.querySelectorAll('[data-group]')]
  function selectFilter(button) {
    for (const b of filters.children) b.setAttribute('aria-pressed', String(b===button))
    const group = button.textContent
    for (const item of books) item.hidden = group !== 'All' && item.dataset.group !== group
    const count = books.filter(item => !item.hidden).length
    document.querySelector('#resource-status').textContent = count === 1 ? '1 workbook' : count+' workbooks'
  }
  for (const btn of filters.children) btn.addEventListener('click',()=>selectFilter(btn))
  selectFilter(filters.firstElementChild)
  window.addEventListener('hashchange',()=>{
    const book = books.find(b=>'#'+b.id === location.hash)
    if (book?.hidden) {
      selectFilter(filters.firstElementChild)
      book.scrollIntoView()
    }
  })
}
