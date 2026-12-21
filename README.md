FindBack — Device Recovery Community
Lost. Found. Reunited.
Overview
FindBack is a community-oriented lost-and-found device reporting prototype. It helps people describe missing or found phones and search reports by non-sensitive characteristics. It does not track phones, unlock devices, access messages, or retrieve private data.
Current implementation
Responsive interface for mobile and desktop
Lost and found report forms
Brand, model, colour and general-area fields
Search across report details
Browser-local persistence using localStorage
No external dependencies or paid services
Important limitations
This is a frontend demonstration, not a production community forum. Reports are stored on the current browser only. Other visitors cannot see them, even if the site is published. Clearing browser data removes reports. There are no accounts, private messages, ownership verification, moderation or live tracking. Do not enter real personal information.
Project structure
findback/
  index.html   Main interface and report form
  style.css    Responsive visual design
  app.js       Local report storage and search
  README.md    Project documentation
Getting started
Extract the project folder.
Open index.html in a browser to try the local prototype. Some browsers restrict storage for local files; if so, use a local static web server.
Submit a fictional report, then search for its brand or city.
Reload the page to check local persistence.
GitHub setup
Create a repository named findback-device-recovery.
Choose Private while developing.
Add a README if starting from scratch; if uploading this project, use the included README instead.
Upload the files at the repository root.
Commit with a message such as Initial FindBack prototype.
To publish the static interface, consider GitHub Pages under repository Settings > Pages, subject to your account and repository eligibility. Publishing the interface does not create a shared database.
Architecture
HTML defines the page, CSS handles presentation, and JavaScript manages local reports and filtering. Report text is inserted using textContent rather than HTML. This is not a substitute for server-side validation in a future shared service.
Responsible use
Never publish full IMEI numbers, serial numbers, unlock codes, passwords, private messages, or exact home addresses. Do not attempt to unlock or inspect a found device. Contact a trusted adult, the venue's lost-and-found desk, or local authorities as appropriate. A finder can use a device's visible lost-mode contact message if available, without bypassing its lock.
Future roadmap
Shared database with appropriate access controls
Account registration and consent
Moderated reports and abuse reporting
Private, consent-based contact workflow
Ownership claims reviewed before handover
Report expiry and deletion
Accessible interface and automated tests
These features are planned, not implemented. A real public deployment needs privacy review, moderation, and a safe handover process before accepting real reports.
Data model
Each local report has type (Lost or Found), brand, model, colour and general area. No account or contact data is collected by the prototype. Use fictional examples only.
Testing checklist
Submit both a lost and a found report.
Search by model, colour and city.
Confirm an empty search result is handled.
Reload and check that reports remain in the same browser.
Check the layout on a narrow screen.
Verify that empty fields are rejected.
Contributing
Use a separate branch for changes. Keep changes focused, describe what was tested, and avoid committing personal information. Never upload secrets or real recovery records.
License
No license has been selected. Add a suitable license before inviting reuse of the code.
Project status
Prototype. Not intended for real-world recovery operations yet.
