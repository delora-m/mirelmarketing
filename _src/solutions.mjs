import {anchor, link, pdfLink, book, tag, list, title, steps, faq, closing, imgHero, accordions, desk, photo, columns} from './ui.mjs'

const services = {
  title:'AI Consulting & Workflow Implementation for Beauty Commerce',
  description:'Explore sales, inventory and reporting workflows for skincare brands, distributors and online stores. Compare audits, implementation and ongoing support.',
  body:`
  ${imgHero('Services','AI consulting and <em>implementation.</em>','We trace how an inquiry becomes an order, where the work slows down and what it costs. Then we build the connections, alerts and AI assistance your team needs.',desk(true),'Scope and fees','#scope-and-fees')}
  <section class="block" id="capabilities"><div class="wrap split">
    <div>${anchor('growth-partnership')}${anchor('conversion-systems')}${anchor('ai-automation')}
    ${title('What we can build','Which part of the business needs attention?','These are examples. The right starting point depends on your sales channels, data and team.')}
    ${link('Try a workflow example','index.html#examples')}</div>
    <div>${anchor('revenue-intelligence')}${accordions([
      ['Sales and client follow-up','Sort inquiries from clinics, highlight unanswered quotes and give each account a rep. AI can summarize email threads and draft the next reply from approved pricing and terms. <p><strong>Track</strong> time to first reply and the share of quotes that become orders.</p>','follow-up'],
      ['Reorders and customer retention','Compare order intervals by account and product. Check open orders, subscriptions and opt-outs before a rep reviews a replenishment reminder. Flag changes in buying patterns for investigation.<p><strong>Track</strong> time between orders and the repeat purchase rate by channel.</p>','reorders'],
      ['E-commerce and customer service','Identify abandoned checkouts eligible for follow-up. Group incoming questions by order issue, look up shipping status and draft answers for support staff. Escalate unclear cases.<p><strong>Track</strong> resolved requests, repeat contacts and completed purchases.</p>','retention'],
      ['Inventory and product catalogs','Compare available units and confirmed deliveries with demand across channels. Route potential shortages to purchasing. Check missing product codes, pack sizes and inconsistent catalog entries.<p><strong>Track</strong> stockouts, backorders and listing corrections.</p>','inventory'],
      ['Daily operations','Connect sales, fulfillment and support around one order record. Assign the next task, flag delays and send exceptions to someone who can resolve them.<p><strong>Track</strong> time per order, manual corrections and tasks still waiting.</p>','operational-intelligence'],
      ['Revenue, margin and management reports','Match orders with discounts, refunds and product costs. Separate wholesale and online performance, highlight discrepancies and prepare a weekly summary for management to verify.<p><strong>Track</strong> contribution by channel and time spent reconciling reports.</p>','finance']
    ],true)}</div>
  </div></section>
  <section class="block ice" id="engagement"><div class="wrap">
    ${anchor('scope-and-fees')}${title('Scope and fees','What does a project cost?',`Start with a free 30-minute Strategy Review. The ranges below are planning estimates in US dollars. We quote each paid stage separately once we understand your needs.`)}
    <div class="deliverables">
    ${[
      ['Business systems audit','$300–$750','We review your processes, software and records with the people who use them.','A map of where work stalls, a baseline and a ranked list of fixes with the evidence behind each.'],
      ['Single workflow','$500–$1,500','We build and test a defined change, such as follow-up for approved wholesale accounts.','A working process, approval rules, test results and operating instructions for your team.'],
      ['Connected workflows','$1,500–$5,000','We link related steps across teams, such as sales follow-up, stock checks and fulfillment.','Tested connections, a record of what each system can change and a plan for exceptions.'],
      ['Ongoing management','$300–$2,000 / month','We review errors, running costs and performance with a named owner each month.','A monthly review and agreed adjustments. This support is optional after handover.']
    ].map(([name,budget,work,output])=>`<article><div><h3>${name}</h3><strong class="budget">${budget}</strong></div><p>${work}</p><p><strong>You get</strong> ${output[0].toLowerCase()+output.slice(1)}</p></article>`).join('')}
    </div>
    <div class="cost-line"><p><strong>What affects the fee?</strong> The number of tools and workflows, the condition of your data and the approvals you need. Our written proposal separates project fees from software, usage and ongoing support costs.</p>
    ${link('Ask about project scope','contact.html','diagonal','button')}</div>
  </div></section>
  <section class="block" id="ai-orchestration"><div class="wrap duo">
    <div>${anchor('workflow-example')}${title('AI orchestration','How do the pieces work together?','Your store records an order. A rule checks whether a shipment is late. AI summarizes the customer’s request and drafts an update. Your support team checks the facts and sends the reply.')}
    ${link('See how we test the workflow','systems.html#workflow-tests')}</div>
    <div class="note">${tag('Example · Support queue')}<h3>Order #1042 · Delivery date unclear</h3>
    ${list(['Store record shows payment received.','Carrier has yet to confirm collection.','Hold the reply for a shipping check.'])}<p class="fine">An illustrative task for a support lead. The customer receives a date only after verification.</p></div>
  </div></section>
  ${anchor('fit')}${faq([
    ['Can we use Shopify, WooCommerce or BigCommerce?','We check what your plan, apps and permissions support. Where a built-in rule is enough, we recommend using it. We confirm any extra connection and cost before we build.'],
    ['Can we start with the audit alone?','Yes. Use the findings with your own team, ask us to implement a change or stop there.'],
    ['How soon could we start?','Bring your deadline to the review. We can discuss the smallest useful test, the people it needs and the data available. The proposal names milestones, dependencies and timing.'],
    ['How will we know if it paid off?','We compare results against a starting period and count staff time, delivery costs and software. <a href="results.html#economic-impact">Try the value calculator</a> with your own assumptions.']
  ],'Choosing a project')}${closing('What would you like to fix first?')}
  `
}

const segments = [
  ['skincare','Professional skincare brands','A clinic opens a trade account but never places an order.','We can match approvals to purchases, organize account history and prepare a first-order email for the rep. You keep control of professional eligibility, terms and pricing.','Share of approved accounts placing an opening order.','sales'],
  ['wholesale','Distributors and med spa suppliers','A regular buyer is two weeks late for a reorder.','We can compare each clinic’s usual order cycle with recent purchases and check stock before a rep follows up. This also works for professional beauty wholesalers and haircare suppliers.','Paid reorders and overdue accounts by sales rep.','orders'],
  ['online','Beauty and wellness e-commerce','Customers buy once and disappear.','We can group first-time buyers by product, check subscriptions and returns, and prepare relevant refill reminders for customers who can be contacted.','Second purchases and opt-outs by product.','clients'],
  ['both','Wholesale and direct-to-consumer teams','An online promotion competes with stock set aside for clinics.','We can check what’s already committed, flag items at risk and route the decision to purchasing before a campaign starts.','Stockouts, late orders and margin by channel.','stock']
]
const audiences = {
  title:'Who We Help in Beauty, Aesthetics & Wellness Commerce',
  description:'AI workflow examples for professional skincare brands, med spa suppliers, beauty distributors and teams selling wholesale and direct to consumers.',
  body:`
  ${imgHero('Who we help','From professional supply to <em>online sales.</em>','Mirèl works with U.S. brands and distributors selling products that customers buy again. We help sales, operations and e-commerce teams coordinate what happens between orders.',photo('commerce','Professional skincare packaging',true),'Find your team','#industries')}
  <section class="block" id="industries"><div class="wrap">${title('Industry examples','Where do orders get stuck?')}
    <div class="industry-list">${segments.map(([id,h,q,action,metric,demo])=>`<article id="${id}" class="split">
      <h3>${h}</h3><div><strong>${q}</strong><p>${action}</p><p><b>What to track</b> · ${metric}</p>${link('See the workflow','index.html#example-'+demo)}</div>
    </article>`).join('')}</div>
  </div></section>
  <section class="block ice"><div class="wrap duo"><div>${title('For clinic teams','Running a med spa?','Explore nonclinical support for reception, consultation scheduling and operational reporting. We can start with aggregate figures.')}
    ${link('AI for med spas','ai-for-med-spas.html')}</div><div>${photo('mirel-reception','Med spa reception desk with treatment rooms beyond')}</div></div></section>
  ${closing('Which sales channel needs attention?')}
  `
}

const processPage = {
  title:'How We Analyze, Build & Test AI Workflows',
  description:'Follow a Mirèl project from business discovery and system analysis to workflow design, testing, human approval and measurement after launch.',
  body:`
  ${imgHero('How we work','From a business problem to a <em>working system.</em>','We work with the people who handle orders, support customers and manage stock. Together we decide where AI could help and how to test it safely.',`<div class="note process-note">${tag('Example project')}<h3>Wholesale reorders</h3>${steps([['Order history','Identify accounts outside their usual cycle.'],['Stock and order check','Pause if there’s an open order or missing data.'],['Account manager','Check the draft, decide whether to send and record the outcome.']])}</div>`,'Project stages','#our-method')}
  <section class="block" id="our-method"><div class="wrap split">
    <div>${anchor('diagnostic')}${title('Project stages','What your team receives','We agree on the problem, scope and cost before paid work starts. You can use the audit on its own or have us build the agreed workflow.')}
    ${link('Compare deliverables','services.html#engagement')}</div>
    ${steps([
      ['Discovery and systems analysis','We follow a recent order or request from start to finish. You receive a map of the people, tools, records and delays involved.'],
      ['Revenue and efficiency audit','We check sales gaps, manual hours and data quality. You get a baseline and a list of opportunities ranked by value, effort and risk.'],
      ['Workflow design','We decide where a rule, an AI task or a person fits best. You receive a plan for the exact connections, permissions, costs and review points.'],
      ['Implementation and testing','We connect the approved systems and run routine cases, incomplete records and failures with your staff. We document test results and how to pause or run the process manually.'],
      ['Measurement and improvement','We compare outcomes and full operating costs with the baseline. Together we keep, adjust or stop the workflow and revisit the next opportunity.']
    ])}
  </div></section>
  <section class="block ice" id="workflow-tests"><div class="wrap" data-tabs>
    ${anchor('patient-journey')}${title('Illustrative test','What if the order data changes?','Try three situations for a wholesale account that usually reorders every six weeks.')}
    <div class="tab-menu" role="group" aria-label="Reorder test scenarios">
      <a id="tab-routine" href="#panel-routine">Reorder due</a>
      <a id="tab-uncertain" href="#panel-uncertain">Order pending</a>
      <a id="tab-failure" href="#panel-failure">Stock unavailable</a>
    </div>
    ${[
      ['routine','A regular buyer is two weeks late.','There’s stock available, no open order and no contact restriction.','Prepare a draft for the rep','“Would it help if I sent over the quantities from your last order for review?” The rep decides whether to follow up.'],
      ['uncertain','A purchase order is waiting for approval.','There’s no paid order yet, but the rep has already received a purchase order.','Pause the reminder','Assign the pending order to its owner. The rep checks it before contacting the buyer again.'],
      ['failure','The stock feed stopped updating.','The last inventory update is too old to use. The system can’t confirm availability.','Switch to a manual check','Hold the message, notify operations and request a stock check. Resume only after a person verifies the current inventory.']
    ].map(([id,q,desc,h,p])=>`<article class="tab-panel duo" id="panel-${id}"><div><h3>${q}</h3><p>${desc}</p></div><div><h3>${h}</h3><p>${p}</p></div></article>`).join('')}
  </div></section>
  <section class="block" id="release-test"><div class="wrap duo">
    <div>${anchor('responsible-implementation')}${title('Before launch','Who can stop the workflow?','A named person on your team must be able to pause the process and continue manually. We write down the answers to four questions.')}
    ${link('Get the workflow brief','resources.html#brief')}</div>
    ${list(['<strong>Source.</strong> Which record establishes the facts?','<strong>Owner.</strong> Who checks the result and corrects errors?','<strong>Stop rule.</strong> What blocks the next action?','<strong>Measure.</strong> What result will we compare with the starting point, and when?'])}
  </div></section>
  <section class="block ice" id="autonomy"><div class="wrap split">
    ${title('Human oversight','What can AI do on its own?','We start with the lowest level of access the task needs. Your team approves changes to that access.')}
    ${accordions([
      ['Suggest','AI summarizes a record or highlights a discrepancy. A person investigates.'],
      ['Draft','AI prepares text from approved sources. A person reviews and sends it.'],
      ['Use approved templates','A defined event triggers a pre-approved message. A staff member monitors exceptions.'],
      ['Run limited internal tasks','An agreed rule can assign routine tasks automatically. Staff check logs and can stop the process.']
    ],true)}
  </div></section>
  ${anchor('measurement')}${closing('How would you test the first change?','Bring a recurring issue and the tools involved. We’ll discuss a practical test and a number worth tracking.')}
  `
}
const clinics = {
  title:'AI for Med Spas | Inquiry Follow-Up and Operations',
  description:'Explore staff-reviewed AI workflows for med spa reception, booking follow-up and reporting. Start with a free conversation using business-level information.',
  body:`
  ${imgHero('AI for med spas','Help reception follow up on <em>every inquiry.</em>','We review how your practice handles inquiries, bookings and reporting. Then we design nonclinical workflows that route questions, prepare replies and flag unfinished tasks for staff.',photo('mirel-scheduling','Reception team member reviewing the med spa appointment calendar',true),'See examples','#applications')}
  <section class="block" id="applications"><div class="wrap">
    ${anchor('opportunity')}${title('Where AI can help','Three jobs for a busy practice')}
    ${columns([
      ['mail','Inquiry follow-up','Sort routine messages and prepare replies using approved booking guidance. Measure time to a reply that staff actually sent.'],
      ['calendar','Booking coordination','Flag inquiries awaiting a next step, changes to availability and agreed follow-ups. Staff verify bookings in the calendar.'],
      ['report','Weekly reporting','Compare aggregate inquiry, attendance and payment figures. Send differences to a named reviewer before using them in a report.']
    ])}
  </div></section>
  <section class="block ice" id="patient-journey"><div class="wrap duo">
    <div class="note">${tag('Example · After hours')}<h3>“How do I book a consultation?”</h3><p class="label">Draft for reception</p><p>“Thanks for getting in touch. Our reception team can walk you through the booking process. What time is convenient for a call?”</p>
    <p class="fine">Fictional inquiry. Reception checks, edits and sends the response.</p></div>
    <div>${anchor('implementation')}${title('Human review','What the team checks')}
    ${list(['Use approved information and check the current calendar before confirming a time.','Route clinical concerns directly to qualified staff.','Assign unresolved inquiries and track replies, attendance and staff time.'])}
    ${link('See the workflow testing process','systems.html#workflow-tests')}</div>
  </div></section>
  <section class="block" id="limits"><div class="wrap split">
    <div>${anchor('decision-framework')}${anchor('responsible-ai')}${title('Clinical boundaries','Keep patient care with clinicians.','AI should never decide treatment suitability, diagnose conditions or give medical advice here. Patients need a clear route to a person. Use aggregate information for the first call.')}
      ${link('Read our data policy','privacy-policy.html#patient-data')}</div>
    <div>${anchor('research')}${anchor('ai-products')}${anchor('vendor-questions')}<h3>Questions to ask before choosing any AI vendor</h3>
    ${list(['Which information does it use and who can see it?','What agreements are required, including a business associate agreement if HIPAA applies?','Which actions require staff approval?','How can staff correct an error or work through an outage?','Can we track outcomes, workload and the full cost?','Can we export our data and leave?'])}
    ${pdfLink('Open the reception workbook (PDF)','downloads/Mirel_Med_Spa_Reception.pdf?v=20261214-3')}</div>
  </div></section>
  ${faq([
    ['Do you sell an AI receptionist?','We analyze the work first. If a product you own can handle it, we’ll show you where it fits. We can also design and implement connections across tools.'],
    ['Do you need patient files?','The review only needs a business-level description. Before any later access, agree on scope, permissions, security, vendors and applicable legal requirements with your compliance lead.'],
    ['Can you work with our booking system?','We check supported connections and permissions. If an action cannot be verified in the system, staff keep it manual.']
  ])}${closing('What’s slowing down your front desk?','Bring one recurring administrative issue. Leave out patient names, medical details and booking records.')}
  `
}
export const solutions={services,'who-we-help':audiences,systems:processPage,'ai-for-med-spas':clinics}
