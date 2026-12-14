import { icon, link, book, tag, title, steps, faq, closing, anchor, desk, founder, reviewTime } from './ui.mjs'

const workflows = [
  ['orders','Reorders','A clinic usually orders every six weeks. It’s week eight.',
    'A rep checks a spreadsheet when there’s time. A reorder can slip past its usual date without anyone noticing.',
    'Check the account’s purchase history, open orders and available stock.',
    'AI drafts a check-in using the last order. A rep reviews the message before sending.',
    'Track paid reorders within 30 days and time spent per account.'],
  ['sales','Sales follow-up','A new wholesale account has yet to place its first order.',
    'Your team approved a spa’s application, but the handoff to a sales rep is still sitting in an inbox.',
    'Match approved accounts to first orders and recent conversations.',
    'AI summarizes the inquiry and prepares a reply with approved opening order options. The assigned rep checks terms and sends it.',
    'Measure the share of approved accounts that place an order within 30 days.'],
  ['clients','Retention','A first-time customer may be ready for a refill.',
    'A blanket reminder can reach someone who just bought again or already has a subscription.',
    'Check the product’s usual refill window, recent orders, subscriptions and contact preferences.',
    'AI drafts a product-specific reminder for eligible customers. Your team reviews the audience and wording.',
    'Compare second purchases, returns and opt-outs for comparable groups.'],
  ['stock','Inventory','A promotion could use up stock promised to clinics.',
    'Your online store and wholesale team draw from the same stock. Incoming units may arrive too late.',
    'Compare available units with open commitments and confirmed inbound dates.',
    'AI summarizes products at risk. Purchasing checks supplier dates before changing quantities or making promises.',
    'Track backorders, late shipments and time spent checking stock.'],
  ['chart','Reporting','Two sales reports disagree on last week’s revenue.',
    'A founder needs to know which products earned a margin. One report omits returns and wholesale discounts.',
    'Match order IDs, refunds, discounts and product costs by sales channel.',
    'AI summarizes exceptions for finance. A reviewer resolves gaps before the weekly report goes out.',
    'Monitor unresolved differences and time to close each report.']
]
const examples=`
<section class="examples" id="examples"><div class="wrap" data-tabs>
  ${anchor('approach')}${anchor('inquiry-example')}${anchor('capabilities')}
  <div class="center">${tag('Workflow examples')}<h2>Where can AI help your team?</h2></div>
  <div class="tab-menu" role="group" aria-label="Example by business need">
    ${workflows.map(([id,name])=>`<a id="tab-${id}" href="#example-${id}">${icon(id)}${name}</a>`).join('')}
  </div>
  ${workflows.map(([id,name,q,issue,check,action,measure])=>`
  <article id="example-${id}" class="tab-panel duo">
    <div><p class="label">${name} · Illustrative example</p><h3>${q}</h3><p>${issue}</p>
    ${link('Discuss this workflow','book.html?topic='+id,'diagonal')}</div>
    ${steps([['Check the records',check],['Prepare the next step',action],['Measure the result',measure]])}
  </article>`).join('')}
  <div class="end-link">${link('See all services and fees','services.html')}</div>
</div></section>`

const signal=(id,headline,detail)=>`<a class="signal signal-${id}" href="#example-${id}"><span class="signal-icon">${icon(id==='sales'?'mail':id)}</span><span><strong>${headline}</strong>${detail}</span></a>`
const hero=`
<section class="hero">
  <div class="hero-art">
    <img src="images/commerce.webp" srcset="images/commerce-sm.webp 760w, images/commerce.webp 1402w" sizes="(max-width: 820px) 100vw, 58vw" fetchpriority="high" width="1402" height="1122" alt="Skincare products with an example of a wholesale reorder workflow">
    <svg class="traces" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
      <path d="M750 200v57q0 17-17 17H552M206 345v89q0 17 17 17h85M765 655v-46q0-17-17-17h-56"/>
      ${[[552,274],[308,451],[692,592]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="14"/><circle r="7"/></g>`).join('')}
    </svg>
    ${signal('orders','Reorder due','2 weeks overdue')}
    ${signal('stock','Stock checked','24 units available')}
    ${signal('sales','Follow-up drafted','Ready for approval')}
  </div>
  <div class="wrap"><div class="hero-copy">
    ${tag('For brands &amp; distributors')}
    <h1 id="page-title">AI workflows for<br><em>beauty &amp; wellness.</em></h1>
    <p class="lead">We review how skincare brands and med spa suppliers handle orders. Then we build AI workflows in your existing tools to catch missed sales and reduce repetitive work.</p>
    <div class="actions">${book('Book a free strategy review')}${link('See examples','#examples','down','button outline')}</div>
    <p class="quiet">${icon('clock')}${reviewTime} with founder Irem Delora <span>· &nbsp;No system access needed</span></p>
  </div></div>
</section>`

export const home={
  title:'AI Workflows for Beauty & Wellness Brands and Distributors',
  description:'Mirèl Partners analyzes sales and operations for beauty brands and distributors, then builds AI workflows for follow-up, reorders, stock and reporting.',
  body:`${hero}${examples}
  <section class="block ice" id="method"><div class="wrap duo">
    <div class="feature-image">${desk()}</div>
    <div>${anchor('revenue-leaks')}${title('How we work','What happens after the first call?')}
      ${steps([['Find the biggest gap','We trace orders and tasks across your team and tools, estimate the cost of delays and decide what’s worth changing.'],
        ['Build around your team','We connect the systems you approve, test the workflow and show staff how to review, correct or pause it.'],
        ['Check the business impact','We compare completed orders, time spent and running costs with your starting point before expanding.']])}
      ${link('See how a project works','systems.html')}
    </div>
  </div></section>
  <section class="block" id="fit"><div class="wrap duo">
    <div>${anchor('difference')}${title('Who we help','Selling to clinics, online, or both?','We work with U.S. businesses that sell products people reorder, from professional skincare and aesthetics supplies to haircare and wellness products.')}
      ${link('Find your business type','who-we-help.html')}
    </div>
    <div class="note">${tag('Founder-led strategy')}
      <p>You’ll speak directly with Mirèl’s founder. Bring an example of a stalled sale or a task your team keeps repeating.</p>
      ${founder()}
    </div>
  </div></section>
  ${anchor('start')}
  ${faq([
    ['What do we get from the free review?','Walk through a recurring problem with Irem. You’ll identify one next step and a way to check whether it helps. A detailed audit and any implementation are separate, paid decisions.'],
    ['Do we need to replace our software?','We start with your current tools. We check what your store, inventory software and customer records can share before proposing an integration. A built-in feature may be enough.'],
    ['How much does a project cost?','An audit has an estimated budget of $300–$750. Implementation and ongoing support are priced separately. We agree on deliverables, fees and ongoing costs in writing before work begins. <a href="services.html#scope-and-fees">See budget ranges</a>.'],
    ['Who checks what AI does?','You name the people who approve messages, prices or purchasing decisions. We test what happens when records are missing and give your team a manual way to continue.'],
    ['We run a med spa. Can you help us too?','Yes. We help with nonclinical tasks like consultation follow-up and reporting. <a href="ai-for-med-spas.html">See examples for med spa teams</a>.']
  ])}${closing()}`
}
