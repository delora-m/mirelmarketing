import { anchor, link, book, tag, title, list, closing, accordions, icon, photo } from './ui.mjs'

const fields=[
  ['extra-revenue','Additional sales',2500],
  ['returns','Refunds and discounts',200],
  ['delivery-cost','Product, shipping and payment costs',1100],
  ['software-cost','Added software and usage fees',120],
  ['review-cost','Additional staff review costs',180],
  ['setup-cost','Share of setup costs for this period',300]
]
const results={
  title:'Measuring AI Workflow Value & Cost Calculator',
  description:'Compare wholesale reorder outcomes, time and costs. See an illustrative evaluation and calculate what could remain after costs using your own assumptions.',
  body:`
  <section class="intro"><div class="wrap duo">
    <div>${tag('Measurement')}<h1 id="page-title">Did the workflow <em>pay off?</em></h1>
      <p class="lead">A reminder takes seconds to draft. The business question is whether more customers ordered and how much it cost to follow up.</p>
      <div class="actions">${link('Try the calculator','#economic-impact','down','button')}${link('See a sample report','#concept-studies','down')}</div>
    </div>
    <div class="note process-note" id="evaluation-brief">${tag('Illustrative review')}<h3>Wholesale reorders</h3>
      ${list(['<strong>Outcome</strong> · Paid orders within 30 days','<strong>Effort</strong> · Follow-up and review hours','<strong>Value</strong> · Added sales after returns and costs'])}
      <p class="fine">Fictional example for planning.</p>
    </div>
  </div></section>
  <section class="block" id="concept-studies"><div class="wrap duo">
    <div>${anchor('measurement-framework')}${title('Fictional example','More reorders, more staff time.','Compare two groups of 100 wholesale accounts past their usual reorder date. Each group had the same 30-day follow-up window.')}
    <p>Four more accounts placed paid orders during the pilot. Staff also spent two extra hours on review. Check promotions, stock availability and margin before attributing a gain to the workflow.</p></div>
    <div class="table-block"><table>
      <caption>Sample reorder report · Fictional data</caption>
      <thead><tr><th scope="col">Measure</th><th scope="col">Before</th><th scope="col">Pilot</th></tr></thead>
      <tbody>${[['Eligible accounts','100','100'],['Accounts contacted','60','85'],['Accounts that reordered','20','24'],['Reorder rate','20%','24%'],['Staff hours','6','8']].map(([s,a,b])=>`<tr><th scope="row">${s}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody>
    </table><p class="fine">Reorder rate = accounts that reordered ÷ all eligible accounts. These figures illustrate the method and do not represent client results.</p></div>
  </div></section>
  <section class="block ice" id="economic-impact"><div class="wrap">
    ${title('Value calculator','What’s left after costs?','Use a single period and US dollars. Enter only changes you attribute to the workflow, before subtracting the costs below. Count each expense once.')}
    <div class="duo calculator" id="value-calculator">
      <fieldset id="calc-controls" disabled><legend>Scenario amounts in USD</legend>
        ${fields.map(([id,label,value])=>`<label for="${id}">${label}<input type="number" inputmode="decimal" min="0" max="999999999" step=".01" required id="${id}" value="${value}"></label>`).join('')}
        <button type="button" class="text-link" id="calc-reset">${icon('orders')}Reset example</button>
      </fieldset>
      <div class="result-box">
        <p class="label">Estimated contribution</p>
        <div aria-live="polite" aria-atomic="true">
          <output id="calc-result" for="${fields.map(([id])=>id).join(' ')}">$600</output>
          <p id="calc-costs">$2,500 in sales less $1,900 in returns and costs.</p>
        </div>
        <p class="fine">This independent scenario uses fictional starting values. A positive amount still depends on how much of the sales change the workflow actually caused.</p>
        ${link('Discuss the business case','book.html?topic=impact','diagonal','button')}
      </div>
    </div>
    <noscript><p>Enable JavaScript to edit the example. To calculate manually, subtract the five costs from additional sales.</p></noscript>
    <p class="fine" id="calc-description">Only your browser uses the entries. This site does not save or send them. A negative amount means costs exceed the additional sales.</p>
  </div></section>
  <section class="block" id="evidence-labels"><div class="wrap split">
    <div>${anchor('evidence-standard')}${title('Evidence standards','What can the numbers tell us?','Every review needs a source, a time period, consistent definitions and a record of what else changed.')}
    ${link('How we test workflows','systems.html#workflow-tests')}</div>
    ${accordions([
      ['Verified results','A historical result needs supporting records, a clear definition and written permission before publication. The examples here are fictional.'],
      ['Observed performance','We report what changed in your own records. Without a suitable comparison, a change alone cannot establish its cause.'],
      ['Estimates and projections','An estimate uses stated volumes, costs and assumptions. A projection explores a possible future outcome. Neither guarantees a return.'],
      ['Illustrative examples','Sample scenarios use invented data to explain a decision. Replace the assumptions with your own figures to explore a budget.']
    ],true)}
  </div></section>
  ${closing('Which number would change your decision?')}
  `
}
const guides=[
  ["sales", "Wholesale", "From Approval to First Order", "Find out whether a new wholesale buyer needs help with access, terms or an opening order.", "Mirel_First_Order.pdf"],
  ["orders", "Wholesale", "Wholesale Reorders", "Use each buyer’s order history to spot a late reorder and rule out false alarms before a rep makes contact.", "Mirel_Wholesale_Reorders.pdf"],
  ["clients", "E-commerce", "The Second Purchase", "Test a product refill reminder against usual service and measure repeat purchases, returns and opt-outs.", "Mirel_Product_Refills.pdf"],
  ["stock", "Operations", "Stock Before a Promotion", "Calculate how many units an online offer can use without putting existing wholesale commitments at risk.", "Mirel_Stock_Allocation.pdf"],
  ["chart", "Operations", "Sales, Costs and Contribution", "Reconcile two sales reports and test whether a change can cover the cost of software and staff review.", "Mirel_Channel_Contribution.pdf"],
  ["clinic", "Med spas", "From Inquiry to Consultation", "Follow a booking request through reception, set safe limits for AI drafts and measure attended consultations.", "Mirel_Med_Spa_Reception.pdf"]
]
const questions = [
  ['Problem','Where does the task slow down?','Approved clinics have yet to place a first order.'],
  ['Source','Which records can confirm it?','Account approvals, open orders and paid orders.'],
  ['Action','What should the workflow do?','Flag approved accounts with no purchase and draft a check-in.'],
  ['Owner','Who reviews the work?','The assigned sales rep checks terms and sends the message.'],
  ['Pause','When should it stop?','An order exists, a buyer opts out or records are missing.'],
  ['Measure','What will you compare, and when?','Compare first orders within 30 days and rep time per account.']
]
const resources={
  title:'Free AI Workflow Planner & Beauty Business Workbooks',type:'CollectionPage',
  description:'Download seven free PDFs for beauty brands, distributors and med spas. Plan an AI workflow, check stock, measure repeat sales or review booking inquiries.',
  body:`
  <section class="intro"><div class="wrap duo">
    <div>${tag('Free resources')}<h1 id="page-title">Plan your first <em>AI workflow.</em></h1>
    <p class="lead">Choose one recurring problem. Map the task, check the cost or use a workbook to test a change with your team.</p>
    <div class="actions">${link('Use the planner','#planner','down','button')}${link('Explore six workbooks','#resource-library','down')}</div></div>
    <div class="intro-media">${photo('mirel-workflow','Tablet showing how an inquiry can lead to a booking or staff follow-up',true)}</div>
  </div></section>
  <section class="block" id="planner"><div class="wrap split">
    <div>${anchor('start-here')}${title('Commerce worksheet','Map a task in six questions.','Use the example or write your own answers. Your entries stay in this page until you leave or reload it. Keep out names, order IDs and private details.')}
    ${link('Check the cost of your plan','results.html#economic-impact')}
    </div>
    <div class="worksheet">
      ${questions.map(([name,q,placeholder],i)=>`<label for="q${i}">${q}</label><textarea id="q${i}" rows="2" maxlength="240" data-name="${name}" placeholder="${placeholder}"></textarea>`).join('')}
      <div class="actions" id="sheet-actions" hidden>
        <button class="button" id="download-plan">Save as text ${icon('download')}</button>
        <button class="text-link" id="sample">Use example</button>
        <button class="text-link" id="clear">Clear</button>
      </div>
      <span id="plan-status" role="status"></span>
      <noscript>Copy your answers before leaving the page.</noscript>
    </div>
  </div></section>
  <section class="block ice" id="brief"><div class="wrap split">
    ${title('Printable PDF','The Mirèl Orchestration Brief')}
    <div><p>Define what AI can do, who approves the work and when to stop. This five-page PDF includes a planning form, a wholesale example, a decision tree, a cost analysis and a readiness checklist.</p>
    <div class="actions"><a class="button" href="downloads/Mirel_Orchestration_Brief.pdf?v=20261214-3" download>Download brief (PDF) ${icon('download')}</a></div></div>
  </div></section>
  <section class="block" id="resource-library"><div class="wrap">
    ${anchor('featured-ai')}${title('Field guides','Six free workbooks for your team','Each nine-page PDF includes industry research, a decision tree, three scenarios, a readiness scorecard and a fillable action plan. Save a copy before typing. No email address is required.')}
    <div id="resource-filters" hidden>${['All','Wholesale','E-commerce','Operations','Med spas'].map((s,i)=>`<button aria-pressed="${!i}">${s}</button>`).join('')}</div>
    <span id="resource-status" role="status"></span>
    <div id="workbook-grid">${guides.map(([id,category,name,desc,key])=>`<article data-group="${category}" id="workbook-${id}"><span class="label">${category}</span>
      <h3>${name}</h3><p>${desc}</p><a class="text-link" aria-label="Open PDF workbook — ${name}" href="downloads/${key}?v=20261214-3">Open PDF ${icon('diagonal')}</a></article>`).join('')}
    </div>
    <div id="watch">${link('Watch the AI for Med Spas series on YouTube','https://www.youtube.com/@mirelpartners','diagonal')}</div>
  </div></section>
  ${closing('Want a second opinion on your plan?','Talk through the task with Irem. A short description is enough for a free 30-minute review.')}
  `
}
export const evaluation={results,resources}
