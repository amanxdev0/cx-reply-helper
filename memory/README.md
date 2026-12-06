# Memory — how the CX Reply Helper remembers

The files in `/memory` are the Helper's **long-term memory**. The Helper reads
these files and acts on them. They are its instructions about who it is for,
how it should talk to customers, and which support skills to use.

## How it works

1. **You edit a file here on GitHub** — click the pencil icon on any file,
   make your change, and commit it. No code change is needed.
2. **The next release / rebuild includes the change.** The desktop app, the
   web version and the Chrome extension bundle these files in at build time.
   So a memory change ships with the next version (for example v1.2.0).
3. **The Helper uses the new memory from that version onward.** It does not
   fetch memory live from GitHub while you are working — a rebuild picks the
   changes up. That keeps the Helper working offline and keeps your data
   private.

## What is in here

- `MEMORY.md` — the main memory: who the Helper is for, the drafting-only
  rule, tone, and the hard rules it must never break.
- `skills/` — one short file per customer-support skill. Add a skill by
  adding a file; remove a skill by deleting its file. See
  `skills/README.md`.
- `COMPANY.md` — template for company background, stores, SOPs and
  escalation rules. Aman fills this in — nothing in it is invented.

## Rules for editing memory

- **Never put secrets in here.** No API keys, no Gemini/OpenAI keys, no
  Freshdesk API keys, no passwords, and no customer or ticket personal data
  (no customer names, emails, order numbers, addresses, or ticket text).
- Keep each file short and plain. One idea per file, short sentences.
- If a memory file contradicts a store policy in `/policies`, the store
  policy wins for that store. Say so in the file if you notice a clash.
- Do not edit the `STORE_POLICIES.md` file in `/policies` by hand to change a
  policy — change it only after checking the store's own policy page, and
  note the date and the link you checked.
