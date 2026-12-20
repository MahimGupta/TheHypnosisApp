# Fortitude

Design preview of Beyza Haddock’s guided hypnosis library for Fortitude Healing.

A static React app: onboarding, discovery, the library, session pages, a full player, membership, saved and offline listening, and a studio for publishing recordings. Nothing here charges a card or stores an account on a server.

Live: https://thehypnosisapp.pages.dev

## Cloudflare Pages

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node | 22 |

`public/_redirects` sends every path to `index.html` so session links survive a refresh.
