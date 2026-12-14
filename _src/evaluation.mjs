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
  ['diagnostic','Operations','Med Spa Growth Diagnostic','Choose one operating issue when several compete for attention.','1M5lJJPibqrgo0yauStt57y1V1laxX6ya'],
  ['inquiry','Patient journey','From Inquiry to Consultation','Find out where follow-up slows down between the first message and a consultation.','16BiiS6Nf9RxYIIB5s5Ec4XzjEC9cPDV2'],
  ['economics','Operations','Patient Acquisition Economics','Compare acquisition spend, collections, delivery costs and staff capacity.','1mGLmti2msa0yEaqGU7nyIP_bFciKJuN1'],
  ['positioning','Patient journey','Premium Positioning and Patient Trust','Check how clearly your practice describes services, supports claims and sets expectations.','1mmAT71IYAJiOZbB8naQIx8HmtidZbpLm'],
  ['retention','Patient journey','Patient Retention and Reactivation','Review contact preferences and who owns each agreed follow-up.','1vvNxKUMPt2uwCktryxAViJlcVOZxl8ow'],
  ['ai','AI governance','Responsible AI for Med Spas','Define the task, permitted information, review responsibilities and ongoing costs.','1LwzAmIH0dSUNObmuLdZFqJ7ZTFf7Vkvv']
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
  title:'Free AI Workflow Planner, Calculator & Med Spa Guides',type:'CollectionPage',
  description:'Use a free workflow planning sheet, explore the cost calculator or open six practical med spa workbooks. No email form is required.',
  body:`
  <section class="intro"><div class="wrap duo">
    <div>${tag('Free resources')}<h1 id="page-title">Plan your first <em>AI workflow.</em></h1>
    <p class="lead">Start with a recurring problem. Use the planner to define the change, check what it might cost or explore guides for your med spa team.</p>
    <div class="actions">${link('Use the planner','#planner','down','button')}${link('Med spa workbooks','#resource-library','down')}</div></div>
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
    <div><p>Record the source, owner, stop rule, measure and review date for an AI task. This two-page PDF includes a fillable brief and a worked example for a clinic reception team.</p>
    <div class="actions"><a class="button" href="downloads/Mirel_Orchestration_Brief.pdf" download>Download brief (PDF) ${icon('download')}</a></div></div>
  </div></section>
  <section class="block" id="resource-library"><div class="wrap">
    ${anchor('featured-ai')}${title('Clinic library','Six free med spa workbooks','Open a PDF on Google Drive. No email form is required.')}
    <div id="resource-filters" hidden>${['All','Operations','Patient journey','AI governance'].map((s,i)=>`<button aria-pressed="${!i}">${s}</button>`).join('')}</div>
    <span id="resource-status" role="status"></span>
    <div id="workbook-grid">${guides.map(([id,category,name,desc,key])=>`<article data-group="${category}" id="workbook-${id}"><span class="label">${category}</span>
      <h3>${name}</h3><p>${desc}</p><a class="text-link" aria-label="Open workbook — ${name}" href="https://drive.google.com/file/d/${key}/view?usp=drivesdk">Open workbook ${icon('diagonal')}</a></article>`).join('')}
    </div>
    <div id="watch">${link('Watch the AI for Med Spas series on YouTube','https://www.youtube.com/@mirelpartners','diagonal')}</div>
  </div></section>
  ${closing('Want a second opinion on your plan?','Talk through the task with Irem. A short description is enough for a free 30-minute review.')}
  `
}
export const evaluation={results,resources}
