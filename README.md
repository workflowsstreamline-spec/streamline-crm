# Streamline CRM

The WhatsApp CRM that Streamline Workflows sets up and runs for clients:
shared inbox, contacts, sales pipeline, broadcasts, no-code automations and
an AI reply assistant, on the official WhatsApp Business API.

**How we sell it: done-for-you.** Each client gets their own copy: their own
Supabase project (their data), their own deployment, their own WhatsApp
number. We charge a setup fee plus a monthly care fee. No shared
multi-client server.

- Setting up a new client: [docs/client-setup.md](./docs/client-setup.md)
- What the app does, in full: [docs/UPSTREAM-README.md](./docs/UPSTREAM-README.md)

## Local development

```bash
npm install
cp .env.example .env.local   # fill in Supabase + Meta values
npm run dev
```

Checks before shipping a change: `npm run typecheck`, `npm test`, `npm run build`.

## What we changed from upstream

Kept deliberately small so upstream fixes merge cleanly:

- Name: user-facing "wacrm" is "Streamline CRM" in all four languages (`messages/`).
- Brand: a `streamline` theme (forest, cream, ember, square corners) is the
  default, in light mode (`src/app/globals.css`, `src/lib/themes.ts`).
- Mark: `src/components/brand/streamline-mark.tsx` in the sidebar, sign-in
  pages and favicon (`src/app/icon.tsx`). Font is Archivo.
- Internal identifiers (`wacrm_` API key prefix, webhook headers, storage
  keys, database migrations) are unchanged on purpose. Renaming them breaks
  existing installs and every future upstream merge.

To pull upstream fixes:

```bash
git remote add upstream https://github.com/ArnasDon/wacrm.git   # once
git fetch upstream
git merge upstream/main
```

## License and credit

Built on [wacrm](https://github.com/ArnasDon/wacrm) by Arnas Donauskas,
MIT-licensed. The MIT licence requires that [LICENSE](./LICENSE) and its
copyright notice stay in every copy we deliver. Do not remove it.

WhatsApp is a trademark of Meta. Streamline CRM is not affiliated with or
endorsed by Meta; keep "WhatsApp" out of the product name and logo.
