import { readFileSync } from 'node:fs'
import { anchor, link, book, reserve, email, letter, icon, tag, title, list, steps, faq, closing, imgHero, columns, socialLinks, founder, portrait, reviewNote } from './ui.mjs'

const about={
  title:'About Irem Delora & Mirèl Partners',type:'AboutPage',
  description:'Meet Irem Delora, the founder behind Mirèl Partners. Learn why we start with your sales and operations before recommending AI or new software.',
  body:`
    <div id="founder">
    ${imgHero('About Mirèl Partners','Meet <em>Irem Delora,</em> founder of Mirèl.', 'I started Mirèl to help teams understand what happens after someone shows interest. A brand can attract the right buyers and still miss an order because a quote went unanswered or a handoff broke down.', `<figure id="founder-portrait">${portrait(true)}<figcaption>Irem Delora · Founder, Mirèl Partners</figcaption></figure>`,'Why Mirèl exists','#field')}
    </div>
    <section class="block" id="field"><div class="wrap split">
      ${title('A note from Irem','What happens after the inquiry?')}
      <div><p>My background is in marketing strategy and digital execution. The more I looked at how businesses attract customers, the more I wanted to understand what happens next.</p><p>A clinic asks about opening a wholesale account. Sales sends the terms. The buyer replies, but the conversation stays in one person’s inbox. Weeks later, nobody knows whether the clinic ordered.</p>
      <p>That’s the kind of problem I want to hear about on our first call. We’ll walk through the last time it happened and find the point where a clearer process, a change to your software or an AI workflow could help.</p>
      ${link('See how Mirèl works','systems.html')}</div>
    </div></section>
    <section class="block ice" id="principles"><div class="wrap">
      ${anchor('commitments')}${title('Working with Mirèl','What you can expect')}
      ${columns([
        ['search','Independent advice','We check what your existing tools can do and recommend a simpler change when it makes more sense.'],
        ['shield','Clear control','We agree on data access, approvals and who can pause the workflow. Your team receives practical instructions.'],
        ['chart','Honest measurement','We separate observed results from estimates, count ongoing costs and label every fictional example.']
      ])}
    </div></section>
    <section class="block" id="social"><div class="wrap split">
      ${title('Contact','Talk to the founder.')}
      <div><p>I lead every Strategy Review. Email me about a sales or operations question, or choose a time to talk.</p>${link(email,'mailto:'+email,'diagonal')}<div class="socials">${socialLinks()}</div></div>
    </div></section>
    ${closing('What prompted you to look into AI?')}
  `
}
const booking = {
  title:'Book a Free 20-Minute Strategy Review',type:'ContactPage',
  description:'Talk with founder Irem Delora about an order, follow-up or operational bottleneck. The first 20-minute review is free. No software access or customer data needed.',
  body:`
  <section class="intro booking" id="booking"><div class="wrap duo">
    <div>${tag('With founder Irem Delora')}<h1 id="page-title">Book a free <em>Strategy Review.</em></h1>
      <p class="lead">Bring one example of a missed sale or a task that takes too long. In 20 minutes, we’ll identify a practical next step and how you could measure it.</p>
      <p class="topic" hidden></p>
      <div class="booking-action">${reserve()}<p class="fine">${reviewNote} Google Meet details arrive with your booking.</p></div>
      <p class="alternative">Prefer email or can’t find a time? <a href="${letter('Strategy Review inquiry')}">Email Irem</a>.</p>
    </div>
    <aside class="note book-card" id="expect">
      ${founder()}
      ${list(['Free introductory call with the founder','No logins, files or system access needed','No obligation to buy a project'])}
      <p class="fine">Please leave out customer names, order records, patient details and other sensitive information.</p>
    </aside>
  </div></section>
  <section class="block" id="what-we-discuss"><div class="wrap">
    ${anchor('prepare')}${title('Your first conversation','What we’ll cover')}
    ${columns([
      ['search','The last time it happened','Tell us where an inquiry, order or report got stuck, who handled it and what tools they used.'],
      ['layers','What’s worth checking','Consider a change to the process, a feature you already have or a task that AI could assist with.'],
      ['chart','What success looks like','Agree on what to measure. That might be time to first order, repeat purchases or hours spent on reporting.']
    ])}
  </div></section>
  <section class="block ice" id="founding-pilots"><div class="wrap split">
    <div>${title('Optional next steps','If you’d like help after the call')}
    ${link('Review estimated project fees','services.html#scope-and-fees')}</div>
    <div><p>The free call covers your initial question. A detailed business audit, implementation and ongoing support each require a written agreement on scope and fees.</p>
      <p><strong>Considering a pilot?</strong> Ask about a reduced-fee project. We’ll discuss whether you can provide a baseline, name an owner and track one measure for 60–90 days. We only share an anonymized case study with your written approval.</p>
    </div>
  </div></section>
  ${faq([
    ['Can I bring a question about my existing software?','Yes. A tool name and the task you want to improve are enough. We won’t ask you to sign in or share your screen with live records.'],
    ['Why is the calendar slot longer?','Our initial conversation takes 20 minutes. Google Calendar holds 45 minutes when you reserve a time. You can finish after the initial review.'],
    ['What if I can’t use Google Calendar?',`Email <a href="mailto:${email}">${email}</a> with a time zone, a few possible times and a short description of your business.`]
  ],'Booking details')}
  <div class="wrap return-action">${link('Back to booking','#booking','arrow','button')}</div>
  `
}
const contact = {
  title:'Contact Mirèl Partners',type:'ContactPage',
  description:'Contact founder Irem Delora about AI workflows, wholesale reorders, e-commerce or operations. Send an email or schedule a free 20-minute Strategy Review.',
  body:`
  <section class="intro"><div class="wrap duo">
    <div>${tag('Contact Mirèl')}<h1 id="page-title">Talk to <em>Irem.</em></h1>
      <p class="lead">Tell me what keeps slowing your business down. A couple of sentences about your team and the task are enough.</p>
      ${link(email,'mailto:'+email,'diagonal','direct-address')}
      <button hidden class="copy" data-copy="${email}">${icon('copy')}<span>Copy email address</span></button><span class="copy-status" role="status"></span>
      ${founder()}
    </div>
    <div class="note book-card">
      <h2>Start an email</h2>
      <p class="fine">Open a draft in your email app. You can edit it before sending.</p>
      <div class="email-options">
        ${[
          ['Discuss a business problem','Workflow question','My business sells …\nThe task we want to improve is …\nOur team currently uses …'],
          ['Ask for a project estimate','Project estimate','We are looking for help with …\nThe tools and teams involved are …\nOur preferred timing is …'],
          ['Find a time to meet','Strategy Review request','I’d like to discuss …\nMy time zone is …\nPossible times are …']
        ].map(([label,subject,body])=>link(label,letter(subject,body),'diagonal')).join('')}
      </div>
      <p class="fine">Please omit customer records, patient information and passwords. <a href="privacy-policy.html">How we handle inquiries</a></p>
    </div>
  </div></section>
  <section class="block" id="explore"><div class="wrap split">
    ${title('Free strategy review','Prefer a conversation?')}
    <div><p>Book a 20-minute Google Meet with Irem to identify your next step. No preparation or access to your systems is required.</p><div class="actions">${book()}${link('See estimated fees','services.html#scope-and-fees')}</div></div>
  </div></section>
  `
}
const legal = name=>readFileSync(new URL(name+'.inc',import.meta.url),'utf8')
export const company={
  about,book:booking,contact,
  'privacy-policy':{title:'Privacy Policy',description:'How Mirèl Partners handles business inquiries, appointments, resources, contact information and requests about your personal data.',body:legal('privacy')},
  'terms-and-conditions':{title:'Terms & Conditions',description:'Terms for using the Mirèl Partners website, booking a free Strategy Review and using our guides, examples, worksheets and calculator.',body:legal('terms')},
  '404':{title:'Page Not Found',description:'Find Mirèl Partners services, examples or appointment booking.',body:`
  <section class="block ice"><div class="wrap">${tag('404 · Page not found')}<h1 id="page-title">We couldn’t find <em>that page.</em></h1>
    <p class="lead">The link may be out of date. You can still explore the services or book a free review.</p>
    <div class="actions">${link('Back to home','index.html','arrow','button')}${link('Explore services','services.html')}${link('Book a free review','book.html')}</div>
  </div></section>`}
}
