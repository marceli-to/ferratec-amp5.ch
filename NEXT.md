# Progress / Next

## Done

- 2026-12-02 – Feedback from Raphael Bichsel: news section shows up to 6 posts (was 3); removed the cost comparison PDF download link from the hero (the PDFs stay in `public/assets/`).
- 2026-12-01 – Contact form in the contact section (`components/contact-form.antlers.html`, Statamic form `kontakt`, Alpine `contact-form.js`): de/en/fr/it, honeypot + Cloudflare Turnstile (`app/Listeners/VerifyTurnstile.php`), submissions stored in the CP, email to Raphael Bichsel via SMTP `mail.amp5.ch` as `no-reply@amp5.ch`. Live and tested.
- 2026-11-16 – Replaced all three contact portraits with the new studio shots (240px, `public/img/team/`); Raphael Bichsel's initials placeholder is now a photo.
- 2026-11-11 – Contact section (`resources/views/components/cta.antlers.html`): added round 72px portraits for Andreas Mattes and Pascal Keller. Images live in `public/img/team/` (committed – `public/assets/` is gitignored CMS uploads).

## Next

- After the live tests: reset the test recipient on the server (`git checkout -- resources/forms/kontakt.yaml`) so mail goes to Raphael.Bichsel@ferratec.ch again.
- Privacy policy: mention Cloudflare Turnstile (and the contact form data processing).
- Hero paragraph still ends with "… zeigt unser Kostenvergleich an einem Beispielprojekt." – now points to nothing; ask Raphael whether to cut or reword it.
- Deploy: git pull on the server for the 2026-12-02 changes.
