# DATAIDEA website

Next.js. One job: turn visitors into students of the next live cohort.

| Page | For |
|---|---|
| `/` | The course, price and questions |
| `/apply` | Apply for a seat, or the waiting list when no cohort is open |
| `/teams` | Organisations: staff training, websites, AI tools |
| `/student` | Signed-in students: courses and certificates |
| `/verify/[code]` | Public certificate. On LinkedIn profiles: never change this address |

Dates, prices, payment details, instructor and testimonials come from Django admin, not from this code. `lib/site.ts` holds a copy used only when the API is down.

Look and wording follow `branding/brand-guidelines.md`.

The site has two themes, Night and Day, chosen by the visitor's device setting. Write colours by job (`ground`, `panel`, `line`, `type`, `ink`, `mute`), never `white` or `black`, and check pages in both themes. The values live in `app/globals.css`.

    NEXT_PUBLIC_BACKEND_URL=http://localhost:8000 npm run dev

Pushing to `master` deploys to production. Deploy the backend first when both change.
