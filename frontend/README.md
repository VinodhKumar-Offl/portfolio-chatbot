# Portfolio frontend

Next.js App Router, React, Tailwind CSS, and Framer Motion.

- `npm install` — install dependencies (Node >=20.9).
- `npm run dev` — development server at http://localhost:3000.
- `npm run build` — production build in `.next`.
- `npm start` — serve the production build.
- `npx playwright install chromium` then `npm test` — desktop/mobile browser checks.

Start the Express backend in `../backend` on port 5001 for local chatbot replies. Configure `CHATBOT_API_URL` in `.env.local` to override the proxy destination; rebuild after changing it in production. Keep `GOOGLE_API_KEY` in the backend only.

Routes and SEO metadata live in `src/app`. Portfolio content lives in `src/sections`, shared controls in `src/components`, and media in `public/media`. `src/siteLinks.js` holds the Topmate, Udemy, contact, and social destinations.

`PortraitStory.jsx` coordinates the portrait's scroll-driven growth and transition into the introduction. Services assembles a browser preview with `BuildPreview.jsx`; selected work stacks and reveals previews; mentoring layers session cards; learning opens a cover and reveals its three steps. Experience and education draw timelines. Skills, guest lectures, certifications, and awards are visible chapters with animated cards, teaching media, a featured credential, and award photos. Contact unfolds the enquiry form with a drawn connecting line. `useMotionPreference.js` provides a static reading flow when reduced motion is enabled. The YouTube channel is described as planned until its URL is supplied.

The original ivory/violet and midnight/lavender palettes live in `src/studio.css`; `src/domain.css` supports the career and expandable profile sections. `src/index.css` contains base styles and chatbot styling. Inter is served locally with its license in `public/fonts`, paired with Georgia for accent headings. The footer uses a compact identity and an explicitly labeled email link.

The enquiry form includes the chosen service in its existing Google Apps Script submission. Browser tests mock that endpoint and the chatbot API, so they do not send real enquiries or consume AI requests.

The Services accordion keeps its reveal state in a DOM data attribute so React updates cannot hide a selected row. Skills uses filterable cards with expandable tool lists. The floating AI assistant has a robot icon and a visible "Chat with my AI" label.

The portrait cutout was generated from the supplied photograph; its method and prompt are recorded in `public/media/vinodh-cutout-source.txt`.

See the repository README for deployment settings. This is a Next.js application, not a Create React App static build.
