# Mirèl Partners website

GitHub Pages serves the committed HTML and assets in the root directory.
Use Node.js 20 or newer to regenerate pages. The build has no package dependencies.

1. Change the relevant template below. Update the revision date in `build.mjs` and the legal notices when applicable.
2. From the repository root run `node _src/build.mjs`.
3. Preview locally with `python3 -m http.server 3000 --bind 127.0.0.1`.
4. Verify the pages on phone and desktop. Commit the source, generated HTML, sitemap and any changed assets together.

| File | Purpose |
| --- | --- |
| build.mjs | Header, footer, metadata, structured data, sitemap and 404 paths |
| ui.mjs | Shared controls, photography, contact details and booking URL |
| home.mjs | Homepage, workflow examples and questions |
| solutions.mjs | Services and fees, industry examples, project process and med spas |
| evaluation.mjs | Measurement, calculator, worksheet and downloads |
| company.mjs | Founder, booking, contact, legal page wrappers and 404 |
| privacy.inc, terms.inc | Legal copy and section links |
| ../style.css, ../site.js | Responsive styles and browser interactions |

## Release checks

- Keep established URLs and section IDs working. Include links to each new page and use one H1 per page.
- Test the header and all five workflow examples with a keyboard and touch. Each example should carry its topic to the booking page. The booking button must open the public Google Calendar schedule.
- Confirm that the review duration, calendar hold, fee estimates and contact address agree throughout. Check the public calendar description separately when the duration changes.
- Verify calculator values, worksheet download, PDF links, email actions and the 404 page. The calculator and worksheet run locally in the browser.
- Keep sample data labeled. Never publish identifiable client details or client results without appropriate permission.
