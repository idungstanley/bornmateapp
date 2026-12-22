# BornMate website

The public website for the BornMate app, at [bornmateapp.com](https://bornmateapp.com). Next.js, TypeScript and plain CSS, built from the "L1 Landing page" frame in the BornMate Figma file.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Before launch

Edit `lib/site.ts`:

- `registrationNumber`, `address`, `phone`: from the CAC certificate. They appear on the about, contact and legal pages once filled in.
- `appStoreUrl`, `playStoreUrl`: the store buttons say "Coming soon" until these are set.
- `businessUrl`: "Start selling" goes to the contact page until this is set.

A lawyer should review `app/terms`, `app/privacy` and `app/child-safety`. When they change, update `legalUpdated` in `lib/site.ts`.

## Links the stores ask for

| Asked for | Page |
|---|---|
| Company website / marketing URL | `/` |
| Support URL | `/help` |
| Privacy policy URL | `/privacy` |
| Terms of use (EULA) | `/terms` |
| Account deletion URL (Google Play) | `/delete-account` |
| Child safety standards URL (Google Play) | `/child-safety` |

`/m/<mate>` and `/g/<group>` are links shared from the app. They show `app/open` when the app isn't installed.
