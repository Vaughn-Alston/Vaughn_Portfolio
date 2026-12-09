# Vaughn Alston Portfolio

A minimal, responsive developer portfolio built to present Vaughn’s profile, technical toolkit, and selected projects in a recruiter-friendly one-page experience.

## Core features

- Fixed profile panel with portrait, role, availability, email, social links, résumé access, and copyright.
- Live Los Angeles time fetched securely on the server through the timezone.io API.
- Mission statement and full-stack expertise organized into Backend, Frontend, Cloud, Mobile, and Tools categories.
- Reusable technology cards driven by structured content data.
- Full-width project rows with images, descriptions, technology stacks, and external project links.
- Independently scrollable project workspace on larger screens.
- Responsive layouts for desktop, laptop, tablet, phone, and compact-phone widths.
- Accessible navigation, focus states, image descriptions, and reduced-motion support.
- Centralized profile, contact, social, résumé, and project content for straightforward updates.

## Responsive breakpoints

| Layout | Width |
| --- | --- |
| Desktop | `1440px` and wider |
| Laptop | `1024px–1439px` |
| Tablet | `768px–1023px` |
| Phone | Below `768px` |
| Compact phone | Below `480px` |

Desktop, laptop, and tablet use the split profile/workspace presentation. Phones switch to a vertically stacked page.

## Editing portfolio content

- Profile, email, social links, social icon paths, and résumé path: `app/content/site.ts`
- Expertise categories and technology icons: `app/content/proof.ts`
- Project data, images, stacks, and links: `app/Project_Experience/projects.json`
- Main page structure: `app/page.tsx`
- Design tokens and responsive styling: `app/globals.css`
- Public images and icons: `public/images` and `public/icons`

### Adding the résumé

The résumé button downloads `public/images/Vaughn_Resume.pdf`. Update `site.resume.href` in `app/content/site.ts` if the filename changes.

Share the portfolio home page for the portfolio card or `/resume` for the résumé card. Set `SITE_URL` to the public site origin in production so crawlers receive absolute image URLs.

The portfolio, résumé, LinkedIn, GitHub, and Devpost preview artwork was custom-made in Figma. The original SVG exports are in `public/images`. The portfolio and résumé share cards use JPEG exports in `app/opengraph-image.jpg` and `app/resume/opengraph-image.jpg`. The social and résumé hover previews use their SVG exports.

## Local-time API setup

The timezone API token is used only by the server and is never exposed to the browser.

1. Copy `.env.example` to `.env.local`.
2. Add the timezone.io token after `TIMEZONE_API_TOKEN=`.
3. Restart the development server after changing the environment file.

If the API is unavailable or the token is missing, the clock displays an unavailable state instead of exposing credentials or failing the page.

## Vercel Web Analytics

The root layout mounts `Analytics` from `@vercel/analytics/next` for every route. The component loads the tracking script in the browser after the page renders.

1. Enable **Analytics** in the existing Vercel project before deploying the change.
2. Deploy and visit the production site in a browser that allows analytics requests. Open another route, such as `/resume`, and look for a successful analytics `/view` request in DevTools → Network. Confirm the page view in the Vercel Analytics dashboard.
3. If the tracking script returns `404`, confirm that Analytics was enabled before the deployment and redeploy if needed. A content blocker can prevent page views from being recorded while the portfolio remains usable. See the [Vercel quickstart](https://vercel.com/docs/analytics/quickstart) and [troubleshooting guide](https://vercel.com/docs/analytics/troubleshooting).

## Chrome HTTPS connectivity incident

Regular Chrome reported an ECH fallback certificate error while Edge and Chrome Incognito loaded the site. Chromium reports `ERR_ECH_FALLBACK_CERTIFICATE_INVALID` when the server cannot decrypt the encrypted ClientHello and the fallback certificate fails validation for the public name advertised by the ECH configuration. Chrome stops during TLS negotiation, before it can fetch the page or run Analytics. See the [Chromium error definition](https://github.com/chromium/chromium/blob/main/net/base/net_error_list.h) and [ECH specification](https://www.rfc-editor.org/rfc/rfc9849.html#section-6.1.7).

The regular Chrome profile and the failing hostname are needed to confirm the underlying cause. Compare the same URL in regular Chrome, Incognito, and Edge, then compare Chrome’s Secure DNS resolver with the system resolver. For the failing hostname, compare `HTTPS`, `A`, and `AAAA` answers from the affected resolver and the authoritative DNS provider. Check that the HTTPS record’s ECH configuration matches the endpoint and that the endpoint serves a valid certificate for the ECH public name. If the site uses a custom domain, compare it with the project’s Vercel deployment hostname to help isolate the custom domain’s DNS or TLS configuration. See [Vercel connectivity troubleshooting](https://vercel.com/kb/guide/troubleshooting-connectivity-issues).

The profile comparison narrows the investigation, but the failing resolver, record, or TLS endpoint has yet to be identified. Production remediation is pending. Verify recovery by reloading the original URL in the affected Chrome profile with certificate validation enabled.

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm run lint
npm run build
npm run start
```

## Technology

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Geist typography

## Design direction

Minimal, technical, editorial, and quietly distinctive. The interface prioritizes fast comprehension, clear proof of work, and direct contact actions without unnecessary visual noise.
