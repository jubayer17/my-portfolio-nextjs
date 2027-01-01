# Jubayer Ahmed, portfolio

The site is grey, white and black, and the only colour on it is the work. In the first view six products take turns at the front. As the page is scrolled each one comes forward, tells its part, and swings open like a door to show the next.

Live at [jubayer26.netlify.app](https://jubayer26.netlify.app).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm test           # colours, pictures, links and the movement of the screens
npm run lint
```

The contact form sends mail through Gmail and needs `GMAIL_USER` and `GMAIL_APP_PASSWORD` in `.env.local`, or in the settings of the host, when the site is built. Without them the contact page leaves the form out. Set `NEXT_PUBLIC_SITE_URL` if the site moves to another address.

## How it works

Every page is plain HTML that reads from top to bottom. That is all a visitor gets who prefers less motion or has no JavaScript: the pictures then stand beside the text.

For everyone else one small script turns and moves the pictures. It writes `transform` and `opacity` only, and there is no animation library in it. Windows from 1024 pixels up have a single fixed stage that carries every screen through the page. Narrower ones have a shelf per product, which the browser keeps in place.

| Where | What |
| --- | --- |
| `src/data/resume.ts` | All the text: jobs, projects, skills |
| `src/data/tones.ts` | The colours of the site and of each product |
| `src/stage/pose.ts` | Where a screen stands, as plain arithmetic |
| `src/stage/tour.ts` | The products taking turns in the first view |
| `src/stage/direct.ts` | Reads the scroll position and moves the screens |
| `src/components/Rows.tsx` | The lists with one picture beside them |
| `src/app/globals.css` | Layout, type, where the screens rest in the first view, page changes |

## Add a project

Add an entry to `projects` in `src/data/resume.ts` and a 1600 by 1000 picture to `public/work`. With `points` and two pictures or more it gets a section of its own on the first page, which also needs a colour in `tones.ts`. Without them it joins the list under "More work".

The picture shown when a link is shared is `src/app/opengraph-image.jpg`, with a copy in `twitter-image.jpg`. It is a 1200 by 630 photo of the first view.

## Type

[Mona Sans](https://github.com/github/mona-sans) by GitHub, SIL Open Font License.
